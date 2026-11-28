import * as React from "react"

import { RemoveScrollGateContext } from "@/lib/remove-scroll-gate-context"

/**
 * When `allowBodyScroll` is true, the react-remove-scroll shim keeps page
 * wheel/touch scrolling enabled (used by Select; Dialog/Sheet stay locked).
 */
export function RemoveScrollGate({
  allowBodyScroll,
  children,
}: {
  allowBodyScroll: boolean
  children: React.ReactNode
}) {
  return (
    <RemoveScrollGateContext.Provider value={allowBodyScroll}>
      {children}
    </RemoveScrollGateContext.Provider>
  )
}
