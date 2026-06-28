import { describe, it, expect, beforeEach } from 'vitest'
import { saveLocalProfile, getLocalProfile, queueEvent, getQueuedEvents } from '@/lib/local-store'

beforeEach(() => localStorage.clear())

describe('local-store', () => {
  it('salva e lê o perfil, gerando um userId', () => {
    const p = saveLocalProfile({
      nome: 'Ana', whatsapp: '+5511987654321',
      consentLgpd: true, consentContato: true, consentPersonalizacao: false,
    })
    expect(p.userId).toBeTruthy()
    const read = getLocalProfile()
    expect(read?.nome).toBe('Ana')
    expect(read?.userId).toBe(p.userId)
  })

  it('mantém o mesmo userId ao salvar de novo', () => {
    const a = saveLocalProfile({ nome: 'Ana', whatsapp: '+55', consentLgpd: true, consentContato: false, consentPersonalizacao: false })
    const b = saveLocalProfile({ nome: 'Ana M', whatsapp: '+55', consentLgpd: true, consentContato: false, consentPersonalizacao: false })
    expect(b.userId).toBe(a.userId)
  })

  it('retorna null quando não há perfil', () => {
    expect(getLocalProfile()).toBeNull()
  })

  it('enfileira eventos para sync futuro', () => {
    queueEvent('lead.novo', { nome: 'Ana' })
    queueEvent('checkin.primeiro', {})
    const evs = getQueuedEvents()
    expect(evs).toHaveLength(2)
    expect(evs[0].tipo).toBe('lead.novo')
  })
})
