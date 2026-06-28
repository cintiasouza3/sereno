export type NotifPrefs = { enabled: boolean; times: string[] }

const KEY = 'sereno.notifPrefs'
const DEFAULT: NotifPrefs = { enabled: false, times: ['08:00', '13:00', '21:00'] }

export function getNotifPrefs(): NotifPrefs {
  if (typeof window === 'undefined') return DEFAULT
  const raw = localStorage.getItem(KEY)
  if (!raw) return DEFAULT
  try {
    const p = JSON.parse(raw) as Partial<NotifPrefs>
    return { enabled: !!p.enabled, times: Array.isArray(p.times) ? p.times : DEFAULT.times }
  } catch {
    return DEFAULT
  }
}

export function saveNotifPrefs(prefs: NotifPrefs): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY, JSON.stringify(prefs))
}
