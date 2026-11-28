import { useTranslation } from 'react-i18next'

import { MARKETPLACE_SLUG_CLASS } from '@/components/data/marketplace-constants'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type MarketplaceBadgeProps = {
  slug?: string | null
  slugs?: string[]
  className?: string
}

export function MarketplaceBadge({ slug, slugs, className }: MarketplaceBadgeProps) {
  const { t } = useTranslation()
  const list = (slugs && slugs.length > 0 ? slugs : slug ? [slug] : []).filter(Boolean)
  if (list.length === 0) {
    return null
  }
  return (
    <span className={cn('inline-flex flex-wrap items-center gap-1', className)}>
      {list.map((s) => (
        <Badge key={s} variant="outline" className={cn('font-medium', MARKETPLACE_SLUG_CLASS[s] ?? '')}>
          {t(`marketplace.badge.${s}`, s)}
        </Badge>
      ))}
    </span>
  )
}

export default MarketplaceBadge
