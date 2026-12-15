import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useQueryErrorToast } from '@/hooks/useQueryErrorToast'
import { toastApiError } from '@/lib/apiError'
import { apiFetch } from '@/lib/api'
import { fetchAiJobs, fetchAiOverview, retryAiJob } from '../lib/ai-content-api'
import { AiJobCard } from '../components/AiJobCard'
import { AiToman } from '../components/AiToman'

const STAT_LINKS: Record<string, string> = {
  pending: '/ai-content/jobs?status=pending',
  failed: '/ai-content/jobs?status=failed',
  done: '/ai-content/jobs?status=done',
  calendar: '/ai-content/calendar',
}

type AnalysisAction = { type: string; product_id: number; image_id: number; product_title: string }
type SiteAnalysis = { date?: string; measurements: Record<string, unknown>; actions?: AnalysisAction[]; analysis: { findings?: { issue?: string; evidence?: string; confidence?: string; priority?: string; recommendation?: string }[]; limitations?: string[] } }

export default function AiOverviewPage() {
  const { t, i18n } = useTranslation()
  const qc = useQueryClient()
  const [reportIndex, setReportIndex] = useState(0)
  const [fixedImages, setFixedImages] = useState<number[]>([])

  const overviewQ = useQuery({
    queryKey: ['ai-content', 'overview'],
    queryFn: fetchAiOverview,
    refetchInterval: (q) => ((q.state.data?.jobs_pending ?? 0) > 0 ? 3000 : false),
  })
  useQueryErrorToast(overviewQ)

  const jobsQ = useQuery({
    queryKey: ['ai-content', 'jobs', 'recent'],
    queryFn: () => fetchAiJobs({ limit: 8 }),
    refetchInterval: (q) =>
      (q.state.data?.items ?? []).some((j) => j.status === 'pending' || j.status === 'running')
        ? 3000
        : false,
  })
  useQueryErrorToast(jobsQ)

  const retry = useMutation({
    mutationFn: (id: number) => retryAiJob(id),
    onSuccess: () => {
      toast.success(t('aiContent.jobRetried'))
      void qc.invalidateQueries({ queryKey: ['ai-content'] })
    },
    onError: (e: Error) => toastApiError(t, e),
  })

  const analysisHistory = useQuery({
    queryKey: ['ai-content', 'site-analysis'],
    queryFn: () => apiFetch<{ items: SiteAnalysis[] }>('ai-content/site-analysis'),
  })

  const analysis = useMutation({
    mutationFn: () => apiFetch<SiteAnalysis>('ai-content/site-analysis', { method: 'POST' }),
    onSuccess: () => { setReportIndex(0); void qc.invalidateQueries({ queryKey: ['ai-content', 'site-analysis'] }) },
    onError: (e: Error) => toastApiError(t, e),
  })

  const fixImage = useMutation({
    mutationFn: (action: AnalysisAction) => apiFetch('ai-content/site-analysis/fix-image-alt', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ product_id: action.product_id, image_id: action.image_id }) }),
    onSuccess: (_, action) => { setFixedImages((ids) => [...ids, action.image_id]); toast.success(t('aiContent.analysisFixSuccess')) },
    onError: (error: Error) => toastApiError(t, error),
  })

  const o = overviewQ.data
  const reports = analysisHistory.data?.items ?? []
  const report = reportIndex === 0 ? (analysis.data ?? reports[0]) : reports[reportIndex]
  const commerce = report?.measurements.commerce_last_30_days as Record<string, unknown> | undefined
  const stock = report?.measurements.published_product_stock as Record<string, unknown> | undefined
  const probe = report?.measurements.homepage_probe as Record<string, unknown> | undefined

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader><CardTitle>{t('aiContent.siteAnalysisTitle')}</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <p className="text-muted-foreground text-sm">{t('aiContent.siteAnalysisHint')}</p>
          <Button size="sm" disabled={analysis.isPending} onClick={() => analysis.mutate()}>{t('aiContent.siteAnalysisRun')}</Button>
          {reports.length > 1 ? <label className="flex items-center gap-2 text-sm">{t('aiContent.analysisHistory')}<select className="rounded border bg-background p-1" value={reportIndex} onChange={(event) => setReportIndex(Number(event.target.value))}>{reports.map((item, index) => <option key={index} value={index}>{item.date} UTC</option>)}</select></label> : null}
          {report ? <>
            {report.date ? <p className="text-muted-foreground text-xs">{t('aiContent.analysisReportDate')}: {report.date} UTC</p> : null}
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {commerce ? <div className="rounded border p-3 text-sm"><p className="font-semibold">{t('aiContent.analysisCommerce')}</p>{['order_count', 'revenue', 'avg_order_value', 'visitors', 'conversion_rate_pct', 'new_customers', 'returning_customers'].map((key) => commerce[key] != null ? <p key={key}>{t(`aiContent.analysisMetric.${key}`)}: {String(commerce[key])}{['revenue', 'avg_order_value'].includes(key) ? ` ${String(commerce.currency ?? '')}` : ''}{key === 'conversion_rate_pct' ? '%' : ''}</p> : null)}</div> : null}
              {stock && Object.keys(stock).length ? <div className="rounded border p-3 text-sm"><p className="font-semibold">{t('aiContent.analysisStock')}</p>{['instock', 'outofstock', 'onbackorder'].map((key) => stock[key] != null ? <p key={key}>{t(`aiContent.analysisMetric.${key}`)}: {String(stock[key])}</p> : null)}</div> : null}
              {probe ? <div className="rounded border p-3 text-sm"><p className="font-semibold">{t('aiContent.analysisProbe')}</p><p>{probe.available ? `${String(probe.server_request_ms)} ms · HTTP ${String(probe.http_status)}` : t('aiContent.analysisUnavailable')}</p><p className="text-muted-foreground text-xs">{t('aiContent.analysisProbeHint')}</p></div> : null}
            </div>
            <div className="flex flex-wrap gap-2"><Button asChild variant="outline" size="sm"><Link to="/ai-content/products">{t('aiContent.analysisProductAction')}</Link></Button><Button asChild variant="outline" size="sm"><Link to="/ai-content/pages">{t('aiContent.analysisPageAction')}</Link></Button><Button asChild variant="outline" size="sm"><Link to="/analytics/commerce">{t('aiContent.analysisCommerceAction')}</Link></Button></div>
            {report.actions?.some((action) => action.type === 'missing_product_image_alt' && !fixedImages.includes(action.image_id)) ? <div className="space-y-2 rounded border p-3"><p className="font-semibold text-sm">{t('aiContent.analysisFixTitle')}</p><p className="text-muted-foreground text-xs">{t('aiContent.analysisFixHint')}</p>{report.actions.filter((action) => action.type === 'missing_product_image_alt' && !fixedImages.includes(action.image_id)).map((action) => <div className="flex flex-wrap items-center justify-between gap-2 text-sm" key={`${action.product_id}-${action.image_id}`}><span>{action.product_title}</span><Button variant="outline" size="sm" disabled={fixImage.isPending} onClick={() => { if (window.confirm(t('aiContent.analysisFixConfirm', { title: action.product_title }))) fixImage.mutate(action) }}>{t('aiContent.analysisFixButton')}</Button></div>)}</div> : null}
            <details><summary className="cursor-pointer text-sm">{t('aiContent.analysisMeasurements')}</summary><pre className="overflow-auto whitespace-pre-wrap rounded bg-muted p-3 text-xs" dir="ltr">{JSON.stringify(report.measurements, null, 2)}</pre></details>
            {Array.isArray(report.analysis.findings) ? report.analysis.findings.map((item, index) => (
              <div key={index} className="space-y-1 rounded border p-3 text-sm">
                <p className="font-semibold">{String(item.issue ?? '')}</p>
                <p>{t('aiContent.analysisEvidence')}: {String(item.evidence ?? '')}</p>
                <p>{t('aiContent.analysisRecommendation')}: {String(item.recommendation ?? '')}</p>
                <p className="text-muted-foreground">{t('aiContent.analysisConfidence')}: {String(item.confidence ?? '')} · {t('aiContent.analysisPriority')}: {String(item.priority ?? '')}</p>
              </div>
            )) : null}
            {Array.isArray(report.analysis.limitations) ? <p className="text-muted-foreground text-sm">{report.analysis.limitations.map(String).join(' · ')}</p> : null}
          </> : null}
        </CardContent>
      </Card>
      <div className="flex flex-wrap gap-2">
        <Button asChild variant="outline" size="sm">
          <Link to="/ai-content/jobs">{t('aiContent.navJobs')}</Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link to="/ai-content/calendar">{t('aiContent.navCalendar')}</Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link to="/ai-content/blog">{t('aiContent.navBlog')}</Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link to="/ai-content/products">{t('aiContent.navProducts')}</Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link to="/ai-content/taxonomies">{t('aiContent.navTaxonomies')}</Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link to="/ai-content/attributes">{t('aiContent.navAttributes')}</Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link to="/ai-content/settings">{t('aiContent.navSettings')}</Link>
        </Button>
      </div>

      {overviewQ.isPending ? (
        <Skeleton className="h-32 w-full rounded-xl" />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ['pending', o?.jobs_pending ?? 0],
            ['failed', o?.jobs_failed ?? 0],
            ['done', o?.jobs_done ?? 0],
            ['calendar', o?.calendar_upcoming ?? 0],
          ].map(([key, val]) => (
            <Link key={String(key)} to={STAT_LINKS[String(key)] ?? '/ai-content/jobs'} className="block">
              <Card className="h-full transition-colors hover:bg-muted/40">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {t(`aiContent.stat.${key}`)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-semibold">{val}</div>
                </CardContent>
              </Card>
            </Link>
          ))}
          <Link to="/ai-content/jobs" className="block">
            <Card className="h-full transition-colors hover:bg-muted/40">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {t('aiContent.stat.spend')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">
                  <AiToman amount={o?.jobs_cost_toman ?? 0} locale={i18n.language} />
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>{t('aiContent.incompleteTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-muted-foreground">
            {o?.incomplete_has_more ? t('aiContent.incompleteAtLeast', { count: o?.incomplete_products ?? 0 }) : t('aiContent.incompleteCount', { count: o?.incomplete_products ?? 0 })}
          </p>
          {(o?.sample_incomplete ?? []).map((row) => (
            <div key={row.id} className="flex items-center justify-between gap-2 text-sm">
              <Link className="underline-offset-2 hover:underline" to={`/shop/products/${row.id}`}>
                {row.name}
              </Link>
              <span className="text-muted-foreground">{row.missing.join(', ')}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle>{t('aiContent.jobsTitle')}</CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link to="/ai-content/jobs">{t('aiContent.jobsViewAll')}</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-2">
          {(jobsQ.data?.items ?? []).map((job) => (
            <AiJobCard
              key={job.id}
              job={job}
              retryPending={retry.isPending}
              onRetry={(id) => void retry.mutateAsync(id)}
            />
          ))}
          {!jobsQ.data?.items?.length ? (
            <p className="text-sm text-muted-foreground">{t('aiContent.noJobs')}</p>
          ) : null}
        </CardContent>
      </Card>
    </div>
  )
}
