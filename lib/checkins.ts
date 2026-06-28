import { queueEvent } from '@/lib/local-store'

export type Emotion = 'muito_mal' | 'mal' | 'neutro' | 'bem' | 'muito_bem'

export type EmotionOption = { value: Emotion; label: string; emoji: string; score: number; color: string }

// Escala calma do vermelho-suave (não alarme) ao verde-água.
export const EMOTIONS: EmotionOption[] = [
  { value: 'muito_mal', label: 'Muito mal', emoji: '😣', score: 1, color: '#E6B6A4' },
  { value: 'mal',       label: 'Mal',       emoji: '😕', score: 2, color: '#F2C9B8' },
  { value: 'neutro',    label: 'Neutro',    emoji: '😐', score: 3, color: '#AED4E6' },
  { value: 'bem',       label: 'Bem',       emoji: '🙂', score: 4, color: '#B8A9D9' },
  { value: 'muito_bem', label: 'Muito bem', emoji: '😄', score: 5, color: '#7FB5A6' },
]

export const TRIGGERS = [
  'Trabalho', 'Dinheiro', 'Família', 'Relacionamento', 'Saúde',
  'Sono', 'Solidão', 'Futuro', 'Autocobrança', 'Sem motivo claro',
] as const

export type Checkin = {
  id: string
  emotion: Emotion
  intensity: number
  triggers: string[]
  note?: string
  createdAt: string
}

type CheckinInput = { emotion: Emotion; intensity: number; triggers: string[]; note?: string }

const KEY_CHECKINS = 'sereno.checkins'

export function emotionScore(e: Emotion): number {
  return EMOTIONS.find(o => o.value === e)?.score ?? 3
}

function makeId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `ck-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`
}

export function getLocalCheckins(): Checkin[] {
  if (typeof window === 'undefined') return []
  const raw = localStorage.getItem(KEY_CHECKINS)
  if (!raw) return []
  try {
    return JSON.parse(raw) as Checkin[]
  } catch {
    return []
  }
}

export function saveLocalCheckin(input: CheckinInput): Checkin {
  const list = getLocalCheckins()
  const isFirst = list.length === 0
  const checkin: Checkin = {
    id: makeId(),
    emotion: input.emotion,
    intensity: input.intensity,
    triggers: input.triggers,
    note: input.note,
    createdAt: new Date().toISOString(),
  }
  list.push(checkin)
  if (typeof window !== 'undefined') localStorage.setItem(KEY_CHECKINS, JSON.stringify(list))
  queueEvent(isFirst ? 'checkin.primeiro' : 'checkin.recorrente', {
    emotion: checkin.emotion,
    intensity: checkin.intensity,
    triggers: checkin.triggers,
  })
  return checkin
}
