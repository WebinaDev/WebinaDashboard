import { useQuery } from '@tanstack/react-query'
import { MessageCircle } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { apiFetch } from '@/lib/api'

import { BASALAM_CHAT_OPEN_EVENT } from './basalamChatBus'

const SCRIPT_ID = 'basalam-chat-widget-script'
const UPSTREAM_BUTTON_ID = 'dalan-chat-button'
const UPSTREAM_ROOT_ID = 'dalan-chat-root'
/** Marks the style element we inject for the upstream widget (it never enqueues its own CSS). */
const STYLE_ID = 'basalam-chat-widget-style'
/** Hides the upstream launcher if it is ever painted before removal runs. */
const SUPPRESS_STYLE_ID = 'basalam-chat-dock-suppress'

export type ChatToken = { enabled?: boolean; token?: string | null; script_url?: string; style_url?: string }

const MOUNT_TIMEOUT_MS = 20000

type ChatGlobals = {
  mountChatWidget?: (cfg?: Record<string, unknown>) => void
  unmountChatWidget?: () => void
  ChatWidget?: {
    mountChatWidget?: (cfg?: Record<string, unknown>) => void
    unmountChatWidget?: () => void
  }
  dalanWidgetConfig?: Record<string, unknown>
}

function chatGlobals(): ChatGlobals {
  return window as unknown as ChatGlobals
}

function resolveMountFn(): ((cfg?: Record<string, unknown>) => void) | null {
  const g = chatGlobals()
  return g.mountChatWidget ?? g.ChatWidget?.mountChatWidget ?? null
}

function resolveUnmountFn(): (() => void) | null {
  const g = chatGlobals()
  return g.unmountChatWidget ?? g.ChatWidget?.unmountChatWidget ?? null
}

function upstreamRootMounted(): boolean {
  return document.getElementById(UPSTREAM_ROOT_ID) !== null
}

/**
 * The upstream loader (window.dalanWidgetConfig) always appends its OWN fixed orange button — that is
 * the launcher merchants saw sitting at the top-right. We keep one dashboard-styled launcher instead,
 * so the upstream button is removed whenever it appears (it can be re-created on resize).
 */
function suppressUpstreamButton() {
  // The loader's own launcher is always created with this id; remove every copy, whatever it looks
  // like, so the only launcher on the page is ours.
  for (const el of Array.from(document.querySelectorAll(`#${UPSTREAM_BUTTON_ID}, [id^="${UPSTREAM_BUTTON_ID}"]`))) {
    el.remove()
  }
}

/**
 * Keeps the upstream launcher suppressed for the whole session, not just while the panel is open: the
 * loader re-creates it on viewport changes. The stylesheet rule is a second line of defence in case a
 * copy is painted before the observer runs.
 */
function startUpstreamSuppression(): () => void {
  if (!document.getElementById(SUPPRESS_STYLE_ID)) {
    const style = document.createElement('style')
    style.id = SUPPRESS_STYLE_ID
    style.textContent = `#${UPSTREAM_BUTTON_ID}{display:none!important}`
    document.head.appendChild(style)
  }
  suppressUpstreamButton()
  const observer = new MutationObserver(suppressUpstreamButton)
  observer.observe(document.body, { childList: true, subtree: true })
  const timer = window.setInterval(suppressUpstreamButton, 1000)
  return () => {
    observer.disconnect()
    window.clearInterval(timer)
  }
}

function injectUpstreamStyle(styleUrl: string | undefined) {
  if (!styleUrl || document.getElementById(STYLE_ID)) {
    return
  }
  const link = document.createElement('link')
  link.id = STYLE_ID
  link.rel = 'stylesheet'
  link.href = styleUrl
  document.head.appendChild(link)
}

/**
 * Loads the upstream loader script. Resolves once it has run, or as soon as the mount function it
 * installs shows up — whichever happens first, so a slow (or jsdom-style silent) load still mounts.
 */
function loadUpstreamScript(scriptUrl: string, token: string): Promise<void> {
  if (resolveMountFn()) {
    return Promise.resolve()
  }
  const pending = new Promise<void>((resolve) => {
    const existing = document.getElementById(SCRIPT_ID)
    if (existing) {
      resolve()
      return
    }
    const el = document.createElement('script')
    el.id = SCRIPT_ID
    el.src = scriptUrl
    el.async = true
    // The loader copies every attribute onto window.dalanWidgetConfig, so `token` is how the
    // upstream chat bundle authenticates.
    el.setAttribute('token', token)
    el.dataset.basalamDock = '1'
    el.addEventListener('load', () => resolve())
    // A missing loader must not leave the launcher spinning forever.
    el.addEventListener('error', () => resolve())
    document.body.appendChild(el)
  })
  return Promise.race([pending, waitForMountFn(5000)])
}

/** Polls for the mount function the loader installs on window. */
function waitForMountFn(timeoutMs: number): Promise<void> {
  return new Promise((resolve) => {
    if (resolveMountFn()) {
      resolve()
      return
    }
    const tick = window.setInterval(() => {
      if (resolveMountFn()) {
        window.clearInterval(tick)
        window.clearTimeout(stop)
        resolve()
      }
    }, 100)
    const stop = window.setTimeout(() => {
      window.clearInterval(tick)
      resolve()
    }, timeoutMs)
  })
}

/**
 * Basalam buyer-chat launcher, dashboard-native.
 *
 * The upstream widget used to be injected into every wp-admin page by AdminRegistrar. /dashboard is
 * the only product surface now, so this owns it: one round orange launcher at the bottom-left that
 * opens the real Basalam chat panel directly — no intermediate "the chat opens here" placeholder.
 * Clicking the launcher again (or the panel's own close button) closes the panel and brings the
 * launcher straight back, so the chat is never lost.
 */
export function BasalamChatDock() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [opening, setOpening] = useState(false)
  const [failed, setFailed] = useState(false)
  const openRef = useRef(false)

  openRef.current = open

  const tokenQ = useQuery({
    queryKey: ['basalam', 'chat', 'dock'],
    queryFn: () => apiFetch<ChatToken>('basalam/chat/token'),
    staleTime: 5 * 60 * 1000,
    retry: false,
  })

  const token = String(tokenQ.data?.token ?? '')
  const scriptUrl = String(tokenQ.data?.script_url ?? '')
  const styleUrl = tokenQ.data?.style_url ? String(tokenQ.data.style_url) : undefined
  const ready = Boolean(tokenQ.data?.enabled && token && scriptUrl)

  const close = useCallback(() => {
    setFailed(false)
    setOpening(false)
    const unmount = resolveUnmountFn()
    if (typeof unmount === 'function') {
      unmount()
    } else {
      document.getElementById(UPSTREAM_ROOT_ID)?.remove()
    }
    suppressUpstreamButton()
    setOpen(false)
  }, [])

  const openChat = useCallback(() => {
    setFailed(false)
    setOpen(true)
  }, [])

  // Other dashboard surfaces (order detail, tickets …) can ask the dock to open.
  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener(BASALAM_CHAT_OPEN_EVENT, onOpen)
    const stopSuppression = startUpstreamSuppression()
    return () => {
      window.removeEventListener(BASALAM_CHAT_OPEN_EVENT, onOpen)
      stopSuppression()
    }
  }, [])

  // Mount the real chat panel while the dock is open; unmount it when the dock closes so the launcher
  // is never left hidden behind a dead panel.
  useEffect(() => {
    if (!open || !ready) {
      return
    }
    let cancelled = false
    let poll = 0
    let timeout = 0
    let observer: MutationObserver | null = null

    setOpening(true)
    injectUpstreamStyle(styleUrl)
    void apiFetch('basalam/chat/notify', {
      method: 'POST',
      body: JSON.stringify({ event: 'widget_opened', route: location.pathname }),
    }).catch(() => undefined)

    const mount = () => {
      if (cancelled) {
        return true
      }
      const mountFn = resolveMountFn()
      if (!mountFn) {
        return false
      }
      mountFn({
        // Belt and braces: even if the loader ignores these, suppressUpstreamButton removes it.
        buttonBottom: '-9999px',
        buttonRight: '-9999px',
        buttonText: '',
      })
      suppressUpstreamButton()
      window.clearInterval(poll)
      window.clearTimeout(timeout)
      setOpening(false)
      return true
    }

    observer = new MutationObserver(suppressUpstreamButton)
    observer.observe(document.body, { childList: true })

    void loadUpstreamScript(scriptUrl, token).then(() => {
      if (cancelled || mount()) {
        return
      }
      poll = window.setInterval(mount, 150)
      timeout = window.setTimeout(() => {
        window.clearInterval(poll)
        if (!cancelled) {
          setOpening(false)
          setFailed(true)
          setOpen(false)
        }
      }, MOUNT_TIMEOUT_MS)
    })

    return () => {
      cancelled = true
      window.clearInterval(poll)
      window.clearTimeout(timeout)
      observer?.disconnect()
      suppressUpstreamButton()
      const unmount = resolveUnmountFn()
      if (typeof unmount === 'function') {
        unmount()
      }
      document.getElementById(UPSTREAM_ROOT_ID)?.remove()
    }
  }, [open, ready, scriptUrl, token, styleUrl])

  // While the panel is open, its own close button and click-outside both unmount it. Watch for that and
  // return to the launcher instead of leaving an empty screen with nothing to click. This was the
  // "I closed it and it never came back" bug.
  useEffect(() => {
    if (!open || !ready) {
      return
    }
    let sawRoot = upstreamRootMounted()
    const check = () => {
      if (!openRef.current) {
        return
      }
      if (upstreamRootMounted()) {
        sawRoot = true
        return
      }
      if (sawRoot) {
        setOpen(false)
      }
    }
    const observer = new MutationObserver(() => {
      suppressUpstreamButton()
      check()
    })
    observer.observe(document.body, { childList: true })
    const timer = window.setInterval(check, 400)
    return () => {
      observer.disconnect()
      window.clearInterval(timer)
    }
  }, [open, ready])

  // Pin the launcher bottom-left imperatively. Inline `env()`/`max()` is dropped by some CSS parsers,
  // so fall back to the plain rem offsets and then to pixels — never leave it to the stylesheet.
  const launcherRef = useRef<HTMLButtonElement | null>(null)
  useEffect(() => {
    const el = launcherRef.current
    if (!el) {
      return
    }
    const apply = (bottom: string, left: string) => {
      el.style.setProperty('bottom', bottom)
      el.style.setProperty('left', left)
      el.style.removeProperty('top')
      el.style.removeProperty('right')
      return el.style.bottom !== '' && el.style.left !== ''
    }
    if (
      apply(
        'max(1.25rem, env(safe-area-inset-bottom))',
        'max(1.25rem, env(safe-area-inset-left))',
      )
    ) {
      return
    }
    if (apply('1.25rem', '1.25rem')) {
      return
    }
    apply('20px', '20px')
  })

  if (!ready) {
    return null
  }

  const busy = opening && !failed

  return (
    <button
      ref={launcherRef}
      id="webino-basalam-chat-launcher"
      type="button"
      // While the panel is up the same button closes it — no dead-launcher state.
      onClick={() => (open ? close() : openChat())}
      title={t(open ? 'basalam.chatDockClose' : 'basalam.chatDockOpen')}
      aria-label={t(open ? 'basalam.chatDockClose' : 'basalam.chatDockOpen')}
      aria-expanded={open}
      aria-busy={busy}
      data-open={open ? '1' : '0'}
      // `position` inline plus the imperative placement in the effect below: the launcher must land
      // bottom-left even if a stale or partially-applied stylesheet wins the cascade.
      style={{ position: 'fixed', zIndex: open ? 60 : 40 }}
      className="grid size-14 place-items-center rounded-full bg-[#ff5c35] text-white shadow-lg ring-1 ring-black/10 transition-transform hover:scale-105 hover:bg-[#f04e29] active:scale-95 focus-visible:ring-2 focus-visible:ring-[#ff5c35] focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      {open ? (
        <span className="block size-4 rotate-45 relative before:absolute before:top-1/2 before:left-0 before:h-0.5 before:w-4 before:-translate-y-1/2 before:rounded-full before:bg-white after:absolute after:top-0 after:left-1/2 after:h-4 after:w-0.5 after:-translate-x-1/2 after:rounded-full after:bg-white" />
      ) : (
        <MessageCircle className="size-6" aria-hidden="true" />
      )}
    </button>
  )
}

export default BasalamChatDock
