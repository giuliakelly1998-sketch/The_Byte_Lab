/**
 * THE BYTE LAB — textos do site em português (padrão), inglês e espanhol.
 * Para editar uma frase, altere-a nos três idiomas.
 * Nomes próprios (THE BYTE LAB, BYTE SCIENCE, MOLECULAB, CODE QUEST) não são traduzidos.
 */
export type Lang = 'pt' | 'en' | 'es';
export const LANGS: Lang[] = ['pt', 'en', 'es'];
export const LANG_META: Record<Lang, { label: string; short: string; html: string; og: string; path: string }> = {
  pt: { label: 'Português', short: 'PT', html: 'pt-BR', og: 'pt_BR', path: '/' },
  en: { label: 'English', short: 'EN', html: 'en', og: 'en_US', path: '/en/' },
  es: { label: 'Español', short: 'ES', html: 'es', og: 'es_ES', path: '/es/' },
};

export const getLang = (l: string | undefined): Lang => (l === 'en' || l === 'es' ? l : 'pt');

const dict = {
  pt: {
    seoTitle: 'THE BYTE LAB — Where Code Meets Science',
    seoDesc: 'Ciência, tecnologia, programação e cultura digital. Editorias, conteúdos aprofundados e projetos do THE BYTE LAB.',
    skip: 'Pular para o conteúdo',
    home: 'Início',
    navLabel: 'Seções',
    menuOpen: 'Abrir menu',
    menuClose: 'Fechar menu',
    newTab: '(abre em nova aba)',
    onInstagram: 'no Instagram',
    follow: 'Seguir',
    langLabel: 'Idioma',
    nav: { projetos: 'Projetos', editorias: 'Editorias', discovery: 'Discovery', publicacoes: 'Feed', sobre: 'Manifesto', 'conecte-se': 'Contato' },

    heroIntro: 'Ciência, tecnologia, programação e cultura digital — e as ferramentas que a gente constrói no caminho.',
    heroExplore: 'Explorar editorias',
    nowKicker: 'No lab agora',
    openProject: 'Abrir',
    playAnim: 'Reproduzir animação',
    pauseAnim: 'Pausar animação',

    cqKicker: 'Próximo no lab',
    cqTitle: 'Aprenda a programar jogando.',
    cqDesc: 'Fases curtas de Python, HTML, CSS e JavaScript, com vidas, moedas e progresso salvo. Um jogo para quem quer começar a programar sem medo.',
    cqStatus: 'Lançamento em breve',
    cqCta: 'Acompanhe o lançamento',
    cqPreview: 'Prévia ilustrativa',
    cqWorld: 'Mundo 1 · Python',
    cqLesson: 'Lição 3 de 8',
    cqQuestion: 'O que este código mostra na tela?',
    cqAnswer: 'Olá, mundo!',
    cqCheck: 'Verificar',

    edsTitle: 'Cinco universos.',
    edsLede: 'Uma publicação, cinco frequências. Escolha por onde entrar.',
    seeIg: 'Ver no Instagram',
    seePosts: 'Ver publicações',
    access: 'Acessar',

    discLede: 'Quando um post não basta, a conversa continua aqui.',
    discKicker: 'Chegando em breve',
    discTitle: 'Conteúdos aprofundados a caminho.',
    discText: 'Guias, análises e explicações que vão além do post. Estes são os primeiros temas da fila:',
    discRead: 'Ler conteúdo',
    discMinutes: 'min de leitura',

    feedTitle: 'No feed',
    feedLede: 'O laboratório também acontece no Instagram: posts, reels e bastidores toda semana.',
    feedBio: 'Ciência, código e cultura digital. Informação além do óbvio.',
    feedFollow: 'Seguir no Instagram',
    feedHighlights: 'Destaques do perfil',
    feedFormats: [
      ['Reels', 'Ciência explicada em menos de um minuto.'],
      ['Carrosséis', 'Conteúdos para salvar e revisar depois.'],
      ['Stories', 'Bastidores do lab e novidades em primeira mão.'],
    ],

    manifesto: 'Manifesto',
    aboutLead: ['O THE BYTE LAB é um espaço dedicado à conexão entre ', 'ciência', ', ', 'tecnologia', ', ', 'programação', ' e ', 'cultura digital', '.'],
    aboutBody: 'Exploramos ideias, traduzimos descobertas e transformamos conhecimento em experiências acessíveis e interessantes.',
    aboutClose: 'Aqui, curiosidade e tecnologia se encontram',

    cxTitle: 'Conecte-se',
    cxLede: 'Os canais oficiais do THE BYTE LAB.',
    soon: 'Em breve',
    newsletter: 'Newsletter',
    nlSoon: 'Inscrições ainda não abertas',
    contact: 'Contato profissional',

    footerNav: 'Navegação',
    footerChannels: 'Canais',
    rights: 'Todos os direitos reservados.',
    privacy: 'Este site não coleta dados pessoais nem usa cookies.',
    backTop: 'Voltar ao topo ↑',
    soonSmall: '(em breve)',
    footer: 'Rodapé',
    nlDesc: 'Quando a newsletter do THE BYTE LAB for lançada, a inscrição será feita por aqui.',
    subscribe: 'Inscrever-se',
    filterBy: 'Filtrar por editoria',
    all: 'Todos',
    pubSoon: 'Publicação em breve',
    openPost: 'Abrir post',
    noPosts: 'Nenhuma publicação cadastrada nesta editoria ainda.',
    aboutTitle: 'Sobre o THE BYTE LAB',
    firstThemes: 'Primeiros temas',
    noAddress: 'ainda sem endereço oficial',
    ytSoon: 'Canal a definir',
  },

  en: {
    seoTitle: 'THE BYTE LAB — Where Code Meets Science',
    seoDesc: 'Science, technology, programming and digital culture. Editorial channels, in-depth content and projects by THE BYTE LAB.',
    skip: 'Skip to content',
    home: 'Home',
    navLabel: 'Sections',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    newTab: '(opens in a new tab)',
    onInstagram: 'on Instagram',
    follow: 'Follow',
    langLabel: 'Language',
    nav: { projetos: 'Projects', editorias: 'Channels', discovery: 'Discovery', publicacoes: 'Feed', sobre: 'Manifesto', 'conecte-se': 'Contact' },

    heroIntro: 'Science, technology, programming and digital culture — and the tools we build along the way.',
    heroExplore: 'Explore channels',
    nowKicker: 'In the lab now',
    openProject: 'Open',
    playAnim: 'Play animation',
    pauseAnim: 'Pause animation',

    cqKicker: 'Next in the lab',
    cqTitle: 'Learn to code by playing.',
    cqDesc: 'Bite-sized levels of Python, HTML, CSS and JavaScript, with lives, coins and saved progress. A game for anyone who wants to start coding without fear.',
    cqStatus: 'Launching soon',
    cqCta: 'Follow the launch',
    cqPreview: 'Illustrative preview',
    cqWorld: 'World 1 · Python',
    cqLesson: 'Lesson 3 of 8',
    cqQuestion: 'What does this code print?',
    cqAnswer: 'Olá, mundo!',
    cqCheck: 'Check',

    edsTitle: 'Five universes.',
    edsLede: 'One publication, five frequencies. Pick where to start.',
    seeIg: 'See on Instagram',
    seePosts: 'See posts',
    access: 'Open',

    discLede: 'When a post isn’t enough, the conversation continues here.',
    discKicker: 'Coming soon',
    discTitle: 'In-depth content on the way.',
    discText: 'Guides, analyses and explainers that go beyond the post. These are the first topics in line:',
    discRead: 'Read',
    discMinutes: 'min read',

    feedTitle: 'On the feed',
    feedLede: 'The lab also happens on Instagram: posts, reels and behind the scenes every week.',
    feedBio: 'Science, code and digital culture. Information beyond the obvious.',
    feedFollow: 'Follow on Instagram',
    feedHighlights: 'Profile highlights',
    feedFormats: [
      ['Reels', 'Science explained in under a minute.'],
      ['Carousels', 'Content to save and revisit later.'],
      ['Stories', 'Behind the scenes and first-hand news.'],
    ],

    manifesto: 'Manifesto',
    aboutLead: ['THE BYTE LAB is a space dedicated to connecting ', 'science', ', ', 'technology', ', ', 'programming', ' and ', 'digital culture', '.'],
    aboutBody: 'We explore ideas, translate discoveries and turn knowledge into accessible, engaging experiences.',
    aboutClose: 'Here, curiosity and technology meet',

    cxTitle: 'Get in touch',
    cxLede: 'The official channels of THE BYTE LAB.',
    soon: 'Coming soon',
    newsletter: 'Newsletter',
    nlSoon: 'Sign-ups not open yet',
    contact: 'Business contact',

    footerNav: 'Navigation',
    footerChannels: 'Channels',
    rights: 'All rights reserved.',
    privacy: 'This site does not collect personal data or use cookies.',
    backTop: 'Back to top ↑',
    soonSmall: '(soon)',
    footer: 'Footer',
    nlDesc: 'When THE BYTE LAB newsletter launches, you’ll be able to sign up here.',
    subscribe: 'Subscribe',
    filterBy: 'Filter by channel',
    all: 'All',
    pubSoon: 'Coming soon',
    openPost: 'Open post',
    noPosts: 'No posts in this channel yet.',
    aboutTitle: 'About THE BYTE LAB',
    firstThemes: 'First topics',
    noAddress: 'no official address yet',
    ytSoon: 'Channel coming soon',
  },

  es: {
    seoTitle: 'THE BYTE LAB — Where Code Meets Science',
    seoDesc: 'Ciencia, tecnología, programación y cultura digital. Secciones, contenidos en profundidad y proyectos de THE BYTE LAB.',
    skip: 'Saltar al contenido',
    home: 'Inicio',
    navLabel: 'Secciones',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    newTab: '(se abre en una pestaña nueva)',
    onInstagram: 'en Instagram',
    follow: 'Seguir',
    langLabel: 'Idioma',
    nav: { projetos: 'Proyectos', editorias: 'Secciones', discovery: 'Discovery', publicacoes: 'Feed', sobre: 'Manifiesto', 'conecte-se': 'Contacto' },

    heroIntro: 'Ciencia, tecnología, programación y cultura digital — y las herramientas que construimos en el camino.',
    heroExplore: 'Explorar secciones',
    nowKicker: 'Ahora en el lab',
    openProject: 'Abrir',
    playAnim: 'Reproducir animación',
    pauseAnim: 'Pausar animación',

    cqKicker: 'Lo próximo en el lab',
    cqTitle: 'Aprende a programar jugando.',
    cqDesc: 'Niveles cortos de Python, HTML, CSS y JavaScript, con vidas, monedas y progreso guardado. Un juego para empezar a programar sin miedo.',
    cqStatus: 'Lanzamiento próximamente',
    cqCta: 'Sigue el lanzamiento',
    cqPreview: 'Vista previa ilustrativa',
    cqWorld: 'Mundo 1 · Python',
    cqLesson: 'Lección 3 de 8',
    cqQuestion: '¿Qué muestra este código en pantalla?',
    cqAnswer: 'Olá, mundo!',
    cqCheck: 'Comprobar',

    edsTitle: 'Cinco universos.',
    edsLede: 'Una publicación, cinco frecuencias. Elige por dónde entrar.',
    seeIg: 'Ver en Instagram',
    seePosts: 'Ver publicaciones',
    access: 'Abrir',

    discLede: 'Cuando un post no alcanza, la conversación continúa aquí.',
    discKicker: 'Próximamente',
    discTitle: 'Contenidos en profundidad en camino.',
    discText: 'Guías, análisis y explicaciones que van más allá del post. Estos son los primeros temas de la lista:',
    discRead: 'Leer',
    discMinutes: 'min de lectura',

    feedTitle: 'En el feed',
    feedLede: 'El laboratorio también sucede en Instagram: posts, reels y detrás de escena cada semana.',
    feedBio: 'Ciencia, código y cultura digital. Información más allá de lo obvio.',
    feedFollow: 'Seguir en Instagram',
    feedHighlights: 'Destacados del perfil',
    feedFormats: [
      ['Reels', 'Ciencia explicada en menos de un minuto.'],
      ['Carruseles', 'Contenido para guardar y repasar después.'],
      ['Stories', 'Detrás de escena y novedades de primera mano.'],
    ],

    manifesto: 'Manifiesto',
    aboutLead: ['THE BYTE LAB es un espacio dedicado a conectar ', 'ciencia', ', ', 'tecnología', ', ', 'programación', ' y ', 'cultura digital', '.'],
    aboutBody: 'Exploramos ideas, traducimos descubrimientos y transformamos el conocimiento en experiencias accesibles e interesantes.',
    aboutClose: 'Aquí, la curiosidad y la tecnología se encuentran',

    cxTitle: 'Contacto',
    cxLede: 'Los canales oficiales de THE BYTE LAB.',
    soon: 'Próximamente',
    newsletter: 'Newsletter',
    nlSoon: 'Inscripciones aún no abiertas',
    contact: 'Contacto profesional',

    footerNav: 'Navegación',
    footerChannels: 'Canales',
    rights: 'Todos los derechos reservados.',
    privacy: 'Este sitio no recopila datos personales ni usa cookies.',
    backTop: 'Volver arriba ↑',
    soonSmall: '(próximamente)',
    footer: 'Pie de página',
    nlDesc: 'Cuando se lance la newsletter de THE BYTE LAB, la inscripción se hará aquí.',
    subscribe: 'Suscribirse',
    filterBy: 'Filtrar por sección',
    all: 'Todos',
    pubSoon: 'Publicación próximamente',
    openPost: 'Abrir post',
    noPosts: 'Aún no hay publicaciones en esta sección.',
    aboutTitle: 'Sobre THE BYTE LAB',
    firstThemes: 'Primeros temas',
    noAddress: 'aún sin dirección oficial',
    ytSoon: 'Canal por definir',
  },
} as const;

export type Dict = (typeof dict)['pt'];
export const t = (lang: Lang) => dict[lang] as unknown as Dict;

/* ---------- Conteúdo traduzido do site.ts ---------- */
export const editoriaText: Record<Lang, Record<string, { tagline: string }>> = {
  pt: {
    breaking: { tagline: 'O que acabou de acontecer na ciência e na tecnologia.' },
    science: { tagline: 'Química, física e os experimentos que explicam o mundo.' },
    code: { tagline: 'Programação na prática, de Python à inteligência artificial.' },
    data: { tagline: 'Números, gráficos e o que os dados realmente dizem.' },
    culture: { tagline: 'Memes, referências e a vida de quem vive de exatas.' },
  },
  en: {
    breaking: { tagline: 'What just happened in science and technology.' },
    science: { tagline: 'Chemistry, physics and the experiments that explain the world.' },
    code: { tagline: 'Hands-on programming, from Python to artificial intelligence.' },
    data: { tagline: 'Numbers, charts and what the data really says.' },
    culture: { tagline: 'Memes, references and life in STEM.' },
  },
  es: {
    breaking: { tagline: 'Lo que acaba de pasar en la ciencia y la tecnología.' },
    science: { tagline: 'Química, física y los experimentos que explican el mundo.' },
    code: { tagline: 'Programación en la práctica, de Python a la inteligencia artificial.' },
    data: { tagline: 'Números, gráficos y lo que los datos realmente dicen.' },
    culture: { tagline: 'Memes, referencias y la vida de quien estudia ciencias exactas.' },
  },
};

export const themeText: Record<Lang, string[]> = {
  pt: ['Química e catálise', 'Nanotecnologia', 'Python aplicado à química', 'Inteligência artificial', 'Visualização científica', 'Descobertas tecnológicas'],
  en: ['Chemistry and catalysis', 'Nanotechnology', 'Python for chemistry', 'Artificial intelligence', 'Scientific visualization', 'Tech discoveries'],
  es: ['Química y catálisis', 'Nanotecnología', 'Python aplicado a la química', 'Inteligencia artificial', 'Visualización científica', 'Descubrimientos tecnológicos'],
};

export const projectPitch: Record<Lang, Record<string, string>> = {
  pt: { moleculab: 'Explore moléculas em 3D e use ferramentas de química direto no navegador.' },
  en: { moleculab: 'Explore molecules in 3D and use chemistry tools right in your browser.' },
  es: { moleculab: 'Explora moléculas en 3D y usa herramientas de química directamente en el navegador.' },
};

export const mediaAlt: Record<Lang, { video: string; caption: string }> = {
  pt: { video: 'Modelo 3D da molécula de cafeína girando em loop', caption: 'Cafeína · C₈H₁₀N₄O₂' },
  en: { video: '3D model of a caffeine molecule rotating in a loop', caption: 'Caffeine · C₈H₁₀N₄O₂' },
  es: { video: 'Modelo 3D de la molécula de cafeína girando en bucle', caption: 'Cafeína · C₈H₁₀N₄O₂' },
};

export const highlightCaption: Record<Lang, string[]> = {
  pt: ['Conheça o projeto', 'Ciência e experimentos', 'Programação e projetos', 'Dados e análises', 'Notícias e descobertas', 'Memes e cultura digital'],
  en: ['Meet the project', 'Science and experiments', 'Code and projects', 'Data and analysis', 'News and discoveries', 'Memes and digital culture'],
  es: ['Conoce el proyecto', 'Ciencia y experimentos', 'Código y proyectos', 'Datos y análisis', 'Noticias y descubrimientos', 'Memes y cultura digital'],
};
