import { describe, it, expect } from 'vitest'
import { REFLECTIONS, pickReflection, categoryForHour } from '@/lib/reflections'

describe('reflections', () => {
  it('tem reflexões em todas as categorias', () => {
    for (const cat of ['manha', 'tarde', 'noite', 'crise'] as const) {
      expect(REFLECTIONS.some(r => r.categoria === cat)).toBe(true)
    }
  })
  it('categoryForHour mapeia hora -> categoria', () => {
    expect(categoryForHour(8)).toBe('manha')
    expect(categoryForHour(14)).toBe('tarde')
    expect(categoryForHour(22)).toBe('noite')
  })
  it('pickReflection retorna uma reflexão da categoria pedida', () => {
    const r = pickReflection('crise')
    expect(r.categoria).toBe('crise')
    expect(r.texto.length).toBeGreaterThan(0)
  })
})
