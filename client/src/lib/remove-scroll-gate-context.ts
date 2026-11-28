import * as React from 'react'

/**
 * Context behind `RemoveScrollGate` (see `remove-scroll-gate.tsx`).
 *
 * When `allowBodyScroll` is true, the react-remove-scroll shim keeps page wheel/touch
 * scrolling enabled (used by Select; Dialog/Sheet stay locked).
 *
 * Lives in its own module so the provider/component file exports components only, which keeps
 * Fast Refresh working, and so non-component consumers can read the context without pulling
 * in JSX.
 */
export const RemoveScrollGateContext = React.createContext(false)

export function useAllowBodyScroll(): boolean {
  return React.useContext(RemoveScrollGateContext)
}
