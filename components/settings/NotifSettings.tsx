'use client'
import { useEffect, useState } from 'react'
import { getNotifPrefs, saveNotifPrefs, type NotifPrefs } from '@/lib/notif-prefs'
import { requestNotifPermission, showLocalReflection, subscribeToPush, isPushConfigured } from '@/lib/push'

export function NotifSettings() {
  const [prefs, setPrefs] = useState<NotifPrefs>({ enabled: false, times: ['08:00', '13:00', '21:00'] })
  const [msg, setMsg] = useState<string | null>(null)

  useEffect(() => { setPrefs(getNotifPrefs()) }, [])

  async function ativar() {
    const perm = await requestNotifPermission()
    if (perm !== 'granted') { setMsg('Permissão de notificação negada.'); return }
    const next = { ...prefs, enabled: true }
    setPrefs(next); saveNotifPrefs(next)
    if (isPushConfigured()) await subscribeToPush()
    setMsg('Lembretes ativados.')
  }

  function desativar() {
    const next = { ...prefs, enabled: false }
    setPrefs(next); saveNotifPrefs(next); setMsg('Lembretes desativados.')
  }

  function setTime(i: number, value: string) {
    const times = prefs.times.map((t, idx) => idx === i ? value : t)
    const next = { ...prefs, times }
    setPrefs(next); saveNotifPrefs(next)
  }

  async function preview() {
    const perm = await requestNotifPermission()
    if (perm !== 'granted') { setMsg('Permita as notificações para ver o preview.'); return }
    const ok = await showLocalReflection()
    setMsg(ok ? 'Enviei uma reflexão de exemplo 🌿' : 'Não foi possível mostrar agora.')
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-6 p-6">
      <h1 className="text-2xl font-semibold text-text">Lembretes gentis</h1>
      <p className="text-sm text-muted">Reflexões curtas para te acompanhar ao longo do dia.</p>

      {prefs.enabled ? (
        <button onClick={desativar} className="rounded-calm border border-muted/30 px-6 py-3 text-text">Desativar lembretes</button>
      ) : (
        <button onClick={ativar} className="rounded-calm bg-sage px-6 py-3 text-white">Ativar lembretes</button>
      )}

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted">Horários</h2>
        {prefs.times.map((t, i) => (
          <input key={i} type="time" value={t} onChange={e => setTime(i, e.target.value)} className="rounded-calm border border-muted/30 bg-surface px-4 py-2" />
        ))}
      </section>

      <button onClick={preview} className="rounded-calm bg-lavender px-6 py-3 text-text">Ver uma reflexão agora</button>

      {!isPushConfigured() && (
        <p className="text-xs text-muted">O envio automático nos horários é ativado quando o servidor de notificações for conectado. O preview acima já funciona neste dispositivo.</p>
      )}
      {msg && <p role="status" className="text-sm text-sage">{msg}</p>}
    </main>
  )
}
