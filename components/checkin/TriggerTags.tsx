'use client'
import { TRIGGERS } from '@/lib/checkins'

export function TriggerTags({ selected, onToggle }: { selected: string[]; onToggle: (t: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="O que influenciou?">
      {TRIGGERS.map(t => {
        const on = selected.includes(t)
        return (
          <button
            key={t}
            aria-pressed={on}
            onClick={() => onToggle(t)}
            className={`rounded-calm px-3 py-2 text-sm transition-colors ease-calm ${on ? 'bg-sage text-white' : 'bg-surface text-text border border-muted/30'}`}
          >
            {t}
          </button>
        )
      })}
    </div>
  )
}
