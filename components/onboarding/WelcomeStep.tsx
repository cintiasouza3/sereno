export function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <section aria-labelledby="welcome-h" className="flex flex-col items-center gap-6 text-center">
      <h1 id="welcome-h" className="text-3xl font-semibold text-text">Respire. Você chegou.</h1>
      <p className="text-muted max-w-xs">O Sereno te ajuda a entender sua ansiedade, um dia de cada vez. Leva 1 minuto por dia.</p>
      <button onClick={onNext} className="rounded-calm bg-sage px-6 py-3 text-white transition-colors ease-calm">
        Começar
      </button>
    </section>
  )
}
