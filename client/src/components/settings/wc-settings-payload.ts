/**
 * WC settings form → REST payload conversion.
 *
 * Extracted from `WcSettingsFormRenderer.tsx` so that file exports only components
 * (Fast Refresh / HMR).
 */

export function wcValuesToPayload(values: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(values)) {
    out[k] = typeof v === 'boolean' ? v : v
  }
  return out
}
