'use client'

import { useState, useMemo, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import Link from 'next/link'
import { projetos, tiposFiltro, ehPresepio, slugDe, type Projeto, type Tipo } from '@/lib/projetos'
import CompareSlider from '@/components/compare-slider'
import { track } from '@/lib/analytics'

const decadas = ['Todas', '2020s', '2010s', '2000s'] as const
type Decada = (typeof decadas)[number]

const naDecada = (p: Projeto, d: Decada) =>
  d === 'Todas' ||
  (d === '2020s' && p.ano >= 2020) ||
  (d === '2010s' && p.ano >= 2010 && p.ano < 2020) ||
  (d === '2000s' && p.ano < 2010)

const dataDe = (p: Projeto) => (p.mes ? `${p.mes} de ${p.ano}` : `${p.ano}`)

type Item = { tipo: 'projeto'; projeto: Projeto } | { tipo: 'grupo'; itens: Projeto[] }

/** Uma "tela" do visualizador: antes, depois, ou o comparador deslizante */
type Tela = { projeto: Projeto; modo: 'antes' | 'depois' | 'comparar' }
const telasDe = (lista: Projeto[]): Tela[] =>
  lista.flatMap<Tela>((p) =>
    p.comparar
      ? [{ projeto: p, modo: 'comparar' as const }]
      : [
          { projeto: p, modo: 'antes' as const },
          { projeto: p, modo: 'depois' as const },
        ],
  )

const comparaveis = projetos.filter((p) => p.comparar)
const CAPA_PRESEPIO = 'Nossa Senhora — Presépio Holandês'

function Pill({ ativo, onClick, children }: { ativo: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 rounded-full text-sm font-sans transition-all duration-300 ${
        ativo
          ? 'bg-[#1E2D40] text-white shadow-md'
          : 'bg-white text-[#1E2D40] border border-[#1E2D40]/20 hover:border-[#C4973A] hover:text-[#C4973A]'
      }`}
    >
      {children}
    </button>
  )
}

export default function GaleriaSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  const [tipo, setTipo] = useState<'todos' | Tipo>('todos')
  const [decada, setDecada] = useState<Decada>('Todas')
  const [showAll, setShowAll] = useState(false)
  const [destaque, setDestaque] = useState(Math.max(0, comparaveis.findIndex((p) => p.destaque)))
  const [visor, setVisor] = useState<{ telas: Tela[]; i: number } | null>(null)

  const filtrados = useMemo(
    () =>
      projetos
        .filter((p) => (tipo === 'todos' || p.tipos?.includes(tipo)) && naDecada(p, decada))
        .sort((a, b) => Number(!!b.destaque) - Number(!!a.destaque)),
    [tipo, decada],
  )

  // Fora do filtro "Presépio", as peças do presépio viram um único cartão de coleção
  const itens: Item[] = useMemo(() => {
    if (tipo === 'presepio') return filtrados.map((p) => ({ tipo: 'projeto', projeto: p }))
    const out: Item[] = []
    const presepio = filtrados.filter(ehPresepio)
    let grupoPosto = false
    for (const p of filtrados) {
      if (ehPresepio(p)) {
        if (!grupoPosto && presepio.length > 1) {
          out.push({ tipo: 'grupo', itens: presepio })
          grupoPosto = true
        } else if (presepio.length === 1) out.push({ tipo: 'projeto', projeto: p })
        continue
      }
      out.push({ tipo: 'projeto', projeto: p })
    }
    return out
  }, [filtrados, tipo])

  const visiveis = showAll ? itens : itens.slice(0, 6)

  const abrir = (lista: Projeto[], projeto: Projeto, modo: 'antes' | 'depois') => {
    const telas = telasDe(lista)
    const i = telas.findIndex((t) => t.projeto === projeto && (t.modo === modo || t.modo === 'comparar'))
    setVisor({ telas, i: Math.max(0, i) })
    track('ver_trabalho', { peca: projeto.nome, ano: projeto.ano })
  }

  const passo = useCallback(
    (d: number) => setVisor((v) => (v ? { ...v, i: (v.i + d + v.telas.length) % v.telas.length } : v)),
    [],
  )

  useEffect(() => {
    if (!visor) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVisor(null)
      if (e.key === 'ArrowRight' && visor.telas[visor.i].modo !== 'comparar') passo(1)
      if (e.key === 'ArrowLeft' && visor.telas[visor.i].modo !== 'comparar') passo(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [visor, passo])

  const tela = visor ? visor.telas[visor.i] : null
  const pd = comparaveis[destaque]

  return (
    <section id="galeria" className="py-24 md:py-32 bg-warm-white">
      <div ref={ref} className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="text-[#C4973A] tracking-[0.2em] uppercase text-xs font-sans mb-3">Portfólio</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-navy tracking-tight mb-4">
            Nossos Trabalhos
          </h2>
          <div className="w-16 h-0.5 bg-[#C4973A] mx-auto mb-6" />
          <p className="text-muted-foreground font-sans max-w-2xl mx-auto leading-relaxed">
            Mais de 20 anos devolvendo beleza e fé às imagens sacras. Confira algumas de nossas restaurações.
          </p>
        </motion.div>

        {/* Comparador em destaque */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="grid md:grid-cols-[minmax(0,400px)_1fr] gap-8 md:gap-12 items-center bg-white rounded-2xl shadow-[var(--shadow-md)] p-5 md:p-8 mb-16"
        >
          <CompareSlider
            key={pd.comparar}
            antes={pd.compararAntes ?? pd.antes}
            depois={pd.comparar!}
            alt={pd.nome}
            className="w-full aspect-[3/4] rounded-xl"
          />
          <div>
            <p className="text-[#C4973A] tracking-[0.2em] uppercase text-xs font-sans mb-2">Antes e depois</p>
            <h3 className="font-display text-3xl md:text-4xl font-semibold text-navy mb-2">Veja a transformação</h3>
            <p className="text-muted-foreground font-sans text-sm mb-6">Arraste a barra sobre a imagem para comparar.</p>
            <p className="font-display text-2xl text-navy">{pd.nome}</p>
            <p className="text-[#C4973A] text-sm font-sans mb-2">{dataDe(pd)}</p>
            <p className="text-muted-foreground font-sans text-sm leading-relaxed mb-6 min-h-[4.5rem]">{pd.descricao}</p>
            <div className="grid grid-cols-6 sm:grid-cols-11 md:grid-cols-6 lg:grid-cols-11 gap-2">
              {comparaveis.map((p, i) => (
                <button
                  key={p.comparar}
                  onClick={() => setDestaque(i)}
                  className={`relative aspect-[3/4] rounded-md overflow-hidden ring-2 transition-all ${
                    i === destaque ? 'ring-[#C4973A]' : 'ring-transparent opacity-70 hover:opacity-100'
                  }`}
                  aria-label={`Comparar ${p.nome}`}
                >
                  <Image src={p.depois} alt="" fill className="object-cover" sizes="60px" />
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Filtros */}
        <div className="flex flex-col items-center gap-3 mb-12">
          <div className="flex flex-wrap justify-center gap-2">
            <Pill ativo={tipo === 'todos'} onClick={() => { setTipo('todos'); setShowAll(false); track('filtrar_galeria', { tipo: 'todos' }) }}>Todos</Pill>
            {tiposFiltro.map((t) => (
              <Pill key={t.id} ativo={tipo === t.id} onClick={() => { setTipo(t.id); setShowAll(false); track('filtrar_galeria', { tipo: t.id }) }}>
                {t.rotulo}
              </Pill>
            ))}
          </div>
          <div className="flex flex-wrap justify-center items-center gap-2 text-xs">
            <span className="text-muted-foreground font-sans mr-1">Período:</span>
            {decadas.map((d) => (
              <button
                key={d}
                onClick={() => { setDecada(d); setShowAll(false); track('filtrar_galeria', { periodo: d }) }}
                className={`px-3 py-1 rounded-full font-sans transition-colors ${
                  decada === d ? 'bg-[#C4973A]/15 text-[#8a6a24] font-semibold' : 'text-[#1E2D40]/70 hover:text-[#C4973A]'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {itens.length === 0 && (
          <p className="text-center text-muted-foreground font-sans">Nenhum trabalho com esses filtros.</p>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visiveis.map((item, index) => {
            const grupo = item.tipo === 'grupo'
            const p = grupo ? item.itens.find((x) => x.nome === CAPA_PRESEPIO) ?? item.itens[0] : item.projeto
            const lista = grupo ? item.itens : filtrados.filter((x) => tipo === 'presepio' || !ehPresepio(x))
            return (
              <motion.div
                key={grupo ? 'grupo-presepio' : `${p.nome}-${p.ano}-${p.antes}`}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.05 * (index % 6) }}
                className="bg-white rounded-xl shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-lg)] transition-all duration-300 overflow-hidden group flex flex-col"
              >
                <div className="relative grid grid-cols-2 gap-0.5 bg-gray-100">
                  {!grupo && p.comparar && (
                    <button
                      onClick={() => abrir(lista, p, 'antes')}
                      className="absolute z-10 top-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 bg-white/90 hover:bg-white text-[#1E2D40] text-[11px] font-sans font-semibold px-3 py-1 rounded-full shadow-md transition-colors whitespace-nowrap"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
                      Deslize para comparar
                    </button>
                  )}
                  {!grupo && p.destaque && (
                    <span className="absolute z-10 bottom-9 left-1/2 -translate-x-1/2 bg-[#C4973A] text-white text-[10px] font-sans font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-md whitespace-nowrap">
                      Destaque{p.fotos ? ` · ${p.fotos.length + 2} fotos` : ''}
                    </span>
                  )}
                  {grupo && (
                    <span className="absolute z-10 top-2 left-1/2 -translate-x-1/2 bg-[#1E2D40]/90 text-white text-[11px] font-sans font-semibold px-3 py-1 rounded-full shadow-md whitespace-nowrap">
                      Coleção · {item.itens.length} peças
                    </span>
                  )}
                  {(['antes', 'depois'] as const).map((modo) => (
                    <div
                      key={modo}
                      className="relative aspect-[3/4] cursor-pointer overflow-hidden"
                      onClick={() => abrir(lista, p, modo)}
                    >
                      <Image
                        src={modo === 'antes' ? p.antes : p.depois}
                        alt={`${p.nome} ${p.ano} — ${modo === 'antes' ? 'antes da restauração' : 'após restauração'}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                      />
                      <span
                        className={`absolute bottom-2 ${modo === 'antes' ? 'left-2 bg-red-600/80' : 'right-2 bg-emerald-600/80'} text-white text-[10px] font-sans font-bold px-2 py-0.5 rounded-full uppercase tracking-wider`}
                      >
                        {modo === 'antes' ? 'Antes' : 'Depois'}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  {grupo ? (
                    <>
                      <h3 className="font-display text-lg font-semibold text-[#1E2D40] leading-tight">Presépio Holandês</h3>
                      <p className="text-[#C4973A] text-sm font-sans mt-1">2005 · {item.itens.length} peças</p>
                      <p className="text-muted-foreground text-sm font-sans mt-2 leading-relaxed">
                        Presépio holandês com Nossa Senhora, os três reis magos, pastores, anjo e animais. Limpeza e
                        repintura de todas as figuras, com reconstituição do anjo, do camelo, de um carneiro e do rei Belchior.
                      </p>
                      <button
                        onClick={() => { setTipo('presepio'); setShowAll(true) }}
                        className="mt-auto pt-3 self-start text-sm font-sans font-semibold text-[#C4973A] hover:text-[#8a6a24]"
                      >
                        Ver as {item.itens.length} peças →
                      </button>
                    </>
                  ) : (
                    <>
                      <h3 className="font-display text-lg font-semibold text-[#1E2D40] leading-tight">{p.nome}</h3>
                      <p className="text-[#C4973A] text-sm font-sans mt-1">{dataDe(p)}</p>
                      <p className="text-muted-foreground text-sm font-sans mt-2 leading-relaxed">{p.descricao}</p>
                      <Link
                        href={`/trabalhos/${slugDe(p)}`}
                        className="mt-auto pt-3 self-start text-sm font-sans font-semibold text-[#C4973A] hover:text-[#8a6a24]"
                      >
                        Ver detalhes →
                      </Link>
                    </>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Ver mais / Ver menos */}
        {itens.length > 6 && (
          <div className="text-center mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-[#C4973A] text-[#C4973A] rounded-full font-sans text-sm font-semibold hover:bg-[#C4973A] hover:text-white transition-all duration-300"
            >
              {showAll ? 'Ver menos' : `Ver todos (${itens.length})`}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={`transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`}>
                <path d="M4 6l4 4 4-4" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Visualizador */}
      <AnimatePresence>
        {tela && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-8"
            onClick={() => setVisor(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-4xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {tela.modo === 'comparar' ? (
                <div className="relative w-full h-[68vh] flex justify-center">
                  <CompareSlider
                    key={tela.projeto.comparar}
                    antes={tela.projeto.compararAntes ?? tela.projeto.antes}
                    depois={tela.projeto.comparar!}
                    alt={tela.projeto.nome}
                    className="h-full aspect-[3/4] max-w-full rounded-lg"
                  />
                </div>
              ) : (
                <div className="relative w-full h-[68vh] rounded-lg overflow-hidden">
                  <Image
                    src={tela.modo === 'depois' ? tela.projeto.depois : tela.projeto.antes}
                    alt={`${tela.projeto.nome} — ${tela.modo === 'depois' ? 'após' : 'antes da'} restauração`}
                    fill
                    className="object-contain"
                    sizes="100vw"
                  />
                </div>
              )}
              <div className="text-center mt-4">
                <p className="text-white font-display text-xl">{tela.projeto.nome}</p>
                <div className="flex items-center justify-center gap-3 mt-2">
                  <span className="text-white/60 text-sm font-sans">{dataDe(tela.projeto)}</span>
                  {tela.modo === 'comparar' ? (
                    <span className="text-white/60 text-xs font-sans">Arraste para comparar</span>
                  ) : (
                    <span className={`text-xs font-sans font-bold px-3 py-0.5 rounded-full text-white ${tela.modo === 'depois' ? 'bg-emerald-600/80' : 'bg-red-600/80'}`}>
                      {tela.modo === 'depois' ? 'Depois' : 'Antes'}
                    </span>
                  )}
                </div>
                <p className="text-white/80 text-sm font-sans mt-3 max-w-xl mx-auto leading-relaxed">{tela.projeto.descricao}</p>
                <Link
                  href={`/trabalhos/${slugDe(tela.projeto)}`}
                  className="inline-block mt-3 text-sm font-sans font-semibold text-[#C4973A] hover:text-[#e0b860]"
                >
                  Ver página do trabalho →
                </Link>
              </div>
              <div className="absolute top-[34vh] -translate-y-1/2 left-0 right-0 flex justify-between px-1 md:-mx-14 pointer-events-none">
                {[-1, 1].map((d) => (
                  <button
                    key={d}
                    onClick={() => passo(d)}
                    className="pointer-events-auto w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-colors"
                    aria-label={d < 0 ? 'Anterior' : 'Próxima'}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d={d < 0 ? 'M12 4l-6 6 6 6' : 'M8 4l6 6-6 6'} />
                    </svg>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setVisor(null)}
                className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-colors"
                aria-label="Fechar"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M5 5l10 10M15 5l-10 10" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
