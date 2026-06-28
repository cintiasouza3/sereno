import { describe, it, expect, beforeEach } from 'vitest'
import { getNotifPrefs, saveNotifPrefs } from '@/lib/notif-prefs'

beforeEach(() => localStorage.clear())

describe('notif-prefs', () => {
  it('retorna padrão quando não há nada salvo', () => {
    const p = getNotifPrefs()
    expect(p.enabled).toBe(false)
    expect(p.times).toEqual(['08:00', '13:00', '21:00'])
  })
  it('salva e lê preferências', () => {
    saveNotifPrefs({ enabled: true, times: ['07:30', '22:00'] })
    const p = getNotifPrefs()
    expect(p.enabled).toBe(true)
    expect(p.times).toEqual(['07:30', '22:00'])
  })
})
