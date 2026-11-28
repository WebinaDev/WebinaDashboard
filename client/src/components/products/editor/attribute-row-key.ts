/**
 * Stable React key for an attribute row (assigned attribute id, or the raw name for
 * not-yet-created attributes).
 *
 * Extracted from `ProductAttributesPanel.tsx` so that file exports components only
 * (Fast Refresh / HMR).
 */
import type { AttributeRow } from '@/types/product'

export function attributeRowKey(row: AttributeRow): string {
  if (row.attribute_id != null && row.attribute_id > 0) return `id:${row.attribute_id}`
  return `name:${row.name}`
}
