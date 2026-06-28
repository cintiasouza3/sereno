// Armazenamento local (navegador) — usado enquanto o Supabase não está conectado.
// Guarda o perfil do lead e uma fila de eventos para sincronizar depois.

const KEY_PROFILE = 'sereno.profile'
const KEY_EVENTS = 'sereno.events'

export type LocalProfile = {
  userId: string
  nome: string
  whatsapp: string
  consentLgpd: boolean
  consentContato: boolean
  consentPersonalizacao: boolean
  createdAt: string
}

export type LocalEvent = { tipo: string; payload: Record<string, unknown>; at: string }

type LeadInput = {
  nome: string
  whatsapp: string
  consentLgpd: boolean
  consentContato: boolean
  consentPersonalizacao: boolean
  userId?: string
}

function makeId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `id-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`
}

export function saveLocalProfile(input: LeadInput): LocalProfile {
  const existing = getLocalProfile()
  const profile: LocalProfile = {
    userId: input.userId ?? existing?.userId ?? makeId(),
    nome: input.nome,
    whatsapp: input.whatsapp,
    consentLgpd: input.consentLgpd,
    consentContato: input.consentContato,
    consentPersonalizacao: input.consentPersonalizacao,
    createdAt: existing?.createdAt ?? new Date().toISOString(),
  }
  if (typeof window !== 'undefined') localStorage.setItem(KEY_PROFILE, JSON.stringify(profile))
  return profile
}

export function getLocalProfile(): LocalProfile | null {
  if (typeof window === 'undefined') return null
  const raw = localStorage.getItem(KEY_PROFILE)
  if (!raw) return null
  try {
    return JSON.parse(raw) as LocalProfile
  } catch {
    return null
  }
}

export function queueEvent(tipo: string, payload: Record<string, unknown>): void {
  if (typeof window === 'undefined') return
  const list = getQueuedEvents()
  list.push({ tipo, payload, at: new Date().toISOString() })
  localStorage.setItem(KEY_EVENTS, JSON.stringify(list))
}

export function getQueuedEvents(): LocalEvent[] {
  if (typeof window === 'undefined') return []
  const raw = localStorage.getItem(KEY_EVENTS)
  if (!raw) return []
  try {
    return JSON.parse(raw) as LocalEvent[]
  } catch {
    return []
  }
}
