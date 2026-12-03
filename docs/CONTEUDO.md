# Como atualizar o conteúdo

Edite apenas `src/config/site.ts` e rode `npm run build` (ou faça push — o Cloudflare publica sozinho).

## Convenções
| Campo | Significado |
|---|---|
| `href: null` | destino ainda não existe → o site mostra "Em breve" sem link |
| `demo: true` | conteúdo demonstrativo → aparece só em `npm run dev`, nunca no build publicado |
| `image: null` | usa a composição SVG gerada por código |
| lista vazia | a seção mostra um estado vazio, sem conteúdo simulado |

## Redes e contato
Contato profissional ativo: `mailto:thebytelab0@gmail.com`. GitHub ativo: `https://github.com/giuliakelly1998-sketch`.

## Destaques do Instagram
Lista `highlights` em `site.ts` (START, SCIENCE, CODE, DATA, NEWS, CULTURE). Preencha `href` com o link de cada destaque para torná-los clicáveis.

`social.youtube.href`, `social.github.href`, `social.contact.href` (use `mailto:...`).
Ao preencher, o item vira link automaticamente no "Conecte-se", no rodapé e no SEO (sameAs).

## Editorias
Se uma editoria ganhar página própria, preencha `href`. Enquanto for `null`, o botão
leva às publicações filtradas daquela editoria (se houver posts cadastrados) ou ao perfil no Instagram.

## Domínio
Ver README → "Publicar". Sem domínio, o site sai como `noindex`.

## BYTE Discovery
A lista começa vazia (a seção mostra "Em preparação" com os temas previstos em `discoveryThemes`). Cada item: `editoria`, `category`, `title`, `summary`,
`readingMinutes` (ou `null`), `image` (`/images/discovery/arquivo.webp`), `href`, `demo: false`.
Marque um item com `featured: true` para o destaque grande.

## Projetos (MOLECULAB)
Hoje exibe: descrição, status "Em desenvolvimento" e tecnologias informadas pela autora.
Link público: `https://moleculab.pages.dev/#/`. Campos vazios simplesmente não aparecem.
`media` aceita imagem (`type: 'image'`) ou vídeo (`type: 'video'`, mp4/webm em /public/images/projetos).
Para um novo projeto, adicione outro objeto à lista `projects`.

## Publicações do Instagram
Atualização manual: copie o link do post (⋯ → Copiar link) em `href`, salve a imagem em
`/public/images/posts/` e defina `demo: false`.

Integração futura com a API oficial (Instagram Graph API, conta profissional): basta gerar o
array `posts` no build (ex.: um script que consulta a API e escreve um JSON lido por `site.ts`).
Os componentes não precisam mudar. O token deve ficar em variável de ambiente, nunca no código.

## Newsletter
Defina `newsletter.enabled = true` e `newsletter.href` com a página de inscrição do provedor.
Ao começar a coletar e-mails, publique uma política de privacidade e informe o link em `site.privacyPolicy`.
