import { pickReflection, categoryForHour } from '@/lib/reflections'

export function isPushConfigured(): boolean {
  return !!process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
}

export async function requestNotifPermission(): Promise<NotificationPermission> {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'denied'
  try {
    return await Notification.requestPermission()
  } catch {
    return 'denied'
  }
}

// Mostra uma reflexão agora (precisa de permissão concedida). Funciona sem servidor.
export async function showLocalReflection(): Promise<boolean> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return false
  if (Notification.permission !== 'granted') return false
  const reg = await navigator.serviceWorker.ready
  const r = pickReflection(categoryForHour(new Date().getHours()))
  await reg.showNotification('Sereno', {
    body: r.texto,
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
    tag: 'sereno-reflexao',
  })
  return true
}

function urlBase64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const padding = '='.repeat((4 - (base64.length % 4)) % 4)
  const b64 = (base64 + padding).replace(/-/g, '+').replace(/_/g, '/')
  const raw = atob(b64)
  const out = new Uint8Array(new ArrayBuffer(raw.length))
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i)
  return out
}

// Inscreve em push (servidor). Só quando há VAPID. Guarda a subscription localmente.
export async function subscribeToPush(): Promise<PushSubscription | null> {
  if (!isPushConfigured() || typeof window === 'undefined' || !('serviceWorker' in navigator)) return null
  if (Notification.permission !== 'granted') return null
  const reg = await navigator.serviceWorker.ready
  const sub = await reg.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!),
  })
  localStorage.setItem('sereno.pushSub', JSON.stringify(sub))
  return sub
}
