import { useQuery } from '@tanstack/react-query'
import { MessageCircle, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { apiFetch } from '@/lib/api'
import { cn } from '@/lib/utils'

import { BASALAM_CHAT_OPEN_EVENT } from './basalamChatBus'

const SCRIPT_ID = 'basalam-chat-widget-script'
const DISMISS_KEY = 'webino.basalam.chat.dismissed'

type ChatToken = { enabled?: boolean; token?: string | null; script_url?: string }

/**
 * Floating Basalam buyer-chat launcher, dashboard-native.
 *
 * The widget used to be injected into every wp-admin page by AdminRegistrar. /dashboard is the only
 * product surface now, so the launcher lives here: it sits in the dashboard shell (bottom-left),
 * follows the merchant across pages, and only loads the upstream chat bundle after an explicit
 * click — no third-party script on cold page loads.
 */
export function BasalamChatDock() {
  const { t } = useTranslation()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    try {
      setDismissed(window.sessionStorage.getItem(DISMISS_KEY) === '1')
    } catch {
      // Storage can be blocked; the dock simply starts visible.
    }
  }, [])

  useEffect(() => {
    const onOpen = () => {
      setDismissed(false)
      setOpen(true)
      try {
        window.sessionStorage.removeItem(DISMISS_KEY)
      } catch {
        // Storage can be blocked; opening for this render is enough.
      }
    }
    window.addEventListener(BASALAM_CHAT_OPEN_EVENT, onOpen)
    return () => window.removeEventListener(BASALAM_CHAT_OPEN_EVENT, onOpen)
  }, [])

  const tokenQ = useQuery({
    queryKey: ['basalam', 'chat', 'dock'],
    queryFn: () => apiFetch<ChatToken>('basalam/chat/token'),
    staleTime: 5 * 60 * 1000,
    retry: false,
  })

  const ready = Boolean(tokenQ.data?.enabled && tokenQ.data.token && tokenQ.data.script_url)
  const active = open && !dismissed

  // The upstream loader (window.dalanWidgetConfig) creates its OWN fixed orange button and mounts
  // the panel. We want a single, dashboard-styled circle at the bottom-left, so the loader is asked
  // to render its panel only after our click and its duplicate launcher is removed.
  useEffect(() => {
    if (!active || !ready) {
      return
    }
    const already = document.getElementById(SCRIPT_ID)
    if (already) {
      return
    }
    const el = document.createElement('script')
    el.id = SCRIPT_ID
    el.src = String(tokenQ.data?.script_url)
    el.async = true
    el.setAttribute('token', String(tokenQ.data?.token))
    el.dataset.basalamDock = '1'
    document.body.appendChild(el)
    void apiFetch('basalam/chat/notify', {
      method: 'POST',
      body: JSON.stringify({ event: 'widget_opened', route: location.pathname }),
    }).catch(() => undefined)

    return () => {
      el.remove()
    }
  }, [active, ready, tokenQ.data?.script_url, tokenQ.data?.token, location.pathname])

  // Mount the chat panel itself once the upstream bundle has loaded, and drop its own launcher.
  useEffect(() => {
    if (!active || !ready) {
      return
    }
    let cancelled = false
    const dropUpstreamButton = () => {
      document.getElementById('dalan-chat-button')?.remove()
    }
    const mount = () => {
      if (cancelled) {
        return
      }
      const mountFn =
        (window as unknown as { mountChatWidget?: (cfg?: unknown) => void }).mountChatWidget ??
        (window as unknown as { ChatWidget?: { mountChatWidget?: (cfg?: unknown) => void } }).ChatWidget
          ?.mountChatWidget
      if (!mountFn) {
        return false
      }
      mountFn({
        buttonBottom: '-9999px',
        buttonRight: '-9999px',
        widgetStyle: { left: '20px', right: 'auto', height: '630px' },
      })
      dropUpstreamButton()
      return true
    }
    if (mount()) {
      return () => {
        cancelled = true
      }
    }
    const timer = window.setInterval(() => {
      if (mount()) {
        window.clearInterval(timer)
      }
    }, 300)
    return () => {
      cancelled = true
      window.clearInterval(timer)
      dropUpstreamButton()
      const unmountFn =
        (window as unknown as { unmountChatWidget?: () => void }).unmountChatWidget ??
        (window as unknown as { ChatWidget?: { unmountChatWidget?: () => void } }).ChatWidget?.unmountChatWidget
      if (typeof unmountFn === 'function') {
        unmountFn()
      }
    }
  }, [active, ready])

  const dismiss = useCallback(() => {
    setOpen(false)
    setDismissed(true)
    try {
      window.sessionStorage.setItem(DISMISS_KEY, '1')
    } catch {
      // Non-fatal: hiding for this render is enough.
    }
  }, [])

  // Connected booth only: an unconnected shop has nothing to chat about, and the empty dock would
  // just be noise on every page.
  if (!ready || dismissed) {
    return null
  }

  return (
    <>
      {active ? (
        <div className="fixed inset-x-3 bottom-3 z-40 flex justify-start sm:inset-x-auto sm:left-5 sm:bottom-5">
          <div className="bg-card flex w-full max-w-sm flex-col overflow-hidden rounded-xl border shadow-lg">
            <div className="flex items-center justify-between gap-2 border-b px-3 py-2">
              <span className="text-sm font-medium">{t('basalam.chatDockTitle')}</span>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="size-7"
                aria-label={t('common.close')}
                onClick={dismiss}
              >
                <X className="size-4" />
              </Button>
            </div>
            <p className="text-muted-foreground px-3 py-3 text-xs leading-relaxed">
              {t('basalam.chatDockHint')}
            </p>
          </div>
        </div>
      ) : (
        <button
          id="webino-basalam-chat-launcher"
          type="button"
          onClick={() => setOpen(true)}
          title={t('basalam.chatDockOpen')}
          aria-label={t('basalam.chatDockOpen')}
          className={cn(
            // Bottom-LEFT of the dashboard, a solid orange circle with a chat glyph. Every class here
            // is also used in the shell, so the launcher keeps its look even if a module-only utility
            // is ever missing from the emitted stylesheet (see index.css @source).
            // bottom/left offsets and the safe-area bump live in index.css (#webino-basalam-chat-launcher)
            // so they can react to other fixed bottom UI without fighting Tailwind's generated order.
            'fixed z-40 grid size-14 place-items-center rounded-full',
            'bg-[#ff5c35] text-white shadow-lg ring-1 ring-black/10 transition-transform',
            'hover:scale-105 hover:bg-[#f04e29] active:scale-95',
            'focus-visible:ring-2 focus-visible:ring-[#ff5c35] focus-visible:ring-offset-2 focus-visible:outline-none',
          )}
        >
          <MessageCircle className="size-6" aria-hidden="true" />
        </button>
      )}
    </>
  )
}

export default BasalamChatDock
