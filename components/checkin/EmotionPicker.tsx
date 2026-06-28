'use client'
import { EMOTIONS, type Emotion } from '@/lib/checkins'

export function EmotionPicker({ value, onChange }: { value: Emotion | null; onChange: (e: Emotion) => void }) {
  return (
    <div role="radiogroup" aria-label="Como você está agora?" className="flex justify-between gap-2">
      {EMOTIONS.map(e => {
        const selected = value === e.value
        return (
          <button
            key={e.value}
            role="radio"
            aria-checked={selected}
            aria-label={e.label}
            onClick={() => onChange(e.value)}
            className={`flex flex-1 flex-col items-center gap-1 rounded-calm py-3 transition-all ease-calm ${selected ? 'scale-105' : 'opacity-60 hover:opacity-100'}`}
            style={{ backgroundColor: selected ? e.color : 'transparent' }}
          >
            <span className="text-3xl">{e.emoji}</span>
            <span className="text-[11px] text-text">{e.label}</span>
          </button>
        )
      })}
    </div>
  )
}
