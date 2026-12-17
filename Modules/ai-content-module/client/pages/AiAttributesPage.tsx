import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { useQueryErrorToast } from '@/hooks/useQueryErrorToast'
import { toastApiError } from '@/lib/apiError'
import { apiFetch } from '@/lib/api'
import { buildCategoryTree, type Category } from '@/lib/categoryTree'
import { matchesAttributeStatus } from '../lib/attribute-status'
import {
  type CatAttrLabel,
  confirmAttrTemplate,
  deleteAttrTemplate,
  fetchAttrDraft,
  fetchAttrDraftStatus,
  fetchAttrTemplates,
  saveAttrMapping,
  suggestAttrTemplate,
} from '../lib/ai-content-api'

type CatRow = { id: number; name: string; slug?: string; parent?: number }

type DraftAttr = { label: string; slug: string; options: string[] }

export default function AiAttributesPage() {
  const { t } = useTranslation()
  const qc = useQueryClient()
  const [activeCatId, setActiveCatId] = useState(0)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [draftEdits, setDraftEdits] = useState<DraftAttr[] | null>(null)
  const [picked, setPicked] = useState<number[]>([])
  const [selectedCats, setSelectedCats] = useState<number[]>([])
  const [batchBusy, setBatchBusy] = useState(false)
  const [batchProgress, setBatchProgress] = useState('')
  const [batchJobs, setBatchJobs] = useState<Record<number, number>>({})
  const [queueFailures, setQueueFailures] = useState<number[]>([])
  const [batchFailures, setBatchFailures] = useState<number[]>([])
  const seededFor = useRef(0)

  const catsQ = useQuery({
    queryKey: ['product-categories', 'ai-attr'],
    queryFn: () => apiFetch<{ items: CatRow[] }>('shop/product-categories?sort=name_asc&per_page=500'),
  })
  useQueryErrorToast(catsQ)

  const listQ = useQuery({
    queryKey: ['ai-content', 'attr-templates'],
    queryFn: fetchAttrTemplates,
  })
  useQueryErrorToast(listQ)

  const draftQ = useQuery({
    queryKey: ['ai-content', 'attr-draft', activeCatId],
    queryFn: () => fetchAttrDraft(activeCatId),
    enabled: activeCatId > 0,
  })
  useQueryErrorToast(draftQ)

  const cats = catsQ.data?.items ?? []
  const draftStatusQ = useQuery({
    queryKey: ['ai-content', 'attr-draft-status', cats.map((cat) => cat.id)],
    queryFn: async () => {
      const ready: number[] = []
      for (let offset = 0; offset < cats.length; offset += 100) {
        const result = await fetchAttrDraftStatus(cats.slice(offset, offset + 100).map((cat) => cat.id))
        ready.push(...result.ready_ids)
      }
      return ready
    },
    enabled: !catsQ.isLoading && !catsQ.isError,
  })
  useQueryErrorToast(draftStatusQ)
  const jobsQ = useQuery({
    queryKey: ['ai-content', 'attribute-batch-jobs', batchJobs],
    queryFn: async () => {
      const entries = Object.entries(batchJobs)
      const results: { catId: number; job: { status: string; error_message: string } }[] = []
      for (let offset = 0; offset < entries.length; offset += 5) {
        results.push(...await Promise.all(entries.slice(offset, offset + 5).map(async ([catId, jobId]) => ({
          catId: Number(catId),
          job: await apiFetch<{ status: string; error_message: string }>(`ai-content/jobs/${jobId}`),
        }))))
      }
      return results
    },
    enabled: Object.keys(batchJobs).length > 0,
    refetchInterval: (queryState) => queryState.state.data?.some(({ job }) => ['pending', 'running', 'processing'].includes(job.status)) ? 5000 : false,
  })

  useEffect(() => {
    if (jobsQ.data?.some(({ job }) => job.status === 'done')) {
      void qc.invalidateQueries({ queryKey: ['ai-content', 'attr-draft-status'] })
      if (jobsQ.data.some(({ catId, job }) => catId === activeCatId && job.status === 'done')) {
        void qc.invalidateQueries({ queryKey: ['ai-content', 'attr-draft', activeCatId] })
      }
    }
  }, [jobsQ.data, activeCatId, qc])

  const runInBatches = async (ids: number[], work: (id: number) => Promise<void>) => {
    let done = 0
    let failed = 0
    const failedIds: number[] = []
    setBatchFailures([])
    for (let offset = 0; offset < ids.length; offset += 5) {
      const group = ids.slice(offset, offset + 5)
      const results = await Promise.allSettled(group.map(work))
      done += results.length
      failed += results.filter((result) => result.status === 'rejected').length
      results.forEach((result, index) => { if (result.status === 'rejected') failedIds.push(group[index]) })
      setBatchFailures([...failedIds])
      setBatchProgress(t('aiContent.attrBatchProgress', { done, total: ids.length, failed }))
    }
    return failed
  }

  const suggestSelected = async () => {
    setBatchBusy(true)
    setBatchProgress('')
    setQueueFailures((current) => current.filter((id) => !selectedCats.includes(id)))
    setBatchJobs((current) => Object.fromEntries(Object.entries(current).filter(([id]) => !selectedCats.includes(Number(id)))))
    try {
      const failed = await runInBatches(selectedCats, async (id) => {
        try {
          const result = await suggestAttrTemplate(id)
          setBatchJobs((current) => ({ ...current, [id]: result.job_id }))
        } catch (error) {
          setQueueFailures((current) => [...current, id])
          throw error
        }
      })
      if (failed) toast.error(t('aiContent.attrBatchErrors', { count: failed }))
      else toast.success(t('aiContent.jobQueued'))
    } finally {
      setBatchBusy(false)
    }
  }

  const confirmSelected = async () => {
    setBatchBusy(true)
    setBatchProgress('')
    try {
      const failed = await runInBatches(selectedCats, async (id) => {
        if (queueFailures.includes(id)) throw new Error('queue failed')
        const job = jobsQ.data?.find((item) => item.catId === id)?.job
        if (batchJobs[id] && job?.status !== 'done') throw new Error('job incomplete')
        const draft = id === activeCatId && draftEdits ? { attributes: draftEdits } : (await fetchAttrDraft(id)).draft
        if (!draft?.attributes?.length) throw new Error('empty draft')
        await confirmAttrTemplate(id, draft)
      })
      if (failed) toast.error(t('aiContent.attrBatchErrors', { count: failed }))
      else toast.success(t('common.saved'))
      if (!failed) setDraftEdits(null)
      void qc.invalidateQueries({ queryKey: ['ai-content'] })
    } finally {
      setBatchBusy(false)
    }
  }
  const savedByCat = useMemo(() => {
    const map = new Map<number, string[]>()
    for (const row of listQ.data?.items ?? []) {
      map.set(row.product_cat_id, (row.labels ?? []).map((l) => l.label))
    }
    return map
  }, [listQ.data])

  const readyCats = useMemo(() => new Set(draftStatusQ.data ?? []), [draftStatusQ.data])
  const treeRows = useMemo(() => {
    const asCategories: Category[] = cats.map((i) => ({
      id: i.id,
      name: i.name,
      slug: i.slug ?? '',
      parent: i.parent ?? 0,
      description: '',
      count: 0,
      url: '',
    }))
    const tree = buildCategoryTree(asCategories)
    const q = query.trim().toLowerCase()
    return tree.filter(({ node }) => {
      if (q && !node.name.toLowerCase().includes(q)) return false
      return matchesAttributeStatus(statusFilter, savedByCat.has(node.id), readyCats.has(node.id), selectedCats.includes(node.id))
    })
  }, [cats, query, statusFilter, savedByCat, readyCats, selectedCats])

  const catAttrs = useMemo(() => {
    const byId = new Map<number, CatAttrLabel>()
    const saved = (listQ.data?.items ?? []).find((r) => r.product_cat_id === activeCatId)
    for (const row of saved?.labels ?? []) {
      const id = row.attribute_id ?? 0
      if (id > 0) byId.set(id, row)
    }
    for (const row of draftQ.data?.discovered ?? []) {
      const id = row.attribute_id ?? 0
      if (id > 0 && !byId.has(id)) byId.set(id, row)
    }
    for (const row of draftQ.data?.template?.labels ?? []) {
      const id = row.attribute_id ?? 0
      if (id > 0 && !byId.has(id)) byId.set(id, row)
    }
    return [...byId.values()]
  }, [activeCatId, listQ.data, draftQ.data])

  useEffect(() => {
    if (!activeCatId || seededFor.current === activeCatId) return
    const tplIds = draftQ.data?.template?.attribute_ids ?? []
    if (tplIds.length) {
      setPicked(tplIds)
      seededFor.current = activeCatId
      return
    }
    const saved = (listQ.data?.items ?? []).find((r) => r.product_cat_id === activeCatId)
    if (saved?.attribute_ids?.length) {
      setPicked(saved.attribute_ids)
      seededFor.current = activeCatId
      return
    }
    if (draftQ.isFetching) return
    const discovered = draftQ.data?.discovered ?? []
    setPicked(discovered.map((d) => d.attribute_id ?? 0).filter((id) => id > 0))
    seededFor.current = activeCatId
  }, [activeCatId, draftQ.data, draftQ.isFetching, listQ.data])

  const suggest = useMutation({
    mutationFn: () => suggestAttrTemplate(activeCatId),
    onSuccess: (result) => {
      toast.success(t('aiContent.jobQueued'))
      setBatchJobs((current) => ({ ...current, [activeCatId]: result.job_id }))
    },
    onError: (e: Error) => toastApiError(t, e),
  })

  const saveMap = useMutation({
    mutationFn: () => saveAttrMapping(activeCatId, picked),
    onSuccess: () => {
      toast.success(t('common.saved'))
      void qc.invalidateQueries({ queryKey: ['ai-content'] })
    },
    onError: (e: Error) => toastApiError(t, e),
  })

  const serverDraft = draftQ.data?.draft?.attributes ?? []
  const draftAttrs = draftEdits ?? serverDraft

  const confirm = useMutation({
    mutationFn: () => confirmAttrTemplate(activeCatId, { attributes: draftAttrs }),
    onSuccess: () => {
      toast.success(t('common.saved'))
      setDraftEdits(null)
      void qc.invalidateQueries({ queryKey: ['ai-content'] })
    },
    onError: (e: Error) => toastApiError(t, e),
  })

  const remove = useMutation({
    mutationFn: (id: number) => deleteAttrTemplate(id),
    onSuccess: () => {
      toast.success(t('common.deleted'))
      void qc.invalidateQueries({ queryKey: ['ai-content'] })
    },
    onError: (e: Error) => toastApiError(t, e),
  })

  const toggleAttr = (id: number, on: boolean) => {
    setPicked((base) => (on ? (base.includes(id) ? base : [...base, id]) : base.filter((x) => x !== id)))
  }

  const selectCat = (id: number) => {
    setActiveCatId(id)
    seededFor.current = 0
    setDraftEdits(null)
    const row = (listQ.data?.items ?? []).find((r) => r.product_cat_id === id)
    setPicked(row?.attribute_ids ?? [])
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">{t('aiContent.attributesTitle')}</h1>
        <p className="text-muted-foreground mt-1 text-sm">{t('aiContent.attrPageLead')}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(16rem,22rem)_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>{t('aiContent.attrPickCategory')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('products.editor.taxonomySearch')}
              className="h-8 text-sm"
            />
            <select className="border-input bg-background h-9 w-full rounded-md border px-2 text-sm" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label={t('aiContent.attrFilterLabel')}>
              <option value="all">{t('aiContent.attrFilterAll')}</option>
              <option value="untouched" disabled={draftStatusQ.isLoading || draftStatusQ.isError || listQ.isLoading || listQ.isError}>{t('aiContent.attrFilterUntouched')}</option>
              <option value="unmapped">{t('aiContent.attrFilterUnmapped')}</option>
              <option value="mapped">{t('aiContent.attrFilterMapped')}</option>
              <option value="draft">{t('aiContent.attrFilterDraft')}</option>
              <option value="selected">{t('aiContent.attrFilterSelected')}</option>
              <option value="unselected">{t('aiContent.attrFilterUnselected')}</option>
            </select>
            <div className="text-muted-foreground text-xs">{t('aiContent.attrCounts', { total: cats.length, mapped: savedByCat.size, draft: readyCats.size })}</div>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm" variant="outline" disabled={batchBusy || !cats.length} onClick={() => setSelectedCats(cats.map((cat) => cat.id))}>{t('aiContent.attrSelectAll')}</Button>
              <Button size="sm" variant="outline" disabled={batchBusy || listQ.isLoading || listQ.isError || draftStatusQ.isLoading || draftStatusQ.isError || !cats.length} onClick={() => setSelectedCats(cats.filter((cat) => !savedByCat.has(cat.id) && !readyCats.has(cat.id)).map((cat) => cat.id))}>{t('aiContent.attrSelectUntouched')}</Button>
              <Button size="sm" variant="outline" disabled={batchBusy || listQ.isLoading || listQ.isError || !cats.length} onClick={() => setSelectedCats(cats.filter((cat) => !savedByCat.has(cat.id)).map((cat) => cat.id))}>{t('aiContent.attrSelectUnmapped')}</Button>
              <Button size="sm" variant="outline" disabled={batchBusy || listQ.isLoading || listQ.isError || !cats.length} onClick={() => setSelectedCats(cats.filter((cat) => savedByCat.has(cat.id)).map((cat) => cat.id))}>{t('aiContent.attrSelectMapped')}</Button>
              <Button size="sm" variant="outline" disabled={batchBusy || draftStatusQ.isLoading || draftStatusQ.isError || !readyCats.size} onClick={() => setSelectedCats(cats.filter((cat) => readyCats.has(cat.id)).map((cat) => cat.id))}>{t('aiContent.attrSelectDraft')}</Button>
              <Button size="sm" variant="ghost" disabled={batchBusy || !selectedCats.length} onClick={() => setSelectedCats([])}>{t('aiContent.attrClearSelection')}</Button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm" variant="outline" disabled={batchBusy || !treeRows.length} onClick={() => {
                const visible = treeRows.map(({ node }) => node.id)
                setSelectedCats((current) => visible.every((id) => current.includes(id)) ? current.filter((id) => !visible.includes(id)) : Array.from(new Set([...current, ...visible])))
              }}>{t('aiContent.attrSelectVisible')}</Button>
              <span className="text-muted-foreground text-xs">{t('aiContent.attrSelectedCount', { count: selectedCats.length })}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" disabled={batchBusy || !selectedCats.length} onClick={() => void suggestSelected()}>{t('aiContent.attrSuggestSelected')}</Button>
              <Button size="sm" variant="outline" disabled={batchBusy || !selectedCats.length || (Object.keys(batchJobs).length > 0 && (!jobsQ.data || jobsQ.isError || jobsQ.data.some(({ job }) => ['pending', 'running', 'processing'].includes(job.status))))} onClick={() => void confirmSelected()}>{t('aiContent.attrConfirmSelected')}</Button>
            </div>
            {batchProgress ? <p role="status" className="text-muted-foreground text-xs">{batchProgress}</p> : null}
            {batchFailures.length ? <p className="text-destructive text-xs">{t('aiContent.attrFailedCategories', { names: batchFailures.map((id) => cats.find((cat) => cat.id === id)?.name ?? `#${id}`).join('، ') })}</p> : null}
            {jobsQ.data?.length ? <p role="status" className="text-muted-foreground text-xs">{t('aiContent.attrJobsProgress', { done: jobsQ.data.filter(({ job }) => job.status === 'done').length, total: jobsQ.data.length, failed: jobsQ.data.filter(({ job }) => ['failed', 'cancelled'].includes(job.status)).length })}</p> : null}
            <div className="max-h-[28rem] overflow-y-auto rounded-md border p-1.5 text-sm">
              {catsQ.isLoading ? (
                <p className="text-muted-foreground px-1 py-2 text-xs">{t('common.loading')}</p>
              ) : treeRows.length === 0 ? (
                <p className="text-muted-foreground px-1 py-2 text-xs">{t('products.noCategories')}</p>
              ) : (
                treeRows.map(({ node, depth }) => {
                  const mapped = savedByCat.has(node.id)
                  const active = activeCatId === node.id
                  return (
                    <div
                      key={node.id}
                      className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-start ${
                        active ? 'bg-muted font-medium' : 'hover:bg-muted/60'
                      }`}
                      style={{ paddingInlineStart: `${0.5 + depth * 0.875}rem` }}
                    >
                      <Checkbox checked={selectedCats.includes(node.id)} disabled={batchBusy} onCheckedChange={(checked) => setSelectedCats((current) => checked === true ? [...current, node.id] : current.filter((id) => id !== node.id))} aria-label={t('aiContent.attrSelectCategory', { name: node.name })} />
                      <button type="button" className="min-w-0 flex-1 truncate text-start" onClick={() => selectCat(node.id)}>{node.name}</button>
                      {jobsQ.data?.find(({ catId }) => catId === node.id)?.job.status === 'failed' ? <span className="text-destructive text-xs" title={jobsQ.data.find(({ catId }) => catId === node.id)?.job.error_message}>{t('aiContent.attrJobFailed')}</span> : null}
                      {readyCats.has(node.id) ? <span className="text-muted-foreground shrink-0 text-[10px]">{t('aiContent.attrDraftReady')}</span> : null}
                      {mapped ? (
                        <span className="text-muted-foreground shrink-0 text-[10px]">{t('aiContent.attrMapped')}</span>
                      ) : null}
                    </div>
                  )
                })
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              {activeCatId
                ? t('aiContent.attrForCategory', {
                    name: cats.find((c) => c.id === activeCatId)?.name ?? `#${activeCatId}`,
                  })
                : t('aiContent.attrSelectCategoryFirst')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!activeCatId ? (
              <p className="text-muted-foreground text-sm">{t('aiContent.attrSelectCategoryFirst')}</p>
            ) : (
              <>
                <div className="max-h-72 space-y-1 overflow-y-auto rounded-md border p-2">
                  {catAttrs.map((attr) => {
                    const id = attr.attribute_id ?? 0
                    const opts = attr.options ?? []
                    return (
                      <label key={id} className="flex cursor-pointer items-start gap-2 py-1 text-sm">
                        <Checkbox
                          className="mt-0.5"
                          checked={picked.includes(id)}
                          onCheckedChange={(v) => toggleAttr(id, v === true)}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate">{attr.label}</span>
                          {opts.length ? (
                            <span className="text-muted-foreground block text-xs">{opts.join(' · ')}</span>
                          ) : null}
                        </span>
                      </label>
                    )
                  })}
                  {!catAttrs.length ? (
                    <p className="text-muted-foreground text-xs">{t('aiContent.noCategoryAttributes')}</p>
                  ) : null}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" disabled={saveMap.isPending} onClick={() => void saveMap.mutateAsync()}>
                    {t('aiContent.saveMapping')}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={suggest.isPending}
                    onClick={() => void suggest.mutateAsync()}
                  >
                    {t('aiContent.suggest')}
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => void draftQ.refetch()}>
                    {t('common.refresh')}
                  </Button>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium">{t('aiContent.attrSuggestTitle')}</div>
                  {draftAttrs.map((a, i) => (
                    <div key={`${a.label}-${i}`} className="space-y-1 rounded-md border p-2 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <Input
                          className="h-8"
                          value={a.label}
                          onChange={(e) => {
                            const next = draftAttrs.map((row, idx) =>
                              idx === i ? { ...row, label: e.target.value } : row,
                            )
                            setDraftEdits(next)
                          }}
                        />
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setDraftEdits(draftAttrs.filter((_, idx) => idx !== i))}
                        >
                          {t('common.delete')}
                        </Button>
                      </div>
                      <Input
                        className="h-8 text-xs"
                        value={(a.options ?? []).join(', ')}
                        onChange={(e) => {
                          const options = e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean)
                          const next = draftAttrs.map((row, idx) => (idx === i ? { ...row, options } : row))
                          setDraftEdits(next)
                        }}
                      />
                    </div>
                  ))}
                  {!draftAttrs.length ? (
                    <p className="text-muted-foreground text-sm">{t('aiContent.noAttrDraft')}</p>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={confirm.isPending || Boolean(batchJobs[activeCatId] && jobsQ.data?.find(({ catId }) => catId === activeCatId)?.job.status !== 'done')}
                      onClick={() => void confirm.mutateAsync()}
                    >
                      {t('aiContent.confirmTemplate')}
                    </Button>
                  )}
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('aiContent.attrTemplates')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {(listQ.data?.items ?? []).map((row) => (
            <div
              key={row.id}
              className="flex flex-wrap items-center justify-between gap-2 border-b py-2 text-sm last:border-0"
            >
              <button type="button" className="text-start" onClick={() => selectCat(row.product_cat_id)}>
                <div className="font-medium">{row.category_name || `#${row.product_cat_id}`}</div>
                <div className="text-muted-foreground">
                  {(row.labels ?? []).map((l) => l.label).join(' · ') || row.attribute_ids.join(', ')}
                </div>
              </button>
              <Button size="sm" variant="destructive" onClick={() => void remove.mutateAsync(row.product_cat_id)}>
                {t('common.delete')}
              </Button>
            </div>
          ))}
          {!listQ.data?.items?.length ? (
            <p className="text-muted-foreground text-sm">{t('aiContent.noTemplates')}</p>
          ) : null}
        </CardContent>
      </Card>
    </div>
  )
}
