import { Ban, Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { translateOrderStatus } from '@/lib/enumLabels'
import {
  buildOrderStatusSteps,
  currentStepIndex,
  isCancelHiddenStatus,
  isPipelineStatusSlug,
  type StatusOption,
} from '@/lib/order-status-pipeline'
import { cn } from '@/lib/utils'

type OrderStatusStepperProps = {
  currentStatus: string
  availableStatuses: StatusOption[]
  disabled?: boolean
  onSelectStatus: (status: string) => void
  onShip: () => void
  onCancel?: () => void
}

export function OrderStatusStepper({
  currentStatus,
  availableStatuses,
  disabled,
  onSelectStatus,
  onShip,
  onCancel,
}: OrderStatusStepperProps) {
  const { t } = useTranslation()
  const steps = buildOrderStatusSteps(availableStatuses)
  const active = currentStepIndex(currentStatus)
  const otherStatuses = availableStatuses.filter((s) => !isPipelineStatusSlug(s.slug))
  const statusSlug = currentStatus.replace(/^wc-/, '')
  const showCancel = Boolean(onCancel) && !isCancelHiddenStatus(statusSlug)

  return (
    <div className="space-y-3">
      <LabelRow label={t('orders.statusPipeline')} />
      <ol className="flex flex-wrap items-center gap-1 sm:gap-0">
        {steps.map((step, idx) => {
          const done = active > idx
          const current = active === idx
          const label = t(step.labelKey)
          return (
            <li key={step.id} className="flex items-center">
              {idx > 0 ? (
                <span
                  className={cn(
                    'mx-0.5 hidden h-px w-4 sm:mx-1 sm:block sm:w-6',
                    done || current ? 'bg-primary' : 'bg-border'
                  )}
                  aria-hidden
                />
              ) : null}
              <button
                type="button"
                disabled={disabled}
                onClick={() => {
                  if (step.id === 'ship') {
                    onShip()
                    return
                  }
                  if (step.status && step.status !== currentStatus) {
                    onSelectStatus(step.status)
                  }
                }}
                className={cn(
                  'inline-flex max-w-[7.5rem] flex-col items-center gap-1 rounded-lg px-1.5 py-1.5 text-center transition-colors sm:max-w-none sm:px-2',
                  'hover:bg-muted/60 focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none',
                  disabled && 'pointer-events-none opacity-60'
                )}
              >
                <span
                  className={cn(
                    'flex size-7 items-center justify-center rounded-full border text-xs font-medium',
                    done && 'border-primary bg-primary text-primary-foreground',
                    current && !done && 'border-primary text-primary',
                    !done && !current && 'border-muted-foreground/30 text-muted-foreground'
                  )}
                >
                  {done ? <Check className="size-3.5" aria-hidden /> : idx + 1}
                </span>
                <span
                  className={cn(
                    'text-[10px] leading-tight sm:text-xs',
                    current || done ? 'text-foreground font-medium' : 'text-muted-foreground'
                  )}
                >
                  {label}
                </span>
              </button>
            </li>
          )
        })}
      </ol>

      {otherStatuses.length || showCancel ? (
        <div className="flex flex-wrap items-center gap-2">
          {otherStatuses.length ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" variant="outline" size="sm" disabled={disabled}>
                  {t('orders.otherStatuses')}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="max-h-72 overflow-y-auto">
                {otherStatuses.map((s) => (
                  <DropdownMenuItem
                    key={s.slug}
                    disabled={s.slug === currentStatus}
                    onSelect={() => onSelectStatus(s.slug)}
                  >
                    {translateOrderStatus(t, s.slug, s.label)}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : null}
          {showCancel ? (
            <Button
              type="button"
              variant="destructive"
              size="sm"
              disabled={disabled}
              onClick={() => onCancel?.()}
            >
              <Ban className="size-3.5" aria-hidden />
              {t('orders.cancelOrder')}
            </Button>
          ) : null}
          {active < 0 && otherStatuses.length ? (
            <span className="text-muted-foreground text-xs">
              {translateOrderStatus(t, currentStatus)}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

function LabelRow({ label }: { label: string }) {
  return <p className="text-sm font-medium">{label}</p>
}
