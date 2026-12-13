/**
 * ============================================================
 *  THE BYTE LAB — CONFIGURAÇÃO CENTRAL DO SITE
 * ============================================================
 *  Este é o ÚNICO arquivo que precisa ser editado para trocar
 *  links, textos, editorias, artigos, projetos e publicações.
 *
 *  Regras:
 *  - `href: null`  → o link ainda não existe. O site mostra o item
 *    como "em breve" (nunca cria link falso).
 *  - `demo: true`  → conteúdo demonstrativo: aparece apenas no modo de
 *    desenvolvimento (npm run dev) e é removido do build publicado.
 *  - `image: null` → usa a composição visual gerada por código.
 *  - Listas vazias → a seção exibe um estado vazio, sem conteúdo simulado.
 *
 *  Para usar uma imagem real: coloque o arquivo em
 *  /public/images/<categoria>/ e informe o caminho, ex.:
 *  image: '/images/discovery/zeolitas-capa.webp'
 * ============================================================
 */

export type Accent = 'byte' | 'nebula' | 'cyan' | 'acid' | 'pink' | 'lavender' | 'orange';
export type EditoriaId = 'breaking' | 'science' | 'code' | 'data' | 'culture';
export type VisualKind =
  | 'catalysis' | 'nano' | 'python-chem' | 'ai' | 'sciviz' | 'tech'
  | 'breaking' | 'science' | 'code' | 'data' | 'culture' | 'molecule';

export interface LinkItem {
  label: string;
  /** null = ainda não fornecido */
  href: string | null;
  handle?: string;
  note?: string;
}

/* ---------------- INFORMAÇÕES INSTITUCIONAIS ---------------- */
export const site = {
  name: 'THE BYTE LAB',
  /**
   * Domínio definitivo, SEM barra no final. Ex.: 'https://seudominio.com.br'
   * Enquanto for null o site é tratado como "em desenvolvimento":
   *  - meta robots = noindex e robots.txt bloqueia buscadores;
   *  - canonical, og:url, og:image e sitemap não são gerados.
   * Também pode ser definido sem editar este arquivo, pela variável de
   * ambiente SITE_URL no build (ex.: no painel do Cloudflare Pages).
   */
  url: null as string | null,
  locale: 'pt_BR',
  lang: 'pt-BR',
  tagline: 'Where Code Meets Science.',
  intro: 'Ciência, tecnologia, programação e cultura digital. Informação além do óbvio.',
  shortClaim: 'Informação além do óbvio.',
  seo: {
    title: 'THE BYTE LAB — Where Code Meets Science',
    description:
      'Ciência, tecnologia, programação e cultura digital. Editorias, conteúdos aprofundados e projetos do THE BYTE LAB.',
    ogImage: '/og-image.png',
  },
  about: [
    'O THE BYTE LAB é um espaço dedicado à conexão entre ciência, tecnologia, programação e cultura digital.',
    'Exploramos ideias, traduzimos descobertas e transformamos conhecimento em experiências acessíveis e interessantes.',
    'Aqui, curiosidade e tecnologia se encontram.',
  ],
  copyrightYear: 2026,
  /** O site não coleta dados. Se a newsletter for ativada, publique uma política e preencha o link. */
  privacyPolicy: null as string | null,
};

/* ---------------- CANAIS OFICIAIS ---------------- */
export const social = {
  instagram: {
    label: 'Instagram',
    handle: '@thebyte.lab',
    href: 'https://www.instagram.com/thebyte.lab/',
  },
  youtube: { label: 'YouTube', handle: 'Canal a definir', href: null },
  github: {
    label: 'GitHub',
    handle: 'giuliakelly1998-sketch',
    href: 'https://github.com/giuliakelly1998-sketch',
  },
  contact: {
    label: 'Contato profissional',
    handle: 'thebytelab0@gmail.com',
    href: 'mailto:thebytelab0@gmail.com',
  },
} satisfies Record<string, LinkItem>;

/* ---------------- NEWSLETTER (estrutura para o futuro) ---------------- */
export const newsletter = {
  enabled: false,
  /** URL de inscrição do provedor (Substack, Buttondown, Beehiiv...). */
  href: null as string | null,
  title: 'Newsletter',
  description: 'Quando a newsletter do THE BYTE LAB for lançada, a inscrição será feita por aqui.',
};

/* ---------------- EDITORIAS ---------------- */
export interface Editoria {
  id: EditoriaId;
  name: string; // segunda palavra (BYTE ___)
  accent: Accent;
  description: string;
  topics: string[];
  /** Destino próprio da editoria (página, destaque, playlist). null = usa o filtro de publicações do site. */
  href: string | null;
}

export const editorias: Editoria[] = [
  {
    id: 'breaking',
    name: 'Breaking',
    accent: 'orange',
    description: 'Notícias, descobertas, lançamentos e atualidades científicas e tecnológicas.',
    topics: ['Notícias', 'Descobertas', 'Lançamentos'],
    href: null,
  },
  {
    id: 'science',
    name: 'Science',
    accent: 'nebula',
    description: 'Química, física, nanotecnologia, experimentos e descobertas científicas.',
    topics: ['Química', 'Física', 'Nanotecnologia'],
    href: null,
  },
  {
    id: 'code',
    name: 'Code',
    accent: 'acid',
    description: 'Programação, Python, JavaScript, inteligência artificial e desenvolvimento.',
    topics: ['Python', 'JavaScript', 'IA'],
    href: null,
  },
  {
    id: 'data',
    name: 'Data',
    accent: 'cyan',
    description: 'Ciência de dados, estatísticas, gráficos e visualizações.',
    topics: ['Estatística', 'Gráficos', 'Visualização'],
    href: null,
  },
  {
    id: 'culture',
    name: 'Culture',
    accent: 'pink',
    description: 'Memes, cultura digital, tecnologia e vida universitária.',
    topics: ['Memes', 'Cultura digital', 'Universidade'],
    href: null,
  },
];

/* ---------------- BYTE DISCOVERY ---------------- */
export interface DiscoveryItem {
  id: string;
  editoria: EditoriaId;
  category: string;
  title: string;
  summary: string;
  readingMinutes: number | null;
  image: string | null;
  visual: VisualKind;
  href: string | null;
  demo: boolean;
  featured?: boolean;
}

/**
 * Conteúdos publicados. Enquanto a lista estiver vazia, a seção mostra um
 * estado "em preparação" com os temas previstos — nenhum artigo é simulado.
 *
 * Modelo para adicionar um item:
 * {
 *   id: 'catalise-zeolitas',
 *   editoria: 'science',
 *   category: 'Química e catálise',
 *   title: 'Título real do conteúdo',
 *   summary: 'Resumo em uma ou duas frases.',
 *   readingMinutes: 8,               // ou null
 *   image: '/images/discovery/catalise-zeolitas.webp', // ou null
 *   visual: 'catalysis',             // capa gerada se image = null
 *   href: 'https://…',               // link do conteúdo completo
 *   demo: false,
 *   featured: true,                  // opcional: card grande
 * },
 */
export const discovery: DiscoveryItem[] = [];

/** Temas previstos para o BYTE Discovery (definidos no briefing da marca). */
export const discoveryThemes: { label: string; editoria: EditoriaId }[] = [
  { label: 'Química e catálise', editoria: 'science' },
  { label: 'Nanotecnologia', editoria: 'science' },
  { label: 'Python aplicado à química', editoria: 'code' },
  { label: 'Inteligência artificial', editoria: 'code' },
  { label: 'Visualização científica', editoria: 'data' },
  { label: 'Descobertas tecnológicas', editoria: 'breaking' },
];

/* ---------------- PROJETOS ---------------- */
export interface Project {
  id: string;
  name: string;
  description: string;
  /** Frase curta usada no destaque do topo ("No lab agora"). */
  pitch?: string;
  /** null = status ainda não confirmado */
  status: string | null;
  /** Lista vazia = tecnologias ainda não confirmadas */
  technologies: string[];
  href: string | null;
  /** Imagem (webp/png) ou vídeo (mp4/webm) de apresentação. null = composição provisória. */
  media: { type: 'image' | 'video'; src: string; alt: string; poster?: string; caption?: string } | null;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'moleculab',
    name: 'MOLECULAB',
    description:
      'Uma experiência digital interativa voltada à exploração e visualização de conceitos científicos.',
    pitch: 'Explore moléculas em 3D e use ferramentas de química direto no navegador.',
    // Informações confirmadas pela autora. Campos null/vazios simplesmente não aparecem no site.
    status: 'Em desenvolvimento',
    technologies: ['React', 'TypeScript', 'Vite', 'RDKit.js', '3Dmol.js', 'PubChem'],
    href: 'https://moleculab.pages.dev/#/',
    media: {
      type: 'video',
      src: '/images/projetos/moleculab-cafeina-loop.mp4',
      poster: '/images/projetos/moleculab-cafeina-poster.webp',
      alt: 'Modelo 3D da molécula de cafeína girando em loop',
      caption: 'Cafeína · C₈H₁₀N₄O₂',
    },
    featured: true,
  },
];

/** Linha "Também no lab" abaixo do destaque do topo (projetos ainda não publicados). */
export const alsoInLab: { name: string; description: string; status: string; href: string | null }[] = [
  { name: 'CODE QUEST', description: 'Jogo para aprender programação', status: 'Em breve', href: null },
];

/** Mostra um espaço reservado para o próximo projeto. */
export const showUpcomingProjectSlot = false;

/* ---------------- ÚLTIMAS PUBLICAÇÕES (Instagram) ----------------
 * Atualização manual. Para cada post: copie o link do post
 * (… > Copiar link) em `href`, salve a imagem em
 * /public/images/posts/ e defina demo: false.
 * Futuramente esta lista pode ser gerada pela API oficial do
 * Instagram (ver docs/CONTEUDO.md) sem mudar os componentes.
 */
export interface Post {
  id: string;
  editoria: EditoriaId;
  title: string;
  image: string | null;
  visual: VisualKind;
  href: string | null;
  demo: boolean;
}

/**
 * Lista vazia = a seção mostra um estado vazio com o link do perfil.
 * Modelo:
 * { id: 'ceu-azul', editoria: 'science', title: 'Por que o céu é azul?',
 *   image: '/images/posts/ceu-azul.webp', visual: 'science',
 *   href: 'https://www.instagram.com/p/CODIGO/', demo: false },
 */
/*
 * COMO LIGAR UM POST A UMA EDITORIA
 * 1. No Instagram, abra o post › ⋯ › Copiar link.
 * 2. Adicione um item NO TOPO da lista abaixo (o primeiro = o mais recente).
 * 3. Em `editoria`, use: 'breaking' | 'science' | 'code' | 'data' | 'culture'.
 * O cartão da editoria passa a mostrar "Novo post" com o título e o botão
 * "Ver último post", que abre direto esse post. Sem post, ele abre o perfil.
 */
export const posts: Post[] = [
  { id: 'por-que-bug', editoria: 'code', title: 'Por que um erro no código se chama bug?',
    image: '/images/posts/por-que-bug.webp', visual: 'code', href: 'https://www.instagram.com/p/Dg0daBSFcoj/', demo: false },
  // { id: 'python-listas', editoria: 'code', title: 'Python em 5 minutos: listas e loops',
  //   image: null, visual: 'code', href: 'https://www.instagram.com/p/COLE-O-CODIGO/', demo: false },
];

/* ---------------- DESTAQUES DO INSTAGRAM ----------------
 * Espelham as capas dos destaques do perfil. `href` opcional: link do destaque
 * (https://www.instagram.com/stories/highlights/ID/) quando disponível.
 */
export interface Highlight {
  label: string;
  caption: string;
  accent: Accent;
  icon: 'rocket' | 'flask' | 'code' | 'bars' | 'bolt' | 'gamepad';
  href: string | null;
}

export const highlights: Highlight[] = [
  { label: 'Start', caption: 'Conheça o projeto', accent: 'byte', icon: 'rocket', href: null },
  { label: 'Science', caption: 'Ciência e experimentos', accent: 'nebula', icon: 'flask', href: null },
  { label: 'Code', caption: 'Programação e projetos', accent: 'acid', icon: 'code', href: null },
  { label: 'Data', caption: 'Dados e análises', accent: 'cyan', icon: 'bars', href: null },
  { label: 'Breaking', caption: 'Notícias e descobertas', accent: 'orange', icon: 'bolt', href: null },
  { label: 'Culture', caption: 'Memes e cultura digital', accent: 'pink', icon: 'gamepad', href: null },
];

/* ---------------- NAVEGAÇÃO ---------------- */
export const nav = [
  { id: 'projetos', label: 'Projetos' },
  { id: 'editorias', label: 'Editorias' },
  { id: 'discovery', label: 'Discovery' },
  { id: 'publicacoes', label: 'Publicações' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'conecte-se', label: 'Conecte-se' },
];

/* ---------------- CORES ---------------- */
export const palette: Record<Accent, string> = {
  byte: '#7A28FF',
  nebula: '#AB55FF',
  cyan: '#00E5FF',
  acid: '#D5FF00',
  pink: '#FF42C8',
  lavender: '#CB83FF',
  orange: '#FF8A00',
};

/** Conteúdo demonstrativo nunca chega ao build de produção. */
export const isPublic = <T extends { demo: boolean }>(item: T) => !item.demo || import.meta.env.DEV;

export const editoriaById = (id: EditoriaId) => editorias.find((e) => e.id === id)!;
