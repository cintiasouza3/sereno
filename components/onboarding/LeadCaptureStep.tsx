'use client'
import { useState } from 'react'
import { validateNome, normalizeWhatsappBR } from '@/lib/validation'

export function LeadCaptureStep({ onNext }: { onNext: (data: { nome: string; whatsapp: string }) => void }) {
  const [nome, setNome] = useState('')
  const [zap, setZap] = useState('')
  const [err, setErr] = useState<string | null>(null)

  function submit() {
    const n = validateNome(nome)
    if (!n.ok) return setErr('Digite seu nome')
    const w = normalizeWhatsappBR(zap)
    if (!w.ok) return setErr('WhatsApp inválido')
    setErr(null)
    onNext({ nome: n.value, whatsapp: w.value })
  }

  return (
    <section aria-labelledby="lead-h" className="flex flex-col gap-4">
      <h2 id="lead-h" className="text-2xl font-semibold">Como podemos te chamar?</h2>
      <input aria-label="Seu nome" value={nome} onChange={e => setNome(e.target.value)} placeholder="Seu nome" className="rounded-calm border border-muted/30 bg-surface px-4 py-3" />
      <input aria-label="Seu WhatsApp" value={zap} onChange={e => setZap(e.target.value)} placeholder="WhatsApp com DDD" inputMode="tel" className="rounded-calm border border-muted/30 bg-surface px-4 py-3" />
      {err && <p role="alert" className="text-sm text-peach">{err}</p>}
      <button onClick={submit} className="rounded-calm bg-sage px-6 py-3 text-white">Continuar</button>
    </section>
  )
}
