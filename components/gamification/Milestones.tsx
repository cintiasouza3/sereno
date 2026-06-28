'use client'
import type { Milestone } from '@/lib/gamification'

export function Milestones({ items }: { items: Milestone[] }) {
  if (items.length === 0) return null
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-sm font-medium text-muted">Suas conquistas</h2>
      <ul className="flex flex-wrap gap-2">
        {items.map(m => (
          <li key={m.id} className="rounded-calm bg-surface px-3 py-2 text-xs text-text">{m.label}</li>
        ))}
      </ul>
    </section>
  )
}
