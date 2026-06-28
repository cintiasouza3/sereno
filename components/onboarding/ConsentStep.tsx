'use client'
import { useState } from 'react'

export type Consents = { lgpd: boolean; contato: boolean; personalizacao: boolean }

export function ConsentStep({ onNext }: { onNext: (c: Consents) => void }) {
  const [c, setC] = useState<Consents>({ lgpd: false, contato: false, personalizacao: false })
  const set = (k: keyof Consents) => (e: React.ChangeEvent<HTMLInputElement>) => setC({ ...c, [k]: e.target.checked })
  return (
    <section aria-labelledby="consent-h" className="flex flex-col gap-4">
      <h2 id="consent-h" className="text-2xl font-semibold">Antes de começar</h2>
      <p className="text-sm text-muted">Este app é uma ferramenta de bem-estar. <strong>Não substitui</strong> acompanhamento psicológico ou psiquiátrico.</p>
      <label className="flex gap-3 text-sm"><input type="checkbox" checked={c.lgpd} onChange={set('lgpd')} /> Concordo com a política de privacidade e o uso dos meus dados para usar o app. (obrigatório)</label>
      <label className="flex gap-3 text-sm"><input type="checkbox" checked={c.contato} onChange={set('contato')} /> Aceito receber mensagens de apoio no meu WhatsApp.</label>
      <label className="flex gap-3 text-sm"><input type="checkbox" checked={c.personalizacao} onChange={set('personalizacao')} /> Permito usar sinais gerais (sem meus textos) para personalizar o conteúdo.</label>
      <button disabled={!c.lgpd} onClick={() => onNext(c)} className="rounded-calm bg-sage px-6 py-3 text-white disabled:opacity-40">
        Continuar
      </button>
    </section>
  )
}
