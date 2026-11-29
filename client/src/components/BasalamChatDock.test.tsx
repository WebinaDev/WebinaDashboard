import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// React 19 refuses to batch updates in tests unless act() support is opted in.
;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

/**
 * Behavioural cover for the Basalam buyer-chat launcher.
 *
 * Encodes the complaints the launcher shipped with:
 *  1. clicking it showed a "the chat opens here" card instead of the chat → the real panel must mount;
 *  2. closing it made it vanish for good → the launcher must come straight back;
 *  3. the upstream loader's own fixed button survived → nothing may stay at the top-right.
 */

vi.mock('@/lib/api', () => ({ apiFetch: vi.fn() }))
vi.mock('react-i18next', () => ({ useTranslation: () => ({ t: (key: string) => key }) }))

import { apiFetch } from '@/lib/api'

/**
 * The dock lives in Modules/ and is compiled by its own Vite project (shared-runtime externals), so it
 * is loaded through a runtime path that TypeScript does not type-check against this project's paths.
 * Vitest resolves it via vite.config `server.fs.allow`.
 */
const MODULE_PATH = '/../Modules/basalam-module/client/components/BasalamChatDock.tsx'

const importModule = () =>
  import(/* @vite-ignore */ MODULE_PATH) as Promise<{ BasalamChatDock: React.ComponentType }>

type ChatGlobals = {
  mountChatWidget?: (cfg?: Record<string, unknown>) => void
  unmountChatWidget?: () => void
}

let container: HTMLDivElement
let root: Root

async function flush() {
  await act(async () => {
    await Promise.resolve()
    await Promise.resolve()
  })
}

function launcher(): HTMLButtonElement | null {
  return document.getElementById('webino-basalam-chat-launcher') as HTMLButtonElement | null
}

/** Stand-in for the upstream bundle: mounting adds its root node to <body>. */
function installUpstreamStub() {
  const g = window as unknown as ChatGlobals
  const mount = vi.fn(() => {
    const el = document.createElement('div')
    el.id = 'dalan-chat-root'
    document.body.appendChild(el)
  })
  const unmount = vi.fn(() => {
    document.getElementById('dalan-chat-root')?.remove()
  })
  g.mountChatWidget = mount
  g.unmountChatWidget = unmount
  return { mount, unmount }
}

/** widget-loader.js always appends its own launcher button; that is the top-right icon. */
function installLoaderButton() {
  const btn = document.createElement('button')
  btn.id = 'dalan-chat-button'
  document.body.appendChild(btn)
  return btn
}

async function renderDock() {
  const { BasalamChatDock } = await importModule()
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 }, mutations: { retry: false } },
  })
  await act(async () => {
    root.render(
      <QueryClientProvider client={queryClient}>
        <BasalamChatDock />
      </QueryClientProvider>,
    )
  })
  await flush()
  // React Query settles asynchronously; wait for the resolved render so tests are not racy.
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  await flush()
}

async function click(el: HTMLElement) {
  await act(async () => {
    el.click()
  })
  await flush()
}

beforeEach(() => {
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
  vi.mocked(apiFetch).mockResolvedValue({
    enabled: true,
    token: 'tok-123',
    script_url: 'https://example.test/widget-loader.js',
    style_url: 'https://example.test/dalan.css',
  })
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  for (const id of [
    'dalan-chat-root',
    'dalan-chat-button',
    'basalam-chat-widget-script',
    'basalam-chat-widget-style',
  ]) {
    document.getElementById(id)?.remove()
  }
  delete (window as unknown as ChatGlobals).mountChatWidget
  delete (window as unknown as ChatGlobals).unmountChatWidget
  vi.clearAllMocks()
})

describe('BasalamChatDock', () => {
  it('renders one circular orange launcher and no placeholder card', async () => {
    installUpstreamStub()
    await renderDock()
    const btn = launcher()
    expect(btn).not.toBeNull()
    expect(btn!.className).toContain('rounded-full')
    expect(btn!.className).toContain('bg-[#ff5c35]')
    // The old build rendered this copy instead of the chat.
    expect(document.body.textContent).not.toContain('basalam.chatDockHint')
    expect(document.body.textContent).not.toContain('basalam.chatDockTitle')
  })

  it('opens the real chat panel directly and injects the stylesheet the loader omits', async () => {
    const { mount } = installUpstreamStub()
    await renderDock()

    await click(launcher()!)
    expect(mount).toHaveBeenCalledTimes(1)
    expect(document.getElementById('dalan-chat-root')).not.toBeNull()
    const style = document.getElementById('basalam-chat-widget-style') as HTMLLinkElement | null
    expect(style?.href).toBe('https://example.test/dalan.css')
    expect(document.body.textContent).not.toContain('basalam.chatDockHint')
  })

  it('removes the upstream loader button so nothing sits at the top-right', async () => {
    installUpstreamStub()
    await renderDock()

    installLoaderButton()
    await click(launcher()!)

    expect(document.getElementById('dalan-chat-button')).toBeNull()
  })

  it('leaves a single launcher on the page', async () => {
    installUpstreamStub()
    await renderDock()
    await click(launcher()!)
    expect(document.querySelectorAll('[id="webino-basalam-chat-launcher"]')).toHaveLength(1)
  })

  it('brings the launcher back when the panel is closed from inside the widget', async () => {
    installUpstreamStub()
    await renderDock()

    await click(launcher()!)
    expect(document.getElementById('dalan-chat-root')).not.toBeNull()

    // The widget's own close button / click-outside tears the root down without telling us.
    await act(async () => {
      document.getElementById('dalan-chat-root')?.remove()
    })

    await vi.waitFor(() => {
      expect(launcher()?.getAttribute('data-open')).toBe('0')
    })

    // Previously the launcher was gone for good at this point.
    expect(launcher()).not.toBeNull()
    await click(launcher()!)
    expect(document.getElementById('dalan-chat-root')).not.toBeNull()
  })

  it('closes the panel when the launcher is clicked again, then reopens', async () => {
    const { mount, unmount } = installUpstreamStub()
    await renderDock()

    await click(launcher()!)
    expect(launcher()!.getAttribute('data-open')).toBe('1')

    await click(launcher()!)
    expect(unmount).toHaveBeenCalled()
    expect(launcher()!.getAttribute('data-open')).toBe('0')

    await click(launcher()!)
    expect(mount).toHaveBeenCalledTimes(2)
  })

  it('positions itself bottom-left inline, independent of any stylesheet', async () => {
    installUpstreamStub()
    await renderDock()

    const btn = launcher()!
    // These three made the launcher sit at the top-right whenever the stylesheet did not apply.
    expect(btn.style.position).toBe('fixed')
    expect(btn.style.left).not.toBe('')
    expect(btn.style.left).not.toBe('auto')
    expect(btn.style.bottom).not.toBe('')
    expect(btn.style.bottom).not.toBe('auto')
    // Right/top must remain untouched, otherwise it anchors to the wrong corner.
    expect(btn.style.right).toBe('')
    expect(btn.style.top).toBe('')
  })

  it('hides and removes the upstream launcher even when the dock is closed', async () => {
    installUpstreamStub()
    await renderDock()

    // The loader can re-create its button at any time, including before the first click.
    installLoaderButton()
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0))
    })

    expect(document.getElementById('dalan-chat-button')).toBeNull()
    // …and a stylesheet rule hides it if it is painted before removal runs.
    const suppress = document.getElementById('basalam-chat-dock-suppress')
    expect(suppress?.textContent).toContain('dalan-chat-button')
  })

  it('renders nothing until the booth is connected', async () => {
    vi.mocked(apiFetch).mockResolvedValue({ enabled: false, token: null, script_url: '' })
    await renderDock()
    expect(launcher()).toBeNull()
  })
})
