'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const passos = [
  {
    titulo: 'Envie fotos da peça',
    texto:
      'Pelo WhatsApp, mande fotos da imagem de frente, de costas e dos pontos danificados. Se ela estiver quebrada, fotografe também os pedaços.',
  },
  {
    titulo: 'Avaliação e orçamento',
    texto:
      'Neuli avalia o estado da peça e indica o tratamento adequado — reconstituição, pintura ou conservação da madeira —, com valor e prazo.',
  },
  {
    titulo: 'Restauro no ateliê',
    texto:
      'Com o orçamento aprovado, a peça é limpa, as partes quebradas são coladas e reconstituídas, e ela recebe a pintura ou o tratamento de conservação combinados.',
  },
  {
    titulo: 'Entrega',
    texto:
      'A imagem volta pronta, com orientações de cuidado. O ateliê fica em Divinópolis (MG) e recebe peças de todo o Brasil; entrega ou envio são combinados no orçamento.',
  },
]

export default function ComoFuncionaSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section id="como-funciona" className="py-24 md:py-28 bg-warm-white">
      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="text-[#C4973A] tracking-[0.2em] uppercase text-xs font-sans mb-3">Como Funciona</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-navy tracking-tight mb-4">
            Da Primeira Foto à Entrega
          </h2>
          <div className="w-16 h-0.5 bg-[#C4973A] mx-auto" />
        </motion.div>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {passos.map((p, i) => (
            <motion.li
              key={p.titulo}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.12 * i }}
              className="relative text-center lg:text-left"
            >
              <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
                <span className="w-12 h-12 shrink-0 rounded-full border-2 border-[#C4973A] text-[#C4973A] font-display text-2xl flex items-center justify-center bg-white">
                  {i + 1}
                </span>
                {i < passos.length - 1 && <span className="hidden lg:block h-px flex-1 bg-[#C4973A]/30" />}
              </div>
              <h3 className="font-display text-2xl font-semibold text-navy mb-2">{p.titulo}</h3>
              <p className="text-muted-foreground font-sans text-sm leading-relaxed">{p.texto}</p>
            </motion.li>
          ))}
        </ol>

        <div className="text-center mt-12">
          <a
            href="https://wa.me/5537999891331?text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20restaurar%20uma%20imagem."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#C4973A] text-white font-sans text-sm tracking-wider uppercase rounded hover:bg-[#B08832] transition-colors shadow-lg"
          >
            Enviar fotos pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
