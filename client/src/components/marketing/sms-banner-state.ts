/**
 * Availability check for the SMS/CRM service banner.
 *
 * Extracted from `SmsServiceBanner.tsx` so that file exports only components (Fast Refresh).
 */

export function isSmsUnavailable(payload: { unavailable?: boolean; ok?: boolean } | undefined): boolean {
  if (!payload) return false
  // Only treat explicit CRM/service unavailability — not generic ok:false API errors.
  return payload.unavailable === true
}
