'use client'
export function NotifPermStep({ onNext }: { onNext: () => void }) {
  async function pedir() {
    try {
      if ('Notification' in window) await Notification.requestPermission()
    } catch { /* silencioso: usuário pode negar */ }
    onNext()
  }
  return (
    <section aria-labelledby="notif-h" className="flex flex-col gap-4 text-center">
      <h2 id="notif-h" className="text-2xl font-semibold">Um lembrete gentil por dia</h2>
      <p className="text-muted">Reflexões curtas para te acompanhar. Sem spam, sem cobrança.</p>
      <button onClick={pedir} className="rounded-calm bg-sage px-6 py-3 text-white">Ativar lembretes</button>
      <button onClick={onNext} className="text-sm text-muted">Agora não</button>
    </section>
  )
}
