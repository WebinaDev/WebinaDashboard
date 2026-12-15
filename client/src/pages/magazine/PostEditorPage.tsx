import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useMatch, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { toastApiError } from '@/lib/apiError'

import { AiGenerateButton } from '@/components/AiGenerateButton'
import { PostCategoriesPanel } from '@/components/magazine/PostCategoriesPanel'
import { QueryErrorState } from '@/components/QueryErrorState'
import { PostFeaturedImagePanel } from '@/components/magazine/PostFeaturedImagePanel'
import { PostPublishPanel, type PostVisibility } from '@/components/magazine/PostPublishPanel'
import { PostTagsPanel } from '@/components/magazine/PostTagsPanel'
import { RichTextEditor } from '@/components/magazine/LazyRichTextEditor'
import { PageShell } from '@/components/PageShell'
import { SimpleSeoFields, type SimpleSeo } from '@/components/seo/SimpleSeoFields'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import { Textarea } from '@/components/ui/textarea'
import { useQueryErrorToast } from '@/hooks/useQueryErrorToast'
import { apiFetch } from '@/lib/api'

type PostTag = { id: number; name: string }

type Post = {
  id: number
  title: string
  content: string
  excerpt?: string
  status: string
  categories: number[]
  tags: PostTag[]
  featured_image_id: number
  featured_image_url: string
  comment_status: 'open' | 'closed'
  visibility: PostVisibility
  password: string
  date: string
  seo?: SimpleSeo
}

function toDateTimeLocal(value?: string) {
  if (!value) return dayjs().format('YYYY-MM-DDTHH:mm')
  const parsed = dayjs(value)
  return parsed.isValid() ? parsed.format('YYYY-MM-DDTHH:mm') : dayjs().format('YYYY-MM-DDTHH:mm')
}

function buildPostPayload(input: {
  title: string
  content: string
  excerpt: string
  status: string
  categories: number[]
  tags: string[]
  featuredImageId: number
  commentStatus: 'open' | 'closed'
  visibility: PostVisibility
  password: string
  publishImmediately: boolean
  publishDate: string
  seo: SimpleSeo
}) {
  const body: Record<string, unknown> = {
    title: input.title,
    content: input.content,
    excerpt: input.excerpt,
    status: input.status,
    categories: input.categories,
    tags: input.tags,
    featured_image_id: input.featuredImageId,
    comment_status: input.commentStatus,
    visibility: input.visibility,
    seo: input.seo,
  }

  if (input.visibility === 'password' && input.password.trim()) {
    body.password = input.password.trim()
  }

  if (input.visibility === 'private') {
    body.status = 'private'
  } else if (input.visibility === 'password') {
    body.status = 'publish'
  }

  if (!input.publishImmediately) {
    body.date = dayjs(input.publishDate).toISOString()
    if (dayjs(input.publishDate).isAfter(dayjs()) && input.visibility === 'public') {
      body.status = 'publish'
    }
  }

  return body
}

export default function PostEditorPage() {
  const { t } = useTranslation()
  const nav = useNavigate()
  const qc = useQueryClient()
  const isNew = useMatch('/magazine/new')
  const { postId } = useParams<{ postId: string }>()
  const id = isNew ? undefined : postId ? parseInt(postId, 10) : undefined

  const [title, setTitle] = useState('')
  const [aiFields, setAiFields] = useState<string[]>(['title', 'excerpt', 'content', 'tags', 'category_names', 'seo'])
  const [content, setContent] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [seo, setSeo] = useState<SimpleSeo>({})
  const [status, setStatus] = useState('draft')
  const [categories, setCategories] = useState<number[]>([])
  const [tags, setTags] = useState<string[]>([])
  const [featuredImageId, setFeaturedImageId] = useState(0)
  const [featuredImageUrl, setFeaturedImageUrl] = useState('')
  const [commentStatus, setCommentStatus] = useState<'open' | 'closed'>('open')
  const [visibility, setVisibility] = useState<PostVisibility>('public')
  const [password, setPassword] = useState('')
  const [publishImmediately, setPublishImmediately] = useState(true)
  const [publishDate, setPublishDate] = useState(() => dayjs().format('YYYY-MM-DDTHH:mm'))

  const postQ = useQuery({
    queryKey: ['post', id],
    queryFn: () => apiFetch<Post>(`content/posts/${id}`),
    enabled: Boolean(id),
  })
  useQueryErrorToast(postQ)

  useEffect(() => {
    if (!postQ.data) return
    const p = postQ.data
    setTitle(p.title)
    setContent(p.content)
    setExcerpt(p.excerpt ?? '')
    setSeo(p.seo ?? {})
    setStatus(p.status)
    setCategories(p.categories ?? [])
    setTags((p.tags ?? []).map((tag) => tag.name))
    setFeaturedImageId(p.featured_image_id ?? 0)
    setFeaturedImageUrl(p.featured_image_url ?? '')
    setCommentStatus(p.comment_status === 'closed' ? 'closed' : 'open')
    setVisibility(p.visibility ?? 'public')
    setPassword('')
    const dateLocal = toDateTimeLocal(p.date)
    setPublishDate(dateLocal)
    const isFuture = dayjs(p.date).isAfter(dayjs())
    setPublishImmediately(!isFuture && p.status !== 'future')
  }, [postQ.data])

  const save = useMutation({
    mutationFn: async () => {
      const payload = buildPostPayload({
        title,
        content,
        excerpt,
        status,
        categories,
        tags,
        featuredImageId,
        commentStatus,
        visibility,
        password,
        publishImmediately,
        publishDate,
        seo,
      })

      if (id) {
        return apiFetch<Post>(`content/posts/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      }
      return apiFetch<Post>('content/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
    },
    onSuccess: (p) => {
      void qc.invalidateQueries({ queryKey: ['posts'] })
      if (id) void qc.invalidateQueries({ queryKey: ['post', id] })
      toast.success(t('common.saved'))
      if (!id && p.id) {
        nav(`/magazine/posts/${p.id}`, { replace: true })
      }
    },
    onError: (e: Error) => toastApiError(t, e),
  })

  const loading = Boolean(id) && postQ.isLoading
  const loadFailed = Boolean(id) && postQ.isError

  if (loadFailed) {
    return (
      <PageShell title={t('posts.editTitle')}>
        <QueryErrorState onRetry={() => void postQ.refetch()} />
      </PageShell>
    )
  }

  return (
    <PageShell title={id ? t('posts.editTitle') : t('posts.newTitle')}>
      <div className="flex flex-wrap justify-end gap-2">
        {id && aiFields.length ? <AiGenerateButton type="post" id={id} payload={{ fields: aiFields }} onDone={() => void postQ.refetch()} confirmMessage={t('aiContent.postUnsavedConfirm')} /> : null}
        <Button type="button" variant="outline" size="sm" disabled={save.isPending || loading || loadFailed} onClick={() => void save.mutateAsync()}>
          {t('common.save')}
        </Button>
      </div>

      {id ? <div className="flex flex-wrap gap-3 py-2">{['title', 'slug', 'excerpt', 'content', 'tags', 'category_names', 'seo'].map((field) => <label key={field} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={aiFields.includes(field)} onChange={(event) => setAiFields((current) => event.target.checked ? [...current, field] : current.filter((item) => item !== field))} />{t(`aiContent.blogField.${field}`)}</label>)}</div> : null}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-4">
          <Card className="gap-4 py-4 shadow-sm">
            <CardHeader className="px-4 pb-0">
              <CardTitle className="text-sm font-semibold">{t('posts.fieldTitle')}</CardTitle>
            </CardHeader>
            <CardContent className="px-4">
              {loading ? (
                <Skeleton className="h-10 w-full" />
              ) : (
                <Input
                  id="post-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t('posts.titlePlaceholder')}
                  className="border-0 px-0 text-lg font-medium shadow-none focus-visible:ring-0"
                />
              )}
            </CardContent>
          </Card>

          <Card className="gap-4 py-4 shadow-sm">
            <CardHeader className="px-4 pb-0">
              <CardTitle className="text-sm font-semibold">{t('aiContent.excerpt')}</CardTitle>
            </CardHeader>
            <CardContent className="px-4 space-y-1">
              <Label className="sr-only">{t('aiContent.excerpt')}</Label>
              <Textarea rows={3} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} disabled={loading || save.isPending} />
            </CardContent>
          </Card>

          <Card className="gap-4 py-4 shadow-sm">
            <CardHeader className="px-4 pb-0">
              <CardTitle className="text-sm font-semibold">{t('posts.fieldContent')}</CardTitle>
            </CardHeader>
            <CardContent className="px-4">
              {loading ? (
                <Skeleton className="min-h-72 w-full" />
              ) : (
                <RichTextEditor
                  value={content}
                  onChange={setContent}
                  disabled={save.isPending}
                  placeholder={t('posts.contentPlaceholder')}
                />
              )}
            </CardContent>
          </Card>

          {!loading ? <SimpleSeoFields seo={seo} onChange={setSeo} /> : null}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-4 lg:self-start">
          {loading ? (
            <>
              <Skeleton className="h-56 w-full rounded-xl" />
              <Skeleton className="h-44 w-full rounded-xl" />
              <Skeleton className="h-36 w-full rounded-xl" />
              <Skeleton className="h-40 w-full rounded-xl" />
            </>
          ) : (
            <>
              <PostPublishPanel
                status={status}
                onStatusChange={setStatus}
                visibility={visibility}
                onVisibilityChange={setVisibility}
                password={password}
                onPasswordChange={setPassword}
                commentStatus={commentStatus}
                onCommentStatusChange={setCommentStatus}
                publishImmediately={publishImmediately}
                onPublishImmediatelyChange={setPublishImmediately}
                publishDate={publishDate}
                onPublishDateChange={setPublishDate}
                onSave={() => void save.mutateAsync()}
                isSaving={save.isPending}
              />
              <PostCategoriesPanel selected={categories} onChange={setCategories} />
              <PostTagsPanel tags={tags} onChange={setTags} />
              <PostFeaturedImagePanel
                imageId={featuredImageId}
                imageUrl={featuredImageUrl}
                onChange={(item) => {
                  setFeaturedImageId(item.id)
                  setFeaturedImageUrl(item.url)
                }}
                onRemove={() => {
                  setFeaturedImageId(0)
                  setFeaturedImageUrl('')
                }}
              />
            </>
          )}
        </aside>
      </div>
    </PageShell>
  )
}
