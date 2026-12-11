import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { servicos, servicoPorSlug, trabalhosDe } from '@/lib/servicos'
import { slugDe } from '@/lib/projetos'
import SiteHeader from '@/components/site-header'
import FooterSection from '@/components/sections/footer-section'
import WhatsAppButton from '@/components/whatsapp-button'

const SITE = 'https://neulipaz.com.br'
export const dynamicParams = false

export function generateStaticParams() {
  return servicos.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const s = servicoPorSlug(slug)
  if (!s) return {}
  const titulo = `${s.tituloPagina} em Divinópolis (MG)`
  return {
    title: titulo,
    description: `${s.resumo} Ateliê Neuli Paz, Divinópolis (MG) — atendemos todo o Brasil.`,
    alternates: { canonical: `${SITE}/servicos/${slug}` },
    openGraph: {
      title: `${titulo} | Ateliê Neuli Paz`,
      description: s.resumo,
      url: `${SITE}/servicos/${slug}`,
      images: [{ url: s.foto ? s.foto.replace('.webp', '.jpg') : '/og-image.jpg' }],
      locale: 'pt_BR',
      type: 'website',
    },
  }
}

export default async function ServicoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = servicoPorSlug(slug)
  if (!s) notFound()
  const trabalhos = trabalhosDe(s).slice(0, 6)
  const wa = `https://wa.me/5537999891331?text=${encodeURIComponent(`Olá! Gostaria de um orçamento de ${s.titulo.toLowerCase()} para uma imagem sacra.`)}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: s.tituloPagina,
        description: s.resumo,
        provider: { '@id': `${SITE}/#business` },
        areaServed: [{ '@type': 'City', name: 'Divinópolis' }, { '@type': 'Country', name: 'Brasil' }],
        url: `${SITE}/servicos/${slug}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Serviços', item: `${SITE}/#servicos` },
          { '@type': 'ListItem', position: 3, name: s.titulo, item: `${SITE}/servicos/${slug}` },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader solido />
      <main className="min-h-screen bg-warm-white pt-28 pb-24">
        <div className="max-w-5xl mx-auto px-6">
          <nav className="text-sm font-sans text-muted-foreground mb-6" aria-label="Trilha">
            <Link href="/" className="hover:text-[#C4973A]">Início</Link>
            <span className="mx-2">/</span>
            <Link href="/#servicos" className="hover:text-[#C4973A]">Serviços</Link>
            <span className="mx-2">/</span>
            <span className="text-navy">{s.titulo}</span>
          </nav>

          <div className={`grid gap-10 items-start ${s.foto ? 'md:grid-cols-[1fr_minmax(0,360px)]' : ''}`}>
            <div>
              <p className="text-[#C4973A] tracking-[0.2em] uppercase text-xs font-sans mb-3">Serviços · Divinópolis (MG)</p>
              <h1 className="font-display text-4xl md:text-5xl font-semibold text-navy tracking-tight mb-5">{s.tituloPagina}</h1>
              <div className="w-16 h-0.5 bg-[#C4973A] mb-6" />
              <p className="text-navy/80 font-sans text-lg leading-relaxed mb-5">{s.resumo}</p>
              {s.paragrafos.map((t) => (
                <p key={t} className="text-muted-foreground font-sans leading-relaxed mb-4">{t}</p>
              ))}
              <div className="bg-white rounded-xl p-6 shadow-[var(--shadow-sm)] mt-8">
                <p className="font-display text-2xl text-navy mb-2">Peça um orçamento</p>
                <p className="text-muted-foreground font-sans text-sm mb-4">
                  Envie fotos da peça pelo WhatsApp. Ateliê em Divinópolis (MG), atendendo todo o Brasil.
                </p>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 bg-[#C4973A] hover:bg-[#B08832] text-white font-sans text-sm tracking-wider uppercase rounded transition-colors">
                  Solicitar orçamento
                </a>
              </div>
            </div>
            {s.foto && (
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-xl">
                <Image src={s.foto} alt={`${s.titulo} — trabalho do Ateliê Neuli Paz`} fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 360px" />
              </div>
            )}
          </div>

          {trabalhos.length > 0 && (
            <section className="mt-16">
              <h2 className="font-display text-3xl font-semibold text-navy mb-6">Trabalhos relacionados</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                {trabalhos.map((p) => (
                  <Link key={p.antes} href={`/trabalhos/${slugDe(p)}`} className="group bg-white rounded-xl overflow-hidden shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-lg)] transition-shadow">
                    <div className="grid grid-cols-2 gap-0.5 bg-gray-100">
                      {[p.antes, p.depois].map((src, k) => (
                        <div key={src} className="relative aspect-[3/4]">
                          <Image src={src} alt={`${p.nome} — ${k ? 'depois' : 'antes'}`} fill className="object-cover" sizes="(max-width: 768px) 25vw, 160px" />
                        </div>
                      ))}
                    </div>
                    <p className="p-3 font-display text-lg text-navy leading-tight group-hover:text-[#C4973A]">{p.nome} <span className="text-sm text-[#C4973A] font-sans">· {p.ano}</span></p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="mt-16 flex flex-wrap gap-3 justify-center">
            {servicos.filter((o) => o.slug !== s.slug).map((o) => (
              <Link key={o.slug} href={`/servicos/${o.slug}`} className="px-4 py-2 rounded-full border border-[#1E2D40]/20 text-sm font-sans text-navy hover:border-[#C4973A] hover:text-[#C4973A]">
                {o.titulo}
              </Link>
            ))}
          </div>
        </div>
      </main>
      <FooterSection />
      <WhatsAppButton />
    </>
  )
}
