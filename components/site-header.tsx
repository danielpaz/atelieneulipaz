'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const links = [
  { href: '/#sobre', label: 'Sobre' },
  { href: '/#artista', label: 'A Artista' },
  { href: '/#servicos', label: 'Serviços' },
  { href: '/#galeria', label: 'Trabalhos' },
  { href: '/#como-funciona', label: 'Como Funciona' },
  { href: '/#duvidas', label: 'Dúvidas' },
  { href: '/#contato', label: 'Contato' },
]

/** Cabeçalho fixo: transparente sobre a hero, sólido ao rolar. `solido` força o fundo (páginas internas). */
export default function SiteHeader({ solido = false }: { solido?: boolean }) {
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState(false)

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const fundo = solido || rolou || aberto

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        fundo ? 'bg-[#1E2D40]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="font-display text-xl md:text-2xl text-white tracking-tight whitespace-nowrap" onClick={() => setAberto(false)}>
          Ateliê <span className="text-[#C4973A]">Neuli Paz</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Navegação principal">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-white/80 hover:text-[#C4973A] text-sm font-sans tracking-wide transition-colors">
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contato"
            className="ml-2 px-4 py-2 bg-[#C4973A] hover:bg-[#B08832] text-white text-xs font-sans tracking-wider uppercase rounded transition-colors"
          >
            Orçamento
          </Link>
        </nav>

        <button
          className="lg:hidden text-white p-2 -mr-2"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          onClick={() => setAberto((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {aberto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {aberto && (
        <nav className="lg:hidden border-t border-white/10 px-6 pb-6 pt-2 flex flex-col" aria-label="Navegação principal">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setAberto(false)}
              className="py-3 text-white/85 hover:text-[#C4973A] font-sans border-b border-white/5"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contato"
            onClick={() => setAberto(false)}
            className="mt-4 text-center px-4 py-3 bg-[#C4973A] text-white text-sm font-sans tracking-wider uppercase rounded"
          >
            Solicitar Orçamento
          </Link>
        </nav>
      )}
    </header>
  )
}
