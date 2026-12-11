'use client'

import { useState } from 'react'
import { perguntas } from '@/lib/faq'
import { track } from '@/lib/analytics'

export default function FaqSection() {
  const [aberta, setAberta] = useState<number | null>(0)

  return (
    <section id="duvidas" className="py-24 md:py-28 bg-cream">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[#C4973A] tracking-[0.2em] uppercase text-xs font-sans mb-3">Dúvidas Frequentes</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-navy tracking-tight mb-4">Perguntas e Respostas</h2>
          <div className="w-16 h-0.5 bg-[#C4973A] mx-auto" />
        </div>

        <div className="divide-y divide-[#1E2D40]/10 bg-white rounded-xl shadow-[var(--shadow-sm)]">
          {perguntas.map((q, i) => {
            const aberto = aberta === i
            return (
              <div key={q.p}>
                <button
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
                  aria-expanded={aberto}
                  onClick={() => {
                    if (!aberto) track('abrir_duvida', { pergunta: q.p })
                    setAberta(aberto ? null : i)
                  }}
                >
                  <span className="font-display text-xl text-navy">{q.p}</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className={`shrink-0 text-[#C4973A] transition-transform duration-300 ${aberto ? 'rotate-180' : ''}`}
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </button>
                <div className={`grid transition-all duration-300 ${aberto ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <p className="overflow-hidden px-6 text-muted-foreground font-sans text-sm leading-relaxed">
                    <span className="block pb-5">{q.r}</span>
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
