import { describe, it, expect } from 'vitest'
import { validateNome, normalizeWhatsappBR } from '@/lib/validation'

describe('validateNome', () => {
  it('aceita nome com pelo menos 2 caracteres', () => {
    expect(validateNome('Ana')).toEqual({ ok: true, value: 'Ana' })
  })
  it('faz trim e rejeita vazio', () => {
    expect(validateNome('   ').ok).toBe(false)
  })
  it('rejeita 1 caractere', () => {
    expect(validateNome('A').ok).toBe(false)
  })
})

describe('normalizeWhatsappBR', () => {
  it('normaliza número com DDD e 9 para E.164 +55', () => {
    expect(normalizeWhatsappBR('(11) 98765-4321')).toEqual({ ok: true, value: '+5511987654321' })
  })
  it('aceita já em E.164', () => {
    expect(normalizeWhatsappBR('+5511987654321')).toEqual({ ok: true, value: '+5511987654321' })
  })
  it('rejeita número curto demais', () => {
    expect(normalizeWhatsappBR('1234').ok).toBe(false)
  })
})
