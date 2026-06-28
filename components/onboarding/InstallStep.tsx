'use client'
import { isIOS } from '@/lib/device'

export function InstallStep({ onNext }: { onNext: () => void }) {
  const ios = typeof navigator !== 'undefined' && isIOS(navigator.userAgent)
  return (
    <section aria-labelledby="install-h" className="flex flex-col gap-4 text-center">
      <h2 id="install-h" className="text-2xl font-semibold">Deixe o Sereno pertinho</h2>
      {ios ? (
        <p className="text-muted">No iPhone, toque em <strong>Compartilhar</strong> e depois em <strong>Adicionar à Tela de Início</strong>. Assim você recebe as reflexões na tela de bloqueio.</p>
      ) : (
        <p className="text-muted">Toque em <strong>Instalar</strong> quando o navegador oferecer, para abrir o Sereno como um app.</p>
      )}
      <button onClick={onNext} className="rounded-calm bg-sage px-6 py-3 text-white">Já fiz / Pular</button>
    </section>
  )
}
