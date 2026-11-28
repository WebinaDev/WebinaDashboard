/**
 * Order status pipeline helpers.
 *
 * These used to live inside `OrderStatusStepper.tsx`. They are plain functions with no
 * JSX, so keeping them in a component file broke Fast Refresh (editing the file reset the
 * whole tree instead of hot-patching it). They now live here and the component imports them.
 */

export type StatusOption = { slug: string; label: string }

export type OrderStatusStepId = 'processing' | 'packaged' | 'ready' | 'ship' | 'completed'

export type OrderStatusStep = {
  id: OrderStatusStepId
  /** WC status to apply; null means open ship dialog */
  status: string | null
  labelKey: string
}

const PACKAGED_ALIASES = new Set(['webino-packaged', 'packaged', 'webino-in-stock', 'pws-packaged'])
const READY_ALIASES = new Set(['webino-ready-to-ship', 'ready-to-ship'])
const SHIP_ALIASES = new Set([
  'post',
  'courier',
  'tipax',
  'chapar',
  'dekapost',
  'webino-post',
  'webino-courier',
  'webino-tipax',
  'webino-chapar',
  'webino-dekapost',
  'webino-shipping',
  'bslm-shipping',
  'bslm-preparation',
])
const COMPLETED_ALIASES = new Set(['completed', 'bslm-completed'])
const PROCESSING_ALIASES = new Set(['processing', 'pending', 'on-hold', 'pending_on_create', 'pending_on_status'])
const CANCEL_HIDDEN_STATUSES = new Set(['cancelled', 'refunded', 'failed'])

const PIPELINE_STATUS_SLUGS = new Set([
  ...PROCESSING_ALIASES,
  ...PACKAGED_ALIASES,
  ...READY_ALIASES,
  ...SHIP_ALIASES,
  ...COMPLETED_ALIASES,
])

function resolveAvailableSlug(preferred: string[], available: Set<string>): string | null {
  for (const s of preferred) {
    if (available.has(s)) return s
  }
  return preferred[0] ?? null
}

export function buildOrderStatusSteps(availableStatuses: StatusOption[]): OrderStatusStep[] {
  const avail = new Set(availableStatuses.map((s) => s.slug))
  const packaged = resolveAvailableSlug(['webino-packaged', 'packaged'], avail) || 'webino-packaged'
  const ready = resolveAvailableSlug(['webino-ready-to-ship'], avail) || 'webino-ready-to-ship'
  return [
    { id: 'processing', status: 'processing', labelKey: 'orders.statusStep.processing' },
    { id: 'packaged', status: packaged, labelKey: 'orders.statusStep.packaged' },
    { id: 'ready', status: ready, labelKey: 'orders.statusStep.ready' },
    { id: 'ship', status: null, labelKey: 'orders.statusStep.ship' },
    { id: 'completed', status: 'completed', labelKey: 'orders.statusStep.completed' },
  ]
}

export function currentStepIndex(status: string): number {
  const s = status.replace(/^wc-/, '')
  if (COMPLETED_ALIASES.has(s)) return 4
  if (SHIP_ALIASES.has(s)) return 3
  if (READY_ALIASES.has(s)) return 2
  if (PACKAGED_ALIASES.has(s)) return 1
  if (PROCESSING_ALIASES.has(s)) return 0
  return -1
}

export function isShipStatus(status: string): boolean {
  return SHIP_ALIASES.has(status.replace(/^wc-/, ''))
}

/** Map tracking SMS provider kind → preferred WC status slug. */
export function statusForTrackingProvider(kind: string, availableStatuses: StatusOption[]): string {
  const avail = new Set(availableStatuses.map((s) => s.slug))
  const map: Record<string, string[]> = {
    post: ['webino-post', 'post'],
    courier: ['webino-courier', 'courier'],
    tipax: ['webino-tipax', 'tipax'],
    chapar: ['webino-chapar', 'chapar'],
    dekapost: ['webino-dekapost', 'dekapost', 'webino-post', 'post'],
    other: ['webino-shipping', 'webino-ready-to-ship', 'processing'],
  }
  const preferred = map[kind] || map.other
  return resolveAvailableSlug(preferred, avail) || preferred[0] || 'processing'
}

/** Status slugs that are rendered by the stepper and therefore hidden from "other statuses". */
export function isPipelineStatusSlug(slug: string): boolean {
  return PIPELINE_STATUS_SLUGS.has(slug)
}

/** Statuses for which the cancel action must stay hidden. */
export function isCancelHiddenStatus(status: string): boolean {
  return CANCEL_HIDDEN_STATUSES.has(status.replace(/^wc-/, ''))
}
