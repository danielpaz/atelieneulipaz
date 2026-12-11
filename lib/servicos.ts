import { projetos, type Projeto } from './projetos'

export interface Servico {
  slug: string
  titulo: string
  /** título da página (SEO) */
  tituloPagina: string
  resumo: string
  paragrafos: string[]
  foto?: string
  relacionados: (p: Projeto) => boolean
}

const slugs = (...lista: string[]) => (p: Projeto) => lista.some((s) => p.antes.includes(`/${s}-antes`))

export const servicos: Servico[] = [
  {
    slug: 'restauracao-de-imagens-sacras',
    titulo: 'Restauração',
    tituloPagina: 'Restauração de imagens sacras quebradas',
    resumo: 'Recuperação integral de imagens sacras danificadas, devolvendo sua forma e beleza original com técnicas especializadas.',
    paragrafos: [
      'Imagens de gesso, resina ou madeira chegam ao ateliê quebradas ao meio, com cabeças e mãos soltas, lascas na base ou partes perdidas. A restauração começa pela avaliação da peça e de todos os fragmentos guardados.',
      'As partes são coladas e fixadas, e as áreas que faltam são reconstituídas, respeitando o modelado original e a iconografia do santo. Depois vêm o acabamento da superfície e a pintura ou o tratamento de conservação.',
      'Guarde todos os pedaços, mesmo os menores, e evite colar com cola comum antes da avaliação: isso preserva mais do original e facilita o trabalho.',
    ],
    foto: '/gallery/sao-francisco-2026-depois.webp',
    relacionados: (p) => !!p.tipos?.includes('quebrada'),
  },
  {
    slug: 'conservacao-de-arte-sacra',
    titulo: 'Conservação',
    tituloPagina: 'Conservação de imagens sacras e peças de madeira',
    resumo: 'Tratamentos preventivos para preservar a integridade das peças sacras, protegendo-as contra deterioração e desgaste.',
    paragrafos: [
      'Conservar é proteger a peça para que ela dure mais, alterando o mínimo possível. É o caminho indicado para imagens antigas e de família, e especialmente para as de madeira.',
      'Peças de madeira recebem limpeza e um tratamento especial de conservação, que protege a madeira e preserva a pintura e os ornamentos existentes.',
      'Após o trabalho, a peça volta com orientações de cuidado: evitar sol direto, umidade e calor de velas próximas, e limpar apenas com pano seco e macio.',
    ],
    foto: '/gallery/crucifixo-terco-2026-depois.webp',
    relacionados: (p) => !!p.tipos?.includes('madeira'),
  },
  {
    slug: 'limpeza-de-imagens-sacras',
    titulo: 'Limpeza',
    tituloPagina: 'Limpeza de imagens sacras',
    resumo: 'Remoção cuidadosa de sujidades, fuligem e camadas de verniz oxidado, revelando as cores originais da peça.',
    paragrafos: [
      'Fuligem de velas, poeira e vernizes que amarelaram com o tempo escurecem a pintura e escondem os detalhes. A limpeza remove essas camadas com cuidado, sem ferir a policromia.',
      'Toda peça que passa pelo ateliê é limpa — é a primeira etapa de qualquer restauração, pintura ou conservação.',
    ],
    foto: '/gallery/sagrado-coracao-2019-depois.webp',
    relacionados: slugs('sagrado-coracao-2019', 'santo-antonio-2012', 'santa-luzia-2016', 'ns-perpetuo-socorro-2014', 'santo-expedito-2026', 'sao-jose-2005'),
  },
  {
    slug: 'douramento',
    titulo: 'Douramento',
    tituloPagina: 'Douramento de imagens sacras',
    resumo: 'Aplicação artesanal de folha de ouro e técnicas de douração que restituem o esplendor das peças sacras.',
    paragrafos: [
      'Barrados de mantos, coroas, resplendores, ornamentos de crucifixos e bases ganham de volta o brilho dourado característico da arte sacra.',
      'O douramento é feito à mão, peça a peça, em harmonia com a pintura e com o estilo de cada imagem.',
    ],
    foto: '/gallery/sao-gabriel-arcanjo-2024-depois.webp',
    relacionados: slugs('sao-gabriel-arcanjo-2024', 'crucifixo-terco-2026', 'ns-perpetuo-socorro-2014', 'ns-lourdes-2026', 'ns-aparecida-2009', 'desatadora-ii-2026'),
  },
  {
    slug: 'policromia-pintura-de-imagens-sacras',
    titulo: 'Policromia',
    tituloPagina: 'Policromia: pintura artística de imagens sacras',
    resumo: 'Repintura fiel e detalhada das imagens, respeitando as cores e técnicas originais de cada época e escola artística.',
    paragrafos: [
      'Pintura completa de imagens desgastadas ou ainda em branco, com tons de pele, vestes, cabelos, olhos e detalhes feitos à mão.',
      'A iconografia de cada santo é respeitada. As cores podem seguir as originais ou ser combinadas com você — várias peças do portfólio ganharam cores novas.',
    ],
    foto: '/gallery/joana-darc-2026-depois.webp',
    relacionados: (p) => !!p.tipos?.includes('pintura') || slugs('desatadora-iii-2026', 'sao-jose-2026', 'sao-jose-ii-2026', 'sao-rafael-arcanjo-2026')(p),
  },
  {
    slug: 'restauro-de-altares',
    titulo: 'Restauro de Altares',
    tituloPagina: 'Restauro de altares, retábulos e talha',
    resumo: 'Restauração completa de altares, retábulos e peças de talha, preservando a riqueza do patrimônio sacro.',
    paragrafos: [
      'Altares, retábulos e peças de talha de igrejas e capelas podem ser limpos, consolidados, pintados e dourados, preservando o patrimônio da comunidade.',
      'Cada caso é avaliado a partir de fotos. Entre em contato para conversar sobre o seu projeto.',
    ],
    relacionados: () => false,
  },
]

export const servicoPorSlug = (slug: string) => servicos.find((s) => s.slug === slug)
export const trabalhosDe = (s: Servico) => projetos.filter(s.relacionados)
