/**
 * Digikala order-status rules.
 *
 * Extracted from `DigikalaOrderActions.tsx` so that file exports only components
 * (Fast Refresh / HMR).
 */

export type DigikalaOrderMeta = {
  marketplace?: string
  digikala_fulfillment?: string
  digikala_shipment_id?: string
  digikala_native_status?: string
  remote_status?: string
  remote_order_id?: string
  status?: string
}

/**
 * Returns an i18n key explaining why `next` cannot be applied, or `null` when it is allowed.
 */
export function digikalaWooStatusAllowed(order: DigikalaOrderMeta, next: string): string | null {
  if (order.marketplace !== 'digikala') {
    return null
  }
  const fulfillment = order.digikala_fulfillment || 'digikala'
  if (next === 'cancelled') {
    return null
  }
  if (fulfillment === 'seller') {
    if (['processing', 'completed'].includes(next)) {
      return null
    }
    return 'digikala.invalidWooStatus'
  }
  if (['processing', 'completed', 'refunded'].includes(next)) {
    return null
  }
  return 'digikala.invalidWooStatus'
}
