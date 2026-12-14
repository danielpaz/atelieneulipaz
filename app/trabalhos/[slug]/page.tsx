import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projetos, slugDe } from '@/lib/projetos'
import SiteHeader from '@/components/site-header'
import CompareSlider from '@/components/compare-slider'
import FooterSection from '@/components/sections/footer-section'
import WhatsAppButton from '@/components/whatsapp-button'

const SITE = 'https://neulipaz.com.br'
const porSlug = (slug: string) => projetos.find((p) => slugDe(p) === slug)
const dataDe = (p: { mes?: string; ano: number }) => (p.mes ? `${p.mes} de ${p.ano}` : `${p.ano}`)

export const dynamicParams = false

export function generateStaticParams() {
  return projetos.map((p) => ({ slug: slugDe(p) }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = porSlug(slug)
  if (!p) return {}
  const titulo = `${p.nome} (${p.ano}): restauração, antes e depois`
  return {
    title: titulo,
    description: p.descricao,
    alternates: { canonical: `${SITE}/trabalhos/${slug}` },
    openGraph: {
      title: `${titulo} | Ateliê Neuli Paz`,
      description: p.descricao,
      url: `${SITE}/trabalhos/${slug}`,
      images: [{ url: p.depois.replace('.webp', '.jpg'), width: 1200, height: 1600, alt: `${p.nome} restaurada pelo Ateliê Neuli Paz` }],
      locale: 'pt_BR',
      type: 'article',
    },
  }
}

export default async function TrabalhoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = porSlug(slug)
  if (!p) notFound()
  const i = projetos.indexOf(p)
  const anterior = projetos[(i - 1 + projetos.length) % projetos.length]
  const proximo = projetos[(i + 1) % projetos.length]
  const wa = `https://wa.me/5537999891331?text=${encodeURIComponent(
    `Olá! Vi o trabalho "${p.nome}" no site e gostaria de um orçamento para restaurar uma imagem.`,
  )}`

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Trabalhos', item: `${SITE}/#galeria` },
      { '@type': 'ListItem', position: 3, name: p.nome, item: `${SITE}/trabalhos/${slug}` },
    ],
  }
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: `Restauração: ${p.nome}`,
    dateCreated: `${p.ano}`,
    description: p.descricao,
    image: [p.antes, p.depois, ...(p.fotos ?? []).map((f) => f.src)].map((src) => `${SITE}${src.replace('.webp', '.jpg')}`),
    url: `${SITE}/trabalhos/${slug}`,
    creator: { '@id': `${SITE}/#business` },
    inLanguage: 'pt-BR',
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <SiteHeader solido />
      <main className="min-h-screen bg-warm-white pt-28 pb-24">
        <div className="max-w-5xl mx-auto px-6">
          <nav className="text-sm font-sans text-muted-foreground mb-6" aria-label="Trilha">
            <Link href="/" className="hover:text-[#C4973A]">Início</Link>
            <span className="mx-2">/</span>
            <Link href="/#galeria" className="hover:text-[#C4973A]">Trabalhos</Link>
            <span className="mx-2">/</span>
            <span className="text-navy">{p.nome}</span>
          </nav>

          <div className="grid md:grid-cols-[1.25fr_1fr] gap-10 items-start">
            <div>
              {p.comparar ? (
                <>
                  <CompareSlider antes={p.compararAntes ?? p.antes} depois={p.comparar} alt={p.nome} className="w-full max-w-[500px] mx-auto aspect-[3/4] rounded-xl shadow-xl" />
                  <p className="text-center text-xs text-muted-foreground font-sans mt-2">Arraste a barra para comparar</p>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  {(['antes', 'depois'] as const).map((m) => (
                    <figure key={m} className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-lg">
                      <Image
                        src={m === 'antes' ? p.antes : p.depois}
                        alt={`${p.nome} — ${m === 'antes' ? 'antes da restauração' : 'após restauração'}`}
                        fill
                        priority
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, 30vw"
                      />
                      <figcaption
                        className={`absolute bottom-2 ${m === 'antes' ? 'left-2 bg-red-600/85' : 'right-2 bg-emerald-600/85'} text-white text-[11px] font-sans font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider`}
                      >
                        {m === 'antes' ? 'Antes' : 'Depois'}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>

            <div>
              <p className="text-[#C4973A] tracking-[0.2em] uppercase text-xs font-sans mb-3">Restauração · {dataDe(p)}</p>
              <h1 className="font-display text-4xl md:text-5xl font-semibold text-navy tracking-tight mb-5">{p.nome}</h1>
              <div className="w-16 h-0.5 bg-[#C4973A] mb-6" />
              <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-navy mb-2">O que foi feito</h2>
              <p className="text-muted-foreground font-sans leading-relaxed mb-8">{p.descricao}</p>

              <div className="bg-white rounded-xl p-6 shadow-[var(--shadow-sm)] mb-8">
                <p className="font-display text-2xl text-navy mb-2">Tem uma imagem para restaurar?</p>
                <p className="text-muted-foreground font-sans text-sm mb-4">
                  Envie fotos pelo WhatsApp para avaliação e orçamento. Ateliê em Divinópolis (MG), atendendo todo o Brasil.
                </p>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-3 bg-[#C4973A] hover:bg-[#B08832] text-white font-sans text-sm tracking-wider uppercase rounded transition-colors"
                >
                  Solicitar orçamento
                </a>
              </div>

              <div className="flex justify-between gap-4 text-sm font-sans">
                <Link href={`/trabalhos/${slugDe(anterior)}`} className="text-[#1E2D40]/70 hover:text-[#C4973A]">
                  ← {anterior.nome}
                </Link>
                <Link href={`/trabalhos/${slugDe(proximo)}`} className="text-right text-[#1E2D40]/70 hover:text-[#C4973A]">
                  {proximo.nome} →
                </Link>
              </div>
            </div>
          </div>

          {p.fotos && p.fotos.length > 0 && (
            <section className="mt-16" aria-labelledby="mais-fotos">
              <h2 id="mais-fotos" className="font-display text-2xl md:text-3xl font-semibold text-navy tracking-tight mb-2">
                Mais fotos do trabalho
              </h2>
              <div className="w-12 h-0.5 bg-[#C4973A] mb-6" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[
                  { src: p.antes, legenda: 'Antes' },
                  { src: p.depois, legenda: 'Depois' },
                  ...p.fotos,
                ].map((f) => (
                  <figure key={f.src}>
                    <a href={f.src} target="_blank" rel="noopener noreferrer" className="block relative aspect-[3/4] rounded-xl overflow-hidden shadow-md group">
                      <Image
                        src={f.src}
                        alt={`${p.nome} — ${f.legenda}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      />
                    </a>
                    <figcaption className="text-xs text-muted-foreground font-sans mt-2 leading-snug">{f.legenda}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <div className="text-center mt-16">
            <Link href="/#galeria" className="inline-block px-8 py-3 border-2 border-[#C4973A] text-[#C4973A] rounded-full font-sans text-sm font-semibold hover:bg-[#C4973A] hover:text-white transition-colors">
              Ver todos os trabalhos
            </Link>
          </div>
        </div>
      </main>
      <FooterSection />
      <WhatsAppButton />
    </>
  )
}
