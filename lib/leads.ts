type LeadInput = {
  userId: string
  nome: string
  whatsapp: string
  consentLgpd: boolean
  consentContato: boolean
  consentPersonalizacao: boolean
}
type Result = { ok: true } | { ok: false; error: string }

// client: instância do supabase-js (browser ou admin). Injetado para teste.
export async function saveLead(client: any, input: LeadInput): Promise<Result> {
  if (!input.consentLgpd) return { ok: false, error: 'Consentimento obrigatório' }

  const now = new Date().toISOString()
  const up = await client.from('sereno_profiles').upsert({
    id: input.userId,
    nome: input.nome,
    whatsapp: input.whatsapp,
    consent_lgpd: input.consentLgpd,
    consent_contato: input.consentContato,
    consent_personalizacao: input.consentPersonalizacao,
    consent_at: now,
  })
  if (up.error) return { ok: false, error: up.error.message }

  const ev = await client.from('sereno_events').insert({
    user_id: input.userId,
    tipo: 'lead.novo',
    payload: { nome: input.nome, whatsapp: input.whatsapp, consent_contato: input.consentContato },
  })
  if (ev.error) return { ok: false, error: ev.error.message }

  return { ok: true }
}
