import { describe, it, expect } from 'vitest'
import { moodSeries, predominantTrigger } from '@/lib/mood-series'
import type { Checkin } from '@/lib/checkins'

const sample: Checkin[] = [
  { id: '1', emotion: 'mal', intensity: 4, triggers: ['Trabalho'], createdAt: '2026-06-01T10:00:00.000Z' },
  { id: '2', emotion: 'bem', intensity: 3, triggers: ['Trabalho', 'Sono'], createdAt: '2026-06-02T10:00:00.000Z' },
  { id: '3', emotion: 'muito_bem', intensity: 5, triggers: ['Família'], createdAt: '2026-06-03T10:00:00.000Z' },
]

describe('moodSeries', () => {
  it('mapeia cada check-in para um ponto {t, score} em ordem cronológica', () => {
    const pts = moodSeries(sample)
    expect(pts).toHaveLength(3)
    expect(pts[0].score).toBe(2) // mal
    expect(pts[2].score).toBe(5) // muito_bem
    expect(pts[0].t).toBeLessThan(pts[1].t)
  })
  it('retorna vazio sem check-ins', () => {
    expect(moodSeries([])).toEqual([])
  })
})

describe('predominantTrigger', () => {
  it('retorna o gatilho mais frequente', () => {
    expect(predominantTrigger(sample)).toBe('Trabalho')
  })
  it('retorna null sem gatilhos', () => {
    expect(predominantTrigger([])).toBeNull()
  })
})
