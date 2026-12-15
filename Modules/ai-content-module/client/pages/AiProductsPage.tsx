import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useQueryErrorToast } from '@/hooks/useQueryErrorToast'
import { toastApiError } from '@/lib/apiError'
import { apiFetch } from '@/lib/api'
import { enqueueAiProposals, fetchAiCostEstimate, fetchIncompleteProducts, fillProductsBatch, generateAi } from '../lib/ai-content-api'
import { AiToman } from '../components/AiToman'

const PRODUCT_FIELDS = ['name', 'english_name', 'slug', 'short_description', 'description', 'tags', 'categories', 'brands', 'attributes', 'seo', 'faqs', 'ai_review_summary', 'custom_labels', 'image_seo'] as const

export default function AiProductsPage() {
  const { t, i18n } = useTranslation()
  const qc = useQueryClient()
  const [fields, setFields] = useState<string[]>([...PRODUCT_FIELDS])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(0)
  const [brand, setBrand] = useState(0)
  const [stock, setStock] = useState('')
  const [limit, setLimit] = useState('20')
  const [cursor, setCursor] = useState(0)
  const [history, setHistory] = useState<number[]>([])
  const count = Math.min(200, Math.max(1, Number.parseInt(limit, 10) || 1))
  const resetCursor = () => { setCursor(0); setHistory([]) }

  const categoriesQ = useQuery({ queryKey: ['ai-content', 'product-categories'], queryFn: () => apiFetch<{ items: { id: number; name: string }[] }>('shop/product-categories?per_page=100&sort=name_asc') })
  const brandsQ = useQuery({ queryKey: ['ai-content', 'product-brands'], queryFn: () => apiFetch<{ items: { id: number; name: string }[] }>('shop/brands?per_page=100&sort=name_asc') })

  const listQ = useQuery({
    queryKey: ['ai-content', 'incomplete', count, category, brand, stock, search, cursor],
    queryFn: () => fetchIncompleteProducts(count, { category, brand, stock, search: search.trim(), cursor }),
  })
  useQueryErrorToast(listQ)

  const costQ = useQuery({
    queryKey: ['ai-content', 'cost-estimate'],
    queryFn: () => fetchAiCostEstimate(),
  })
  useQueryErrorToast(costQ)

  const batch = useMutation({
    mutationFn: () => fillProductsBatch((listQ.data?.items ?? []).map((item) => item.id), fields),
    onSuccess: (res) => {
      toast.success(t('aiContent.batchQueued', { count: res.count }))
      void qc.invalidateQueries({ queryKey: ['ai-content'] })
    },
    onError: (e: Error) => toastApiError(t, e),
  })

  const one = useMutation({
    mutationFn: (id: number) => generateAi({ type: 'product', id, sync: false, payload: { fields } }),
    onSuccess: (res) => {
      if (!res?.job_id || res.job_id < 1) {
        toast.error(t('aiContent.jobQueueFailed'))
        return
      }
      toast.success(t('aiContent.jobQueued'))
      void qc.invalidateQueries({ queryKey: ['ai-content'] })
    },
    onError: (e: Error) => toastApiError(t, e),
  })

  const titles = useMutation({
    mutationFn: (id: number) => enqueueAiProposals('title', [id]),
    onSuccess: () => {
      toast.success(t('aiContent.jobQueued'))
      void qc.invalidateQueries({ queryKey: ['ai-content'] })
    },
    onError: (e: Error) => toastApiError(t, e),
  })

  const n = listQ.data?.items?.length ?? 0
  const per = costQ.data?.entities.product?.cost_toman.mid ?? 0

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={() => {
          if (fields.includes('image_seo') && !window.confirm(t('aiContent.imageSeoSharedConfirm'))) return
          void batch.mutateAsync()
        }} disabled={batch.isPending || listQ.isFetching || listQ.isError || !fields.length || !listQ.data?.items?.length}>
          {t('aiContent.fillIncomplete')}
        </Button>
        <span className="text-muted-foreground text-xs">{t('aiContent.batchAllFieldsHint')}</span>
        {listQ.isSuccess && !listQ.isFetching ? <span className="text-muted-foreground text-xs">{t('aiContent.batchReady', { count: n })}</span> : null}
        <Link className="text-sm underline" to="/ai-content/titles">{t('aiContent.titlesPageTitle')}</Link>
        {n > 0 && per > 0 ? (
          <p className="text-muted-foreground text-sm">
            {t('aiContent.costBatchHint', { count: n })}{' '}
            <AiToman amount={per} locale={i18n.language} />
            {' × '}
            {n}
            {' ≈ '}
            <AiToman amount={per * n} locale={i18n.language} />
          </p>
        ) : null}
      </div>

      <Card>
        <CardHeader><CardTitle>{t('aiContent.selectProductFields')}</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <Button type="button" size="sm" variant="outline" onClick={() => setFields([...PRODUCT_FIELDS])}>{t('aiContent.selectAllFields')}</Button>
            <Button type="button" size="sm" variant="outline" onClick={() => setFields([])}>{t('aiContent.clearFields')}</Button>
          </div>
          <div className="flex flex-wrap gap-3">
            {PRODUCT_FIELDS.map((field) => (
              <label key={field} className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={fields.includes(field)} onChange={(event) => setFields((current) => event.target.checked ? [...current, field] : current.filter((item) => item !== field))} />
                {t(`aiContent.field.${field}`)}
              </label>
            ))}
          </div>
          <p className="text-muted-foreground text-xs">{t('aiContent.imageSeoSharedHint')}</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Input value={search} onChange={(event) => { setSearch(event.target.value); resetCursor() }} placeholder={t('aiContent.productSearchPlaceholder')} aria-label={t('aiContent.productSearchPlaceholder')} />
            <select aria-label={t('aiContent.filterCategory')} className="h-9 rounded-md border bg-background px-2 text-sm" value={category} onChange={(event) => { setCategory(Number(event.target.value)); resetCursor() }}><option value={0}>{t('aiContent.allCategories')}</option>{(categoriesQ.data?.items ?? []).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
            <select aria-label={t('aiContent.filterBrand')} className="h-9 rounded-md border bg-background px-2 text-sm" value={brand} onChange={(event) => { setBrand(Number(event.target.value)); resetCursor() }}><option value={0}>{t('aiContent.allBrands')}</option>{(brandsQ.data?.items ?? []).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
            <select aria-label={t('aiContent.filterStock')} className="h-9 rounded-md border bg-background px-2 text-sm" value={stock} onChange={(event) => { setStock(event.target.value); resetCursor() }}><option value="">{t('aiContent.allStock')}</option><option value="instock">{t('aiContent.stockIn')}</option><option value="outofstock">{t('aiContent.stockOut')}</option><option value="onbackorder">{t('aiContent.stockBackorder')}</option></select>
            <label className="space-y-1 text-sm">{t('aiContent.queueLimit')}<Input type="number" min={1} max={200} value={limit} onChange={(event) => { setLimit(event.target.value); resetCursor() }} onBlur={() => setLimit(String(count))} /></label>
          </div>
          {(categoriesQ.isError || brandsQ.isError) ? <p role="alert" className="text-destructive text-sm">{t('aiContent.filtersFailed')}</p> : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('aiContent.incompleteTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {(listQ.data?.items ?? []).map((row) => (
            <div key={row.id} className="flex flex-wrap items-center justify-between gap-2 border-b py-2 text-sm last:border-0">
              <div>
                <Link className="font-medium underline-offset-2 hover:underline" to={`/shop/products/${row.id}`}>
                  {row.name}
                </Link>
                <div className="text-muted-foreground">{row.missing.map((field) => t(`aiContent.field.${field}`)).join('، ')}</div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline" disabled={one.isPending || !fields.length} onClick={() => {
                  if (fields.includes('image_seo') && !window.confirm(t('aiContent.imageSeoSharedConfirm'))) return
                  void one.mutateAsync(row.id)
                }}>
                  {t('aiContent.generate')}
                </Button>
                <Button size="sm" variant="ghost" disabled={titles.isPending} onClick={() => void titles.mutateAsync(row.id)}>
                  {t('aiContent.titleSuggestOne')}
                </Button>
                <a className="inline-flex items-center rounded-md px-3 py-1 text-sm underline" href={`https://torob.com/search/?query=${encodeURIComponent(row.name)}`} target="_blank" rel="noopener noreferrer">{t('aiContent.searchTorob')}</a>
              </div>
            </div>
          ))}
          {listQ.isFetching ? <p className="text-muted-foreground text-sm">{t('aiContent.incompleteLoading')}</p> : null}
          {listQ.isError ? <p role="alert" className="text-destructive text-sm">{t('aiContent.incompleteError')} <button type="button" className="underline" onClick={() => void listQ.refetch()}>{t('common.retry')}</button></p> : null}
          {listQ.isSuccess && !listQ.isFetching && !listQ.data.criteria.length ? <p className="text-sm text-muted-foreground">{t('aiContent.noCriteria')}</p> : null}
          {listQ.isSuccess && !listQ.isFetching && listQ.data.criteria.length > 0 && !listQ.data.items.length ? <p className="text-sm text-muted-foreground">{listQ.data.has_more ? t('aiContent.noIncompleteContinue') : t('aiContent.noIncompleteFiltered')}</p> : null}
          <div className="flex gap-2 pt-2">
            <Button size="sm" variant="outline" disabled={!history.length || listQ.isFetching} onClick={() => { setCursor(history[history.length - 1]); setHistory((current) => current.slice(0, -1)) }}>{t('aiContent.previousPage')}</Button>
            <Button size="sm" variant="outline" disabled={!listQ.data?.has_more || listQ.isFetching} onClick={() => { setHistory((current) => [...current, cursor]); setCursor(listQ.data?.next_cursor ?? cursor) }}>{t('aiContent.nextPage')}</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
