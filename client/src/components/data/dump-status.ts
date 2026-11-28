/**
 * Status → badge tone mapping for DumpUi.
 *
 * Extracted from `DumpUi.tsx` so that file exports only components (Fast Refresh).
 */

export type StatusBadgeTone = 'default' | 'success' | 'warning' | 'destructive' | 'secondary'

export const STATUS_TONE_CLASS: Record<StatusBadgeTone, string> = {
  default: '',
  success: 'border-transparent bg-emerald-600 text-white dark:bg-emerald-500',
  warning: 'border-transparent bg-amber-500 text-white',
  destructive: '',
  secondary: '',
}

export function statusToneFromJob(status: unknown): StatusBadgeTone {
  const s = String(status ?? '').toLowerCase()
  if (s === 'done' || s === 'completed' || s === 'success' || s === 'ok') return 'success'
  if (s === 'failed' || s === 'error' || s === 'cancelled' || s === 'canceled') return 'destructive'
  if (s === 'running' || s === 'processing') return 'warning'
  if (s === 'pending' || s === 'queued') return 'secondary'
  return 'default'
}
