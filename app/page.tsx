'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getLocalProfile } from '@/lib/local-store'
import { getLocalCheckins } from '@/lib/checkins'
import { moodSeries, type MoodPoint } from '@/lib/mood-series'
import { computeGamification, type GamificationState } from '@/lib/gamification'
import { Greeting } from '@/components/ui/Greeting'
import { MoodChart } from '@/components/mood/MoodChart'
import { Garden } from '@/components/garden/Garden'
import { StreakBadge } from '@/components/gamification/StreakBadge'
import { Milestones } from '@/components/gamification/Milestones'

export default function Home() {
  const router = useRouter()
  const [nome, setNome] = useState<string | null>(null)
  const [points, setPoints] = useState<MoodPoint[]>([])
  const [gam, setGam] = useState<GamificationState>({ streak: 0, recorde: 0, stage: 0, milestones: [] })

  useEffect(() => {
    const profile = getLocalProfile()
    if (!profile) { router.replace('/onboarding'); return }
    setNome(profile.nome)
    const checkins = getLocalCheckins()
    setPoints(moodSeries(checkins))
    setGam(computeGamification(checkins, new Date().toISOString().slice(0, 10)))
  }, [router])

  if (!nome) return null

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-6 p-6">
      <Greeting nome={nome} />
      <Garden stage={gam.stage} />
      <StreakBadge streak={gam.streak} />
      <Link href="/checkin" className="rounded-calm bg-sage px-6 py-4 text-center text-white transition-colors ease-calm">
        Fazer meu check-in de agora
      </Link>
      <Milestones items={gam.milestones} />
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted">Sua evolução</h2>
        <MoodChart points={points} />
      </section>
      <Link href="/ajustes" className="text-center text-sm text-muted underline">
        Ajustar meus lembretes
      </Link>
    </main>
  )
}
