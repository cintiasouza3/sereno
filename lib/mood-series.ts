import { emotionScore, type Checkin } from '@/lib/checkins'

export type MoodPoint = { t: number; score: number; id: string }

export function moodSeries(checkins: Checkin[]): MoodPoint[] {
  return checkins
    .map(c => ({ t: new Date(c.createdAt).getTime(), score: emotionScore(c.emotion), id: c.id }))
    .sort((a, b) => a.t - b.t)
}

export function predominantTrigger(checkins: Checkin[]): string | null {
  const counts = new Map<string, number>()
  for (const c of checkins) {
    for (const t of c.triggers) counts.set(t, (counts.get(t) ?? 0) + 1)
  }
  let best: string | null = null
  let bestN = 0
  for (const [t, n] of counts) {
    if (n > bestN) { best = t; bestN = n }
  }
  return best
}
