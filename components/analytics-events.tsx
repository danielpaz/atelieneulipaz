'use client'

import { useEffect } from 'react'
import { track } from '@/lib/analytics'

/**
 * Registra no GA4 os cliques de contato em qualquer parte do site:
 * WhatsApp, e-mail, telefone e Instagram. A seção ou página de origem vai em `origem`.
 */
export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a') as HTMLAnchorElement | null
      if (!a) return
      const href = a.getAttribute('href') ?? ''
      const origem =
        a.dataset.origem ||
        a.closest('section[id]')?.id ||
        (a.closest('header') ? 'menu' : a.closest('footer') ? 'rodape' : 'pagina')
      const texto = (a.textContent ?? '').trim().slice(0, 60)
      if (href.includes('wa.me/')) track('contato_whatsapp', { origem, texto, pagina: window.location.pathname })
      else if (href.startsWith('mailto:')) track('contato_email', { origem, pagina: window.location.pathname })
      else if (href.startsWith('tel:')) track('contato_telefone', { origem, pagina: window.location.pathname })
      else if (href.includes('instagram.com')) track('contato_instagram', { origem, pagina: window.location.pathname })
      else if (href === '/#contato') track('ir_para_orcamento', { origem, texto, pagina: window.location.pathname })
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])
  return null
}
