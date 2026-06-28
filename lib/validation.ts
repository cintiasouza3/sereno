export type Validated = { ok: true; value: string } | { ok: false; error: string }

export function validateNome(input: string): Validated {
  const v = input.trim()
  if (v.length < 2) return { ok: false, error: 'Digite seu nome' }
  return { ok: true, value: v }
}

// Normaliza WhatsApp brasileiro para E.164 (+55DDDNUMERO).
export function normalizeWhatsappBR(input: string): Validated {
  const digits = input.replace(/\D/g, '')
  let d = digits
  if (d.startsWith('55')) d = d.slice(2)
  // Espera DDD (2) + número (8 ou 9 dígitos)
  if (d.length < 10 || d.length > 11) return { ok: false, error: 'WhatsApp inválido' }
  return { ok: true, value: `+55${d}` }
}
