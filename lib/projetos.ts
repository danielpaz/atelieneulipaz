// Acervo antes/depois do Ateliê Neuli Paz (mais recentes primeiro).
// Usado pela galeria e pelo fundo rotativo da hero.
export type Tipo = 'quebrada' | 'pintura' | 'madeira' | 'presepio'

export interface Projeto {
  nome: string
  ano: number
  mes?: string
  /** Depois alinhado ao antes (mesma escala e posição), para o comparador deslizante */
  comparar?: string
  /** Antes usado no comparador, quando difere da foto principal do antes */
  compararAntes?: string
  /** Trabalho em destaque: abre no comparador da galeria e aparece primeiro */
  destaque?: boolean
  /** Fotos adicionais publicadas na página do trabalho */
  fotos?: { src: string; legenda: string }[]
  /** Categorias para os filtros da galeria */
  tipos?: Tipo[]
  /** O que foi feito na peça */
  descricao: string
  antes: string
  depois: string
}

export const projetos: Projeto[] = [
  {
    nome: 'Presépio Completo',
    ano: 2026,
    mes: 'Dezembro',
    descricao:
      'Presépio com todas as figuras em tons de marfim e dourado envelhecidos. Limpeza e nova pintura artística de cada peça: Menino Jesus na manjedoura dourada, Nossa Senhora de manto azul, São José de manto laranja, os três reis magos com mantos verde, vinho e rosa com barrados dourados, anjo de túnica branca com asas prateadas, pastor com o cordeiro e os animais com bases em verde.',
    antes: '/gallery/presepio-2026-antes.webp',
    depois: '/gallery/presepio-2026-depois.webp',
    tipos: ['presepio'],
  },
  {
    nome: "Santa Joana d'Arc",
    ano: 2026,
    descricao:
      'Peça em branco, sem pintura. Limpeza e pintura artística completa: armadura prateada com detalhes dourados, saia azul, estandarte com a inscrição JESUS MARIA em dourado e base decorada.',
    mes: 'Dezembro',
    antes: '/gallery/joana-darc-2026-antes.webp',
    depois: '/gallery/joana-darc-2026-depois.webp',
    tipos: ['pintura'],
  },
  {
    nome: 'São José com o Menino Jesus (grande)',
    ano: 2026,
    descricao:
      'Pintura desgastada e envelhecida. Limpeza e repintura completa: manto em laranja e marrom com barrados dourados, túnica verde, lírios brancos e base gramada; Menino Jesus com túnica branca, detalhes dourados e globo azul.',
    mes: 'Novembro',
    antes: '/gallery/sao-jose-ii-2026-antes.webp',
    depois: '/gallery/sao-jose-ii-2026-depois.webp',
  },
  {
    nome: 'São José com o Menino Jesus',
    ano: 2026,
    descricao:
      'Muitas perdas de pintura nas vestes e na base. Limpeza, reparo das lascas e repintura completa, com manto roxo, túnica marrom e barrados dourados.',
    mes: 'Setembro',
    antes: '/gallery/sao-jose-2026-antes.webp',
    depois: '/gallery/sao-jose-2026-depois.webp',
    comparar: '/gallery/sao-jose-2026-depois-alinhado.webp',
  },
  {
    nome: 'Nossa Senhora Desatadora dos Nós III',
    ano: 2026,
    descricao:
      'Limpeza e repintura completa com novas cores: vestido vermelho, manto azul, cabelos dourados, fita branca dos nós, anjos e serpente sobre a lua.',
    mes: 'Setembro',
    antes: '/gallery/desatadora-iii-2026-antes.webp',
    depois: '/gallery/desatadora-iii-2026-depois.webp',
    comparar: '/gallery/desatadora-iii-2026-depois-alinhado.webp',
  },
  {
    nome: 'São Francisco de Assis',
    ano: 2026,
    descricao:
      'Imagem quebrada ao meio, na altura da cintura, com lascas nos pés e na base. Colagem das partes, reconstituição das áreas perdidas, limpeza e repintura, com o cordão em dourado.',
    mes: 'Setembro',
    antes: '/gallery/sao-francisco-2026-antes.webp',
    depois: '/gallery/sao-francisco-2026-depois.webp',
    tipos: ['quebrada'],
  },
  {
    nome: 'Santo Expedito',
    ano: 2026,
    descricao:
      'Limpeza e repintura completa: capa vermelha, couraça prateada, palma verde e base com o corvo.',
    mes: 'Agosto',
    antes: '/gallery/santo-expedito-2026-antes.webp',
    depois: '/gallery/santo-expedito-2026-depois.webp',
    comparar: '/gallery/santo-expedito-2026-depois-alinhado.webp',
  },
  {
    nome: 'Nossa Senhora Desatadora dos Nós II',
    ano: 2026,
    descricao:
      'Mãos quebradas. Reconstituição das mãos, limpeza e repintura completa: vestido amarelo, manto azul, anjos e base em dourado.',
    mes: 'Agosto',
    antes: '/gallery/desatadora-ii-2026-antes.webp',
    depois: '/gallery/desatadora-ii-2026-depois.webp',
    tipos: ['quebrada'],
  },
  {
    nome: 'Crucifixo e Terço Centenários',
    ano: 2026,
    descricao:
      'Peças centenárias de madeira com ornamentos metálicos. Limpeza, tratamento especial de conservação da madeira, recuperação do douramento dos ornamentos e montagem do crucifixo em base de madeira, junto com o terço.',
    mes: 'Agosto',
    antes: '/gallery/crucifixo-terco-2026-antes.webp',
    depois: '/gallery/crucifixo-terco-2026-depois.webp',
    tipos: ['madeira'],
  },
  {
    nome: 'Nossa Senhora da França (par)',
    ano: 2026,
    descricao:
      'Par de imagens de Nossa Senhora da França. Em uma delas faltava a cabeça do Menino Jesus: foi feito um molde a partir da cabeça da outra imagem para reproduzi-la. Havia ainda globo quebrado, véu de Nossa Senhora quebrado nas costas, com abertura, e manto trincado e solto do globo. Colagem e reconstituição das partes, consolidação das trincas, limpeza e pintura em branco das duas imagens, com base dourada.',
    mes: 'Julho',
    antes: '/gallery/ns-franca-2026-antes.webp',
    depois: '/gallery/ns-franca-2026-depois.webp',
    compararAntes: '/gallery/ns-franca-2026-comparar-antes.webp',
    comparar: '/gallery/ns-franca-2026-comparar-depois.webp',
    tipos: ['quebrada'],
    destaque: true,
    fotos: [
      { src: '/gallery/ns-franca-2026-foto-1.webp', legenda: 'Antes: Menino Jesus sem cabeça e véu de Nossa Senhora quebrado nas costas' },
      { src: '/gallery/ns-franca-2026-foto-2.webp', legenda: 'Antes: vista de frente, com o Menino sem cabeça' },
      { src: '/gallery/ns-franca-2026-foto-3.webp', legenda: 'Antes: manto trincado junto ao globo' },
      { src: '/gallery/ns-franca-2026-foto-4.webp', legenda: 'Antes: manto solto do globo' },
      { src: '/gallery/ns-franca-2026-foto-5.webp', legenda: 'Depois: as duas imagens restauradas' },
    ],
  },
  {
    nome: 'Nossa Senhora de Lourdes',
    ano: 2026,
    descricao:
      'Mão quebrada e lascas na base. Recolocação e reconstituição das mãos postas, limpeza e repintura, com barrados do manto em dourado, rosas e base pintadas.',
    mes: 'Julho',
    antes: '/gallery/ns-lourdes-2026-antes.webp',
    depois: '/gallery/ns-lourdes-2026-depois.webp',
    tipos: ['quebrada'],
  },
  {
    nome: 'São Rafael Arcanjo',
    ano: 2026,
    descricao:
      'Limpeza e repintura completa: cabelos dourados, túnica azul, asas com douramento e base azul.',
    antes: '/gallery/sao-rafael-arcanjo-2026-antes.webp',
    depois: '/gallery/sao-rafael-arcanjo-2026-depois.webp',
  },
  {
    nome: 'Anjo Orquestral da Divina Melodia',
    ano: 2026,
    descricao:
      'Limpeza e repintura completa, com vestes em tons perolados, cabelos acobreados, asas azuis e douramento da lira e dos barrados.',
    antes: '/gallery/anjo-orquestral-2026-antes.webp',
    depois: '/gallery/anjo-orquestral-2026-depois.webp',
  },
  {
    nome: 'Nossa Senhora Desatadora dos Nós',
    ano: 2026,
    descricao:
      'Rosto com várias perdas de pintura. Limpeza, reintegração da pintura do rosto e repintura completa: vestido vermelho, véu branco, manto azul e resplendor de estrelas.',
    antes: '/gallery/desatadora-2026-antes.webp',
    depois: '/gallery/desatadora-2026-depois.webp',
  },
  {
    nome: 'Nossa Senhora da Rosa Mística',
    ano: 2026,
    descricao:
      'Cabeça quebrada e solta, com lascas no corpo. Colagem da cabeça, reconstituição das áreas perdidas, limpeza e repintura em branco, com barrados dourados e as três rosas.',
    antes: '/gallery/ns-rosa-mistica-2026-antes.webp',
    depois: '/gallery/ns-rosa-mistica-2026-depois.webp',
    tipos: ['quebrada'],
  },
  {
    nome: 'São Gabriel Arcanjo',
    ano: 2024,
    descricao:
      'Coroa (resplendor) perdida, refeita pelo ateliê. Limpeza, repintura das asas em azul e douramento das vestes, dos detalhes e da base.',
    antes: '/gallery/sao-gabriel-arcanjo-2024-antes.webp',
    depois: '/gallery/sao-gabriel-arcanjo-2024-depois.webp',
    tipos: ['quebrada'],
  },
  {
    nome: 'São Judas Tadeu',
    ano: 2020,
    descricao:
      'Limpeza e repintura completa: túnica verde, manto vermelho, livro, lança e base.',
    antes: '/gallery/sao-judas-tadeu-2020-antes.webp',
    depois: '/gallery/sao-judas-tadeu-2020-depois.webp',
  },
  {
    nome: 'Sagrado Coração de Jesus',
    ano: 2019,
    descricao:
      'Limpeza e repintura completa: manto vermelho com detalhes dourados, túnica branca e coração em destaque.',
    antes: '/gallery/sagrado-coracao-2019-antes.webp',
    depois: '/gallery/sagrado-coracao-2019-depois.webp',
    comparar: '/gallery/sagrado-coracao-2019-depois-alinhado.webp',
  },
  {
    nome: 'Crucifixo de Madeira',
    ano: 2019,
    descricao:
      'Cristo de madeira desmontado, com braços soltos e partes quebradas. Remontagem e fixação das peças, tratamento especial de conservação da madeira e montagem na cruz com base.',
    antes: '/gallery/crucifixo-madeira-2019-antes.webp',
    depois: '/gallery/crucifixo-madeira-2019-depois.webp',
    tipos: ['quebrada', 'madeira'],
  },
  {
    nome: 'Anjinho Querubim',
    ano: 2018,
    descricao:
      'Peça em branco, sem pintura. Limpeza e pintura artística: tons de pele, tecido e concha em dourado e base em verde.',
    antes: '/gallery/anjinho-querubim-2018-antes.webp',
    depois: '/gallery/anjinho-querubim-2018-depois.webp',
    tipos: ['pintura'],
  },
  {
    nome: 'São Sebastião',
    ano: 2017,
    descricao:
      'Limpeza e repintura completa: tons de pele, pano vermelho, cordas e base com o tronco.',
    antes: '/gallery/sao-sebastiao-2017-antes.webp',
    depois: '/gallery/sao-sebastiao-2017-depois.webp',
  },
  {
    nome: 'Menino Jesus de Presépio',
    ano: 2017,
    descricao:
      'Mão quebrada. Reconstituição da mão, limpeza e repintura, com túnica rosa.',
    antes: '/gallery/menino-jesus-2017-antes.webp',
    depois: '/gallery/menino-jesus-2017-depois.webp',
    tipos: ['quebrada'],
  },
  {
    nome: 'Santa Luzia',
    ano: 2016,
    descricao:
      'Limpeza e repintura completa: vestes vermelhas com barrados dourados, palma verde e base.',
    antes: '/gallery/santa-luzia-2016-antes.webp',
    depois: '/gallery/santa-luzia-2016-depois.webp',
  },
  {
    nome: 'Nossa Senhora do Perpétuo Socorro',
    ano: 2014,
    descricao:
      'Limpeza e repintura completa: manto azul, túnica vermelha, coroas e resplendor dourado.',
    antes: '/gallery/ns-perpetuo-socorro-2014-antes.webp',
    depois: '/gallery/ns-perpetuo-socorro-2014-depois.webp',
  },
  {
    nome: 'Nossa Senhora das Graças',
    ano: 2013,
    descricao:
      'Imagem estilhaçada em muitos pedaços, com os raios das mãos e o resplendor soltos. Reconstituição total da peça, recolocação dos raios e do resplendor de estrelas, limpeza e repintura.',
    antes: '/gallery/ns-gracas-2013-antes.webp',
    depois: '/gallery/ns-gracas-2013-depois.webp',
    tipos: ['quebrada'],
  },
  {
    nome: 'Santo Antônio',
    ano: 2012,
    descricao:
      'Limpeza, reparo de lascas na base e repintura completa: hábito marrom, cordão dourado e Menino Jesus.',
    antes: '/gallery/santo-antonio-2012-antes.webp',
    depois: '/gallery/santo-antonio-2012-depois.webp',
    comparar: '/gallery/santo-antonio-2012-depois-alinhado.webp',
  },
  {
    nome: 'Nossa Senhora da Conceição',
    ano: 2010,
    descricao:
      'Limpeza e repintura completa: túnica branca, manto azul com barrado dourado e cabelos.',
    antes: '/gallery/ns-conceicao-2010-antes.webp',
    depois: '/gallery/ns-conceicao-2010-depois.webp',
  },
  {
    nome: 'São Sebastião',
    ano: 2010,
    descricao:
      'Limpeza e repintura completa, com pano vermelho, ferimentos e base.',
    antes: '/gallery/sao-sebastiao-2010-antes.webp',
    depois: '/gallery/sao-sebastiao-2010-depois.webp',
  },
  {
    nome: 'Menino Jesus',
    ano: 2009,
    descricao:
      'Limpeza e repintura completa: túnica azul e tons de pele.',
    antes: '/gallery/menino-jesus-2009b-antes.webp',
    depois: '/gallery/menino-jesus-2009b-depois.webp',
  },
  {
    nome: 'Menino Jesus do Presépio',
    ano: 2009,
    descricao:
      'Limpeza e repintura completa: túnica azul e manjedoura em prata.',
    antes: '/gallery/menino-jesus-2009a-antes.webp',
    depois: '/gallery/menino-jesus-2009a-depois.webp',
    comparar: '/gallery/menino-jesus-2009a-depois-alinhado.webp',
  },
  {
    nome: 'Nossa Senhora Aparecida',
    ano: 2009,
    descricao:
      'Limpeza e repintura completa: manto azul com pontilhado perolado, barrados dourados e coroa.',
    antes: '/gallery/ns-aparecida-2009-antes.webp',
    depois: '/gallery/ns-aparecida-2009-depois.webp',
  },
  {
    nome: 'Sagrado Coração de Jesus',
    ano: 2008,
    descricao:
      'Limpeza e repintura completa: manto vermelho, túnica rosada, coração e base com nuvens azuis.',
    antes: '/gallery/sagrado-coracao-2008-antes.webp',
    depois: '/gallery/sagrado-coracao-2008-depois.webp',
  },
  {
    nome: 'Nossa Senhora Aparecida em Madeira',
    ano: 2006,
    descricao:
      'Imagem esculpida em madeira. Limpeza e tratamento especial de conservação da madeira, com realce dos filetes dourados e da coroa.',
    antes: '/gallery/ns-aparecida-madeira-2006-antes.webp',
    depois: '/gallery/ns-aparecida-madeira-2006-depois.webp',
    comparar: '/gallery/ns-aparecida-madeira-2006-depois-alinhado.webp',
    tipos: ['madeira'],
  },

  {
    nome: 'São José',
    ano: 2005,
    descricao:
      'Limpeza e repintura completa: manto marrom, túnica azul, lírios e Menino Jesus com túnica pontilhada.',
    antes: '/gallery/sao-jose-2005-antes.webp',
    depois: '/gallery/sao-jose-2005-depois.webp',
    comparar: '/gallery/sao-jose-2005-depois-alinhado.webp',
  },
  {
    nome: 'Nossa Senhora — Presépio Holandês',
    ano: 2005,
    descricao:
      'Limpeza e repintura completa: manto azul, túnica branca e base com vegetação.',
    antes: '/gallery/presepio-nossa-senhora-do-presepio-holandes-2005-antes.webp',
    depois: '/gallery/presepio-nossa-senhora-do-presepio-holandes-2005-depois.webp',
    tipos: ['presepio'],
  },
  {
    nome: 'Rei Mago Baltazar — Presépio Holandês',
    ano: 2005,
    descricao:
      'Limpeza e repintura completa: manto vinho com barrados dourados, urna dourada e base.',
    antes: '/gallery/presepio-rei-mago-baltazar-2005-antes.webp',
    depois: '/gallery/presepio-rei-mago-baltazar-2005-depois.webp',
    tipos: ['presepio'],
  },
  {
    nome: 'Rei Mago Gaspar — Presépio Holandês',
    ano: 2005,
    descricao:
      'Limpeza e repintura completa: turbante, manto rosado, calça vermelha, cofre dourado e base.',
    antes: '/gallery/presepio-rei-mago-gaspar-do-presepio-holandes-2005-antes.webp',
    depois: '/gallery/presepio-rei-mago-gaspar-do-presepio-holandes-2005-depois.webp',
    tipos: ['presepio'],
  },
  {
    nome: 'Rei Mago Belchior — Presépio Holandês',
    ano: 2005,
    descricao:
      'Lascas na perna e na base. Reconstituição, limpeza e repintura: manto roxo com estrelas, túnica branca, coroa e presente em dourado.',
    antes: '/gallery/presepio-rei-mago-belchior-do-presepio-holandes-2005-antes.webp',
    depois: '/gallery/presepio-rei-mago-belchior-do-presepio-holandes-2005-depois.webp',
    comparar: '/gallery/presepio-rei-mago-belchior-do-presepio-holandes-2005-depois-alinhado.webp',
    tipos: ['quebrada', 'presepio'],
  },
  {
    nome: 'Anjo — Presépio Holandês',
    ano: 2005,
    descricao:
      'Braço, asa e parte da faixa “Gloria in excelsis Deo” quebrados. Colagem e reconstituição das partes, limpeza e repintura: túnica azul, saia rosa, asas e faixa em prata.',
    antes: '/gallery/presepio-anjo-do-presepio-holandes-2005-antes.webp',
    depois: '/gallery/presepio-anjo-do-presepio-holandes-2005-depois.webp',
    tipos: ['quebrada', 'presepio'],
  },
  {
    nome: 'Pastor 1 — Presépio Holandês',
    ano: 2005,
    descricao:
      'Limpeza e repintura completa: manto laranja, faixa verde e base.',
    antes: '/gallery/presepio-pastor-do-presepio-holandes-2005-antes.webp',
    depois: '/gallery/presepio-pastor-do-presepio-holandes-2005-depois.webp',
    tipos: ['presepio'],
  },
  {
    nome: 'Pastor 2 — Presépio Holandês',
    ano: 2005,
    descricao:
      'Limpeza e repintura completa: manto ocre, camisa vermelha, chapéu verde e base.',
    antes: '/gallery/presepio-pastor-2-do-presepio-holandes-2005-antes.webp',
    depois: '/gallery/presepio-pastor-2-do-presepio-holandes-2005-depois.webp',
    tipos: ['presepio'],
  },
  {
    nome: 'Pastor 3 — Presépio Holandês',
    ano: 2005,
    descricao:
      'Limpeza e repintura completa: casaco verde, calça laranja, chapéu e o cão, na base.',
    antes: '/gallery/presepio-pastor-3-do-presepio-holandes-2005-antes.webp',
    depois: '/gallery/presepio-pastor-3-do-presepio-holandes-2005-depois.webp',
    tipos: ['presepio'],
  },
  {
    nome: 'Pastor 4 — Presépio Holandês',
    ano: 2005,
    descricao:
      'Limpeza e repintura completa: colete verde, camisa amarela, calça azul e o gato, na base.',
    antes: '/gallery/presepio-pastor-4-do-presepio-holandes-2005-antes.webp',
    depois: '/gallery/presepio-pastor-4-do-presepio-holandes-2005-depois.webp',
    comparar: '/gallery/presepio-pastor-4-do-presepio-holandes-2005-depois-alinhado.webp',
    tipos: ['presepio'],
  },
  {
    nome: 'Camelo — Presépio Holandês',
    ano: 2005,
    descricao:
      'Peça quebrada, com perna e cabeça soltas. Colagem e reconstituição das partes, limpeza e repintura, com sela vermelha e manta verde.',
    antes: '/gallery/presepio-camelo-de-presepio-holandes-2005-antes.webp',
    depois: '/gallery/presepio-camelo-de-presepio-holandes-2005-depois.webp',
    tipos: ['quebrada', 'presepio'],
  },
  {
    nome: 'Cavalo — Presépio Holandês',
    ano: 2005,
    descricao:
      'Limpeza e repintura completa em marrom, com crina escura e base com vegetação.',
    antes: '/gallery/presepio-cavalo-do-presepio-holandes-2005-antes.webp',
    depois: '/gallery/presepio-cavalo-do-presepio-holandes-2005-depois.webp',
    tipos: ['presepio'],
  },
  {
    nome: 'Vaca — Presépio Holandês',
    ano: 2005,
    descricao:
      'Limpeza e repintura completa em cinza, com a vegetação em verde e base.',
    antes: '/gallery/presepio-vaca-do-presepio-holandes-2005-antes.webp',
    depois: '/gallery/presepio-vaca-do-presepio-holandes-2005-depois.webp',
    comparar: '/gallery/presepio-vaca-do-presepio-holandes-2005-depois-alinhado.webp',
    tipos: ['presepio'],
  },
  {
    nome: 'Carneiros — Presépio Holandês',
    ano: 2005,
    descricao:
      'Um dos carneiros com a cabeça quebrada. Colagem, limpeza e repintura das peças em branco, com bases em verde.',
    antes: '/gallery/presepio-carneiros-de-presepio-2005-antes.webp',
    depois: '/gallery/presepio-carneiros-de-presepio-2005-depois.webp',
    tipos: ['quebrada', 'presepio'],
  },
  {
    nome: 'Nossa Senhora da Conceição',
    ano: 2005,
    descricao:
      'Imagem com grande parte do manto e das costas quebrada. Reconstituição das partes perdidas, limpeza e repintura.',
    antes: '/gallery/ns-conceicao-2005-antes.webp',
    depois: '/gallery/ns-conceicao-2005-depois.webp',
    tipos: ['quebrada'],
  },
  {
    nome: 'Nossa Senhora Aparecida',
    ano: 2001,
    descricao:
      'Base quebrada. Reconstituição da base, limpeza e repintura: manto azul com barrado dourado e pedrarias, coroa e base com anjo.',
    antes: '/gallery/ns-aparecida-2001-antes.webp',
    depois: '/gallery/ns-aparecida-2001-depois.webp',
    tipos: ['quebrada'],
  },
]

/** Fotos restauradas (depois) usadas no fundo da hero — uma por dia. */
// Só fotos recentes (2024+), com resolução boa para tela cheia; fica de fora a de baixa resolução.
const foraDaHero = ['joana-darc-2026', 'ns-rosa-mistica-2026', 'presepio-2026'] // baixa resolução; topo da cabeça cortado na foto original
export const heroImagens: { src: string; nome: string }[] = projetos
  .filter((p) => p.ano >= 2024 && !foraDaHero.some((k) => p.depois.includes(k)))
  .map((p) => ({ src: p.depois, nome: p.nome }))

/** Índice do dia (fuso de São Paulo): muda à meia-noite, igual para todos os visitantes. */
export function imagemDoDia(data = new Date()) {
  const ymd = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(data)
  const [y, m, d] = ymd.split('-').map(Number)
  const dia = Math.floor(Date.UTC(y, m - 1, d) / 86_400_000)
  return heroImagens[dia % heroImagens.length]
}

/** Endereço da página de cada trabalho: /trabalhos/<slug> */
export function slugDe(p: Projeto) {
  return p.antes.replace('/gallery/', '').replace(/-antes\.webp$/, '')
}

export const tiposFiltro: { id: Tipo; rotulo: string }[] = [
  { id: 'quebrada', rotulo: 'Peças quebradas' },
  { id: 'pintura', rotulo: 'Pintura artística' },
  { id: 'madeira', rotulo: 'Madeira' },
  { id: 'presepio', rotulo: 'Presépio' },
]

/** Presépio Holandês (2005): agrupado em um único cartão na galeria */
export const ehPresepio = (p: Projeto) => p.antes.includes('/presepio-') && p.ano === 2005
