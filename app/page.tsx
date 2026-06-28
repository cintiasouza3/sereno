'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getLocalProfile } from '@/lib/local-store'

export default function Home() {
  const router = useRouter()
  useEffect(() => {
    if (!getLocalProfile()) router.replace('/onboarding')
  }, [router])
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center p-6 text-center">
      <p className="text-muted">Bem-vindo de volta ao Sereno.</p>
    </main>
  )
}
