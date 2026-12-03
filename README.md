# THE BYTE LAB — site oficial

Landing page editorial do **THE BYTE LAB** (`@thebyte.lab`): destino do link da bio do Instagram.

## Stack
- **Astro 7** (saída 100% estática: HTML pronto para SEO, sem servidor)
- CSS próprio com tokens da marca (sem framework de UI)
- JavaScript nativo (~4 KB) para menu, filtros, navegação ativa, animações e o modelo 3D do hero
- Fontes auto-hospedadas via Fontsource: Space Grotesk, Inter, JetBrains Mono

## Rodar localmente
```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera /dist
npm run preview   # serve o build de produção
```
Requer Node 20+.

## Onde editar o conteúdo
**Tudo fica em `src/config/site.ts`**: domínio, textos, redes sociais, editorias, BYTE Discovery,
projetos, publicações e newsletter. Nenhuma URL está espalhada pelos componentes.
Veja `docs/CONTEUDO.md` para o passo a passo.

## Estado atual: em desenvolvimento
Nenhum domínio definitivo está configurado. Nesse estado o build:
- marca todas as páginas com `noindex, nofollow` e o `robots.txt` bloqueia buscadores;
- não gera canonical, `og:url`, `og:image` nem URLs no sitemap (nenhum domínio é inventado).

## Publicar (Cloudflare Pages — recomendado)
1. Suba esta pasta para um repositório no GitHub.
2. Cloudflare → Workers & Pages → Create → Pages → conectar o repositório.
3. Framework preset: **Astro** · Build command: `npm run build` · Output: `dist` · Node 20+.
4. Para testar antes do lançamento, use o endereço `*.pages.dev` que o Cloudflare gera — o site
   continua com `noindex` enquanto não houver domínio definitivo.
5. **No lançamento**: em Settings → Variables, crie `SITE_URL=https://seudominio.com.br`
   (ou preencha `site.url` em `src/config/site.ts`) e faça um novo deploy. Isso ativa
   indexação, canonical, Open Graph com imagem e sitemap.
6. Só então coloque o link na bio do @thebyte.lab e teste a prévia do link
   (ex.: Facebook Sharing Debugger) para conferir título, descrição e imagem.

O build falha de propósito se `SITE_URL` não estiver no formato `https://dominio`.
Também funciona em Netlify, Vercel ou GitHub Pages (é só servir a pasta `dist`).

## Estrutura
```
src/
  config/site.ts            ← conteúdo e links (único arquivo a editar)
  layouts/Layout.astro      ← <head>, SEO, Open Graph, JSON-LD
  components/
    Header.astro, Footer.astro
    Wordmark.astro          ← wordmark oficial vetorizado
    SmartLink.astro         ← link real ou estado "em breve" (nunca link falso)
    visuals/Visual.astro    ← composições SVG geradas por código (capas provisórias)
    sections/               ← Hero, Editorias, Discovery, Projetos, Publicacoes, Sobre, Conecte
  scripts/main.ts           ← interações
  styles/global.css         ← tokens, tipografia, botões, selos
  pages/index.astro, 404.astro
src/pages/robots.txt.ts, sitemap.xml.ts ← gerados conforme o domínio
public/
  brand/thebyte-wordmark.svg, favicon.svg, ícones, og-image.png
  images/<categoria>/       ← imagens reais entram aqui
docs/
  CONTEUDO.md, ASSETS.md
```
