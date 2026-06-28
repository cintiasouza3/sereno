import { describe, it, expect } from 'vitest'
import { saveLead } from '@/lib/leads'

function fakeClient() {
  const calls: any[] = []
  return {
    calls,
    from(table: string) {
      return {
        upsert: (row: any) => { calls.push({ table, op: 'upsert', row }); return Promise.resolve({ error: null }) },
        insert: (row: any) => { calls.push({ table, op: 'insert', row }); return Promise.resolve({ error: null }) },
      }
    },
  }
}

describe('saveLead', () => {
  it('faz upsert do perfil e insere evento lead.novo', async () => {
    const client = fakeClient()
    const res = await saveLead(client as any, {
      userId: 'u1', nome: 'Ana', whatsapp: '+5511987654321',
      consentLgpd: true, consentContato: true, consentPersonalizacao: false,
    })
    expect(res.ok).toBe(true)
    const profile = client.calls.find(c => c.table === 'sereno_profiles')
    expect(profile.row.nome).toBe('Ana')
    expect(profile.row.consent_lgpd).toBe(true)
    const event = client.calls.find(c => c.table === 'sereno_events')
    expect(event.row.tipo).toBe('lead.novo')
  })

  it('falha se consentimento LGPD não foi dado', async () => {
    const client = fakeClient()
    const res = await saveLead(client as any, {
      userId: 'u1', nome: 'Ana', whatsapp: '+5511987654321',
      consentLgpd: false, consentContato: false, consentPersonalizacao: false,
    })
    expect(res.ok).toBe(false)
  })
})
