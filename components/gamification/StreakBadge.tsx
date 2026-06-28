'use client'

export function StreakBadge({ streak }: { streak: number }) {
  const msg = streak === 0
    ? 'Que tal começar hoje? Um check-in já conta.'
    : `${streak} ${streak === 1 ? 'dia' : 'dias'} de cuidado com você 🌿`
  return (
    <div className="rounded-calm bg-sage/15 px-4 py-3 text-center text-sm text-text">
      {msg}
    </div>
  )
}
