'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabaseBrowser, isSupabaseConfigured } from '@/lib/supabase/client'
import { saveLead } from '@/lib/leads'
import { saveLocalProfile, queueEvent } from '@/lib/local-store'
import { WelcomeStep } from './WelcomeStep'
import { ConsentStep, type Consents } from './ConsentStep'
import { LeadCaptureStep } from './LeadCaptureStep'
import { InstallStep } from './InstallStep'
import { NotifPermStep } from './NotifPermStep'

type Step = 'welcome' | 'consent' | 'lead' | 'install' | 'notif'

export function OnboardingFlow() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('welcome')
  const [consents, setConsents] = useState<Consents>({ lgpd: false, contato: false, personalizacao: false })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleLead(data: { nome: string; whatsapp: string }) {
    setSaving(true); setError(null)

    // Por enquanto: guarda tudo no navegador (sem depender do Supabase).
    saveLocalProfile({
      nome: data.nome,
      whatsapp: data.whatsapp,
      consentLgpd: consents.lgpd,
      consentContato: consents.contato,
      consentPersonalizacao: consents.personalizacao,
    })
    queueEvent('lead.novo', { nome: data.nome, whatsapp: data.whatsapp, consent_contato: consents.contato })

    // Quando o Supabase real estiver conectado, grava lá também (best-effort, não bloqueia).
    if (isSupabaseConfigured()) {
      try {
        const { data: auth } = await supabaseBrowser.auth.signInAnonymously()
        if (auth?.user) {
          await saveLead(supabaseBrowser, {
            userId: auth.user.id,
            nome: data.nome,
            whatsapp: data.whatsapp,
            consentLgpd: consents.lgpd,
            consentContato: consents.contato,
            consentPersonalizacao: consents.personalizacao,
          })
        }
      } catch {
        // mantém apenas o registro local por enquanto
      }
    }

    setSaving(false)
    setStep('install')
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center p-6">
      {step === 'welcome' && <WelcomeStep onNext={() => setStep('consent')} />}
      {step === 'consent' && <ConsentStep onNext={(c) => { setConsents(c); setStep('lead') }} />}
      {step === 'lead' && <LeadCaptureStep onNext={handleLead} />}
      {step === 'install' && <InstallStep onNext={() => setStep('notif')} />}
      {step === 'notif' && <NotifPermStep onNext={() => router.push('/')} />}
      {saving && <p className="mt-4 text-center text-sm text-muted">Salvando…</p>}
      {error && <p role="alert" className="mt-4 text-center text-sm text-peach">{error}</p>}
    </div>
  )
}
