import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const urls = site ? ['/', '/en/', '/es/'].map((p) => new URL(p, site).href) : [];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls
    .map((u) => `<url><loc>${u}</loc></url>`)
    .join('')}</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
