import { describe, it, expect } from 'vitest'
import { isIOS, isStandalone } from '@/lib/device'

describe('isIOS', () => {
  it('detecta iPhone pelo userAgent', () => {
    expect(isIOS('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)')).toBe(true)
  })
  it('é falso no Android', () => {
    expect(isIOS('Mozilla/5.0 (Linux; Android 14)')).toBe(false)
  })
})

describe('isStandalone', () => {
  it('true quando displayMode standalone', () => {
    expect(isStandalone({ standaloneMatch: true, navigatorStandalone: false })).toBe(true)
  })
  it('true quando navigator.standalone (iOS instalado)', () => {
    expect(isStandalone({ standaloneMatch: false, navigatorStandalone: true })).toBe(true)
  })
  it('false quando rodando no navegador', () => {
    expect(isStandalone({ standaloneMatch: false, navigatorStandalone: false })).toBe(false)
  })
})
