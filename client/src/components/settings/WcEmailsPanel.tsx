import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Mail } from 'lucide-react'
import { useEffect, useEffectEvent, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

import { WcSettingsFormRenderer } from '@/components/settings/WcSettingsFormRenderer'
import type { EmailSettingsRow, WcSettingsField } from '@/components/settings/wc-settings-types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { useQueryErrorToast } from '@/hooks/useQueryErrorToast'
import { apiFetch } from '@/lib/api'
import { toastApiError } from '@/lib/apiError'
import { getSsrPage } from '@/lib/ssrPage'
import { cn } from '@/lib/utils'

type EmailsResponse = {
  emails: EmailSettingsRow[]
  global: { fields: WcSettingsField[]; values: Record<string, unknown> } | null
}

export function WcEmailsPanel() {
  const { t } = useTranslation()
  const qc = useQueryClient()
  const [activeId, setActiveId] = useState<string | null>(null)
  const [draft, setDraft] = useState<Record<string, unknown>>({})
  const [enabled, setEnabled] = useState(false)
  const [globalDraft, setGlobalDraft] = useState<Record<string, unknown>>({})
  const initial = useMemo(() => getSsrPage()?.wcEmails as EmailsResponse | undefined, [])

  const q = useQuery({
    queryKey: ['email-settings'],
    queryFn: () => apiFetch<EmailsResponse>('shop/email-settings'),
    initialData: initial,
    staleTime: initial ? 90_000 : undefined,
    refetchOnMount: initial ? false : true,
  })
  useQueryErrorToast(q)

  const emails = q.data?.emails ?? []
  const active = emails.find((e) => e.id === activeId) ?? emails[0]

  // See PaymentGatewaysPanel: the effect event reads the newest email template while the
  // effect itself only re-runs when the selection or the server data actually changes.
  const hydrateActive = useEffectEvent(() => {
    if (!active) return
    setActiveId(active.id)
    setDraft({ ...active.settings })
    setEnabled(active.enabled)
  })
  useEffect(() => {
    hydrateActive()
  }, [active?.id, q.data])

  useEffect(() => {
    if (q.data?.global?.values) setGlobalDraft({ ...q.data.global.values })
  }, [q.data?.global?.values])

  const saveEmail = useMutation({
    mutationFn: () =>
      apiFetch(`shop/email-settings/${active?.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled, settings: draft }),
      }),
    onSuccess: () => {
      toast.success(t('common.saved'))
      void qc.invalidateQueries({ queryKey: ['email-settings'] })
    },
    onError: (e: Error) => toastApiError(t, e),
  })

  const saveGlobal = useMutation({
    mutationFn: () =>
      apiFetch('shop/wc-settings/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(globalDraft),
      }),
    onSuccess: () => {
      toast.success(t('common.saved'))
      void qc.invalidateQueries({ queryKey: ['email-settings'] })
    },
    onError: (e: Error) => toastApiError(t, e),
  })

  if (!emails.length) return <p className="text-muted-foreground text-sm">{t('common.loading')}</p>

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="bg-muted/30 divide-border max-h-[28rem] overflow-y-auto rounded-xl border divide-y lg:w-64">
          {emails.map((e) => (
            <button
              key={e.id}
              type="button"
              className={cn(
                'flex w-full items-start gap-3 px-3 py-3 text-start transition-colors',
                e.id === active?.id ? 'bg-primary/10' : 'hover:bg-muted/60',
              )}
              onClick={() => setActiveId(e.id)}
            >
              <div className="bg-background text-muted-foreground mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border">
                <Mail className="size-3.5" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{e.title}</p>
                <div className="mt-1">
                  {e.enabled ? (
                    <Badge className="text-[10px]">{t('settings.enabled')}</Badge>
                  ) : (
                    <Badge variant="outline" className="text-[10px]">
                      {t('settings.disabled')}
                    </Badge>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
        {active ? (
          <Card className="min-w-0 flex-1" variant="glass">
            <CardHeader>
              <CardTitle className="text-base">{active.title}</CardTitle>
              {active.description ? <p className="text-muted-foreground text-sm">{active.description}</p> : null}
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-background/50 flex items-center gap-2 rounded-xl border px-3 py-3">
                <Checkbox id="email-enabled" checked={enabled} onCheckedChange={(v) => setEnabled(v === true)} />
                <Label htmlFor="email-enabled" className="cursor-pointer font-normal">
                  {t('settings.shop.emailEnabled')}
                </Label>
              </div>
              <WcSettingsFormRenderer fields={active.fields} values={draft} onChange={(id, v) => setDraft((d) => ({ ...d, [id]: v }))} />
              <Button type="button" disabled={saveEmail.isPending} onClick={() => void saveEmail.mutateAsync()}>
                {t('common.save')}
              </Button>
            </CardContent>
          </Card>
        ) : null}
      </div>
      {q.data?.global ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t('settings.shop.emailGlobal')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <WcSettingsFormRenderer
              fields={q.data.global.fields}
              values={globalDraft}
              onChange={(id, v) => setGlobalDraft((d) => ({ ...d, [id]: v }))}
            />
            <Button type="button" disabled={saveGlobal.isPending} onClick={() => void saveGlobal.mutateAsync()}>
              {t('common.save')}
            </Button>
          </CardContent>
        </Card>
      ) : null}
    </div>
  )
}
