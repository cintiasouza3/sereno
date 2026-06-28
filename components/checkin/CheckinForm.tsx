'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { saveLocalCheckin, type Emotion } from '@/lib/checkins'
import { EmotionPicker } from './EmotionPicker'
import { TriggerTags } from './TriggerTags'

export function CheckinForm() {
  const router = useRouter()
  const [emotion, setEmotion] = useState<Emotion | null>(null)
  const [intensity, setIntensity] = useState(3)
  const [triggers, setTriggers] = useState<string[]>([])
  const [note, setNote] = useState('')

  function toggleTrigger(t: string) {
    setTriggers(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t])
  }

  function salvar() {
    if (!emotion) return
    saveLocalCheckin({ emotion, intensity, triggers, note: note.trim() || undefined })
    router.push('/')
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col gap-6 p-6">
      <h1 className="text-2xl font-semibold text-text">Como você está agora?</h1>

      <EmotionPicker value={emotion} onChange={setEmotion} />

      <div className="flex flex-col gap-2">
        <label htmlFor="intensity" className="text-sm text-muted">Intensidade: {intensity}</label>
        <input id="intensity" type="range" min={1} max={5} value={intensity} onChange={e => setIntensity(Number(e.target.value))} className="accent-sage" />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm text-muted">O que influenciou?</span>
        <TriggerTags selected={triggers} onToggle={toggleTrigger} />
      </div>

      <textarea
        aria-label="Quer escrever sobre isso?"
        value={note}
        onChange={e => setNote(e.target.value)}
        placeholder="Quer escrever sobre isso? (opcional)"
        rows={3}
        className="rounded-calm border border-muted/30 bg-surface p-3 text-sm"
      />

      <button
        onClick={salvar}
        disabled={!emotion}
        className="rounded-calm bg-sage px-6 py-3 text-white disabled:opacity-40"
      >
        Salvar check-in
      </button>
    </div>
  )
}
