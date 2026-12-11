// Eventos do Google Analytics 4 (gtag). Sem efeito se o GA não carregou.
type Params = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function track(evento: string, params: Params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', evento, params)
}
