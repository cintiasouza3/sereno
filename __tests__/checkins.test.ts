import { describe, it, expect, beforeEach } from 'vitest'
import { saveLocalCheckin, getLocalCheckins, EMOTIONS, TRIGGERS, emotionScore } from '@/lib/checkins'
import { getQueuedEvents } from '@/lib/local-store'

beforeEach(() => localStorage.clear())

describe('catálogos', () => {
  it('tem 5 emoções com score 1..5', () => {
    expect(EMOTIONS).toHaveLength(5)
    expect(EMOTIONS.map(e => e.score).sort()).toEqual([1, 2, 3, 4, 5])
  })
  it('tem o catálogo de gatilhos do spec', () => {
    expect(TRIGGERS).toContain('Trabalho')
    expect(TRIGGERS).toContain('Sem motivo claro')
  })
  it('emotionScore mapeia o valor da emoção para 1..5', () => {
    expect(emotionScore('muito_mal')).toBe(1)
    expect(emotionScore('muito_bem')).toBe(5)
  })
})

describe('saveLocalCheckin', () => {
  it('salva e lê check-ins, gerando id e createdAt', () => {
    const c = saveLocalCheckin({ emotion: 'bem', intensity: 3, triggers: ['Trabalho'], note: 'ok' })
    expect(c.id).toBeTruthy()
    expect(c.createdAt).toBeTruthy()
    const list = getLocalCheckins()
    expect(list).toHaveLength(1)
    expect(list[0].emotion).toBe('bem')
  })

  it('o primeiro check-in enfileira o evento checkin.primeiro; o segundo, checkin.recorrente', () => {
    saveLocalCheckin({ emotion: 'mal', intensity: 4, triggers: [] })
    saveLocalCheckin({ emotion: 'bem', intensity: 2, triggers: [] })
    const tipos = getQueuedEvents().map(e => e.tipo)
    expect(tipos).toContain('checkin.primeiro')
    expect(tipos).toContain('checkin.recorrente')
  })
})
