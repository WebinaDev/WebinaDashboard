/**
 * Marketplace label helpers and slug list.
 *
 * Extracted from `MarketplaceBadge.tsx` so that file exports only components and keeps
 * Fast Refresh working.
 */

export const MARKETPLACE_SLUGS = ['digikala', 'basalam', 'snappshop', 'tapsishop', 'technolife'] as const

export type MarketplaceSlug = (typeof MARKETPLACE_SLUGS)[number] | string

export const MARKETPLACE_SLUG_CLASS: Record<string, string> = {
  digikala: 'border-red-600/35 bg-red-600/12 text-red-800 dark:text-red-300',
  basalam: 'border-emerald-600/35 bg-emerald-600/12 text-emerald-800 dark:text-emerald-300',
  snappshop: 'border-pink-600/35 bg-pink-600/12 text-pink-800 dark:text-pink-300',
  tapsishop: 'border-orange-600/35 bg-orange-600/12 text-orange-800 dark:text-orange-300',
  technolife: 'border-sky-600/35 bg-sky-600/12 text-sky-800 dark:text-sky-300',
}

export function marketplaceLabel(t: (key: string, fallback?: string) => string, slug: string): string {
  return t(`marketplace.badge.${slug}`, slug)
}
