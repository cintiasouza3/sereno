import type { Checkin } from '@/lib/checkins'

export type Milestone = { id: string; label: string }
export type GamificationState = { streak: number; recorde: number; stage: number; milestones: Milestone[] }

// 'YYYY-MM-DD' a partir do createdAt (UTC simplificado para consistência de teste).
function dayOf(iso: string): string {
  return iso.slice(0, 10)
}

function prevDay(day: string): string {
  const d = new Date(`${day}T00:00:00.000Z`)
  d.setUTCDate(d.getUTCDate() - 1)
  return d.toISOString().slice(0, 10)
}

// Streak gentil: conta dias consecutivos terminando hoje OU ontem (sem punir quem ainda não fez hoje).
export function gentleStreak(checkins: Checkin[], today: string): number {
  if (checkins.length === 0) return 0
  const set = new Set(checkins.map(c => dayOf(c.createdAt)))
  let cursor = today
  if (!set.has(cursor)) cursor = prevDay(today) // graça: faltar só hoje não quebra
  if (!set.has(cursor)) return 0
  let streak = 0
  while (set.has(cursor)) {
    streak++
    cursor = prevDay(cursor)
  }
  return streak
}

export function gardenStage(count: number): number {
  if (count <= 0) return 0
  if (count <= 2) return 1
  if (count <= 5) return 2
  if (count <= 9) return 3
  return 4
}

export function computeMilestones(checkins: Checkin[], streak: number): Milestone[] {
  const count = checkins.length
  const temGatilho = checkins.some(c => c.triggers.length > 0)
  const out: Milestone[] = []
  if (count >= 1) out.push({ id: 'primeiro_checkin', label: 'Primeiro check-in 🌱' })
  if (temGatilho) out.push({ id: 'primeiro_gatilho', label: 'Reconheceu um gatilho 🔍' })
  if (streak >= 3) out.push({ id: 'tres_dias', label: '3 dias de cuidado 🌿' })
  if (streak >= 7) out.push({ id: 'uma_semana', label: 'Uma semana de presença 🌳' })
  if (count >= 10) out.push({ id: 'dez_checkins', label: '10 momentos de autoconhecimento ✨' })
  return out
}

export function computeGamification(checkins: Checkin[], today: string): GamificationState {
  const streak = gentleStreak(checkins, today)
  return {
    streak,
    recorde: streak, // sem histórico separado por enquanto; recorde = streak atual
    stage: gardenStage(checkins.length),
    milestones: computeMilestones(checkins, streak),
  }
}
