export function isIOS(ua: string): boolean {
  return /iphone|ipad|ipod/i.test(ua)
}

// Recebe sinais já lidos do ambiente para ficar testável puro.
export function isStandalone(signals: { standaloneMatch: boolean; navigatorStandalone: boolean }): boolean {
  return signals.standaloneMatch || signals.navigatorStandalone
}

// Helpers de browser (não testados em unit; usados nos componentes).
export function readStandaloneFromBrowser(): boolean {
  if (typeof window === 'undefined') return false
  const standaloneMatch = window.matchMedia?.('(display-mode: standalone)').matches ?? false
  const navigatorStandalone = (window.navigator as { standalone?: boolean }).standalone === true
  return isStandalone({ standaloneMatch, navigatorStandalone })
}
