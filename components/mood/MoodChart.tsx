'use client'
import type { MoodPoint } from '@/lib/mood-series'

const W = 320
const H = 140
const PAD = 16

export function MoodChart({ points }: { points: MoodPoint[] }) {
  if (points.length < 2) {
    return (
      <div className="rounded-calm bg-surface p-6 text-center text-sm text-muted">
        Faça alguns check-ins e seu gráfico de humor vai aparecer aqui. 🌱
      </div>
    )
  }

  const xs = (i: number) => PAD + (i * (W - 2 * PAD)) / (points.length - 1)
  const ys = (score: number) => H - PAD - ((score - 1) * (H - 2 * PAD)) / 4

  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xs(i).toFixed(1)} ${ys(p.score).toFixed(1)}`).join(' ')

  return (
    <div className="rounded-calm bg-surface p-4">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Evolução do seu humor ao longo do tempo">
        <path d={d} fill="none" stroke="var(--sage)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => (
          <circle key={p.id} cx={xs(i)} cy={ys(p.score)} r={3.5} fill="var(--sage)" />
        ))}
      </svg>
    </div>
  )
}
