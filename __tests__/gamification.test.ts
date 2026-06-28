import { describe, it, expect } from 'vitest'
import { gentleStreak, gardenStage, computeMilestones, computeGamification } from '@/lib/gamification'
import type { Checkin } from '@/lib/checkins'

function ck(date: string, triggers: string[] = []): Checkin {
  return { id: date, emotion: 'bem', intensity: 3, triggers, createdAt: `${date}T10:00:00.000Z` }
}

describe('gentleStreak', () => {
  it('conta dias consecutivos terminando hoje', () => {
    const days = [ck('2026-06-26'), ck('2026-06-27'), ck('2026-06-28')]
    expect(gentleStreak(days, '2026-06-28')).toBe(3)
  })
  it('é gentil: não some se faltou só hoje (ontem ainda conta)', () => {
    const days = [ck('2026-06-26'), ck('2026-06-27')]
    expect(gentleStreak(days, '2026-06-28')).toBe(2)
  })
  it('zera quando faltam dois dias seguidos', () => {
    const days = [ck('2026-06-25')]
    expect(gentleStreak(days, '2026-06-28')).toBe(0)
  })
  it('é zero sem check-ins', () => {
    expect(gentleStreak([], '2026-06-28')).toBe(0)
  })
})

describe('gardenStage', () => {
  it('cresce com a quantidade de check-ins', () => {
    expect(gardenStage(0)).toBe(0)
    expect(gardenStage(1)).toBe(1)
    expect(gardenStage(4)).toBe(2)
    expect(gardenStage(7)).toBe(3)
    expect(gardenStage(12)).toBe(4)
  })
})

describe('computeMilestones', () => {
  it('desbloqueia o primeiro check-in e o primeiro gatilho', () => {
    const ms = computeMilestones([ck('2026-06-28', ['Trabalho'])], 1)
    const ids = ms.map(m => m.id)
    expect(ids).toContain('primeiro_checkin')
    expect(ids).toContain('primeiro_gatilho')
  })
})

describe('computeGamification', () => {
  it('agrega streak, estágio e marcos', () => {
    const g = computeGamification([ck('2026-06-27'), ck('2026-06-28', ['Sono'])], '2026-06-28')
    expect(g.streak).toBe(2)
    expect(g.stage).toBe(1)
    expect(g.milestones.length).toBeGreaterThan(0)
  })
})
