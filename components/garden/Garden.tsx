'use client'

export function Garden({ stage }: { stage: number }) {
  return (
    <div className="flex items-center justify-center rounded-calm bg-surface p-6">
      <svg viewBox="0 0 120 120" width="160" height="160" role="img" aria-label="Seu jardim do cuidado">
        {/* vaso */}
        <path d="M35 92 L40 112 L80 112 L85 92 Z" fill="var(--peach)" />
        <rect x="33" y="86" width="54" height="8" rx="3" fill="var(--lavender)" />
        {/* terra */}
        <ellipse cx="60" cy="90" rx="22" ry="4" fill="#6b5e57" opacity="0.5" />

        {stage >= 1 && (
          <line x1="60" y1="90" x2="60" y2={stage >= 2 ? 56 : 70} stroke="var(--sage)" strokeWidth="3" strokeLinecap="round" />
        )}
        {stage >= 1 && (
          <>
            <ellipse cx="52" cy="74" rx="8" ry="4" fill="var(--sage)" transform="rotate(-25 52 74)" />
            <ellipse cx="68" cy="70" rx="8" ry="4" fill="var(--sage)" transform="rotate(25 68 70)" />
          </>
        )}
        {stage >= 2 && (
          <>
            <ellipse cx="48" cy="60" rx="9" ry="4.5" fill="var(--sage)" transform="rotate(-25 48 60)" />
            <ellipse cx="72" cy="56" rx="9" ry="4.5" fill="var(--sage)" transform="rotate(25 72 56)" />
          </>
        )}
        {stage === 3 && <circle cx="60" cy="50" r="7" fill="var(--lavender)" />}
        {stage >= 4 && (
          <g>
            {[0, 72, 144, 216, 288].map(a => (
              <ellipse key={a} cx="60" cy="40" rx="6" ry="11" fill="var(--lavender)" transform={`rotate(${a} 60 50)`} />
            ))}
            <circle cx="60" cy="50" r="6" fill="var(--peach)" />
          </g>
        )}
      </svg>
    </div>
  )
}
