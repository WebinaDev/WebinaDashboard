/**
 * Shared notifications-settings query + response types.
 *
 * Extracted from `SiteNotificationsPanel.tsx` so that panel exports only a component
 * (Fast Refresh / HMR), and so the email/OTP panels do not import a component module just
 * to reuse the query.
 */
import { useQuery } from '@tanstack/react-query'

import { apiFetch } from '@/lib/api'

export type NotifyEventCatalogItem = { key: string; label: string; group?: string }
export type NotifyVariable = { token: string; label: string }

export type SiteEventRow = {
  customer?: boolean
  admin?: boolean
  title_customer?: string
  body_customer?: string
  title_admin?: string
  body_admin?: string
}

export type OtpSettings = {
  login_enabled?: boolean
  register_enabled?: boolean
  length?: number
  expiry_minutes?: number
  max_attempts?: number
  site_notice?: boolean
  channels?: {
    sms?: boolean
    email?: boolean
    bale?: boolean
    telegram?: boolean
  }
  templates?: {
    login?: string
    register?: string
  }
}

export type NotifySettings = {
  site: { enabled?: boolean; events?: Record<string, SiteEventRow> }
  email: {
    enabled?: boolean
    smtp?: Record<string, unknown>
    events?: Record<string, Record<string, unknown>>
  }
  otp?: OtpSettings
  event_catalog?: NotifyEventCatalogItem[]
  variables?: NotifyVariable[]
}

export function useNotifySettingsQuery() {
  return useQuery({
    queryKey: ['notifications', 'settings'],
    queryFn: () => apiFetch<NotifySettings>('notifications/settings'),
  })
}
