/**
 * Support-ticket label helpers, shared by the account and shop ticket screens.
 *
 * Extracted from `AccountTicketsPage.tsx` so that page exports only components
 * (Fast Refresh / HMR).
 */

export function ticketStatusLabel(t: (k: string) => string, status: string) {
  return t(`account.ticketStatus.${status}`)
}
