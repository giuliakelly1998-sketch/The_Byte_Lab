import type { APIRoute } from 'astro';

// Sem domínio definitivo: bloqueia indexação. Com domínio: libera e aponta o sitemap.
export const GET: APIRoute = ({ site }) => {
  const body = site
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`
    : `# Site em desenvolvimento — indexação desativada até haver domínio definitivo.\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
