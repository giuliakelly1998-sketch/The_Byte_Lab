import { defineConfig } from 'astro/config';
import { site } from './src/config/site.ts';

// Domínio definitivo: variável de ambiente SITE_URL (prioridade) ou site.url em src/config/site.ts.
// Sem domínio, o build funciona normalmente e o site sai marcado como "não indexar".
const siteUrl = (process.env.SITE_URL || site.url || '').trim().replace(/\/+$/, '');
if (siteUrl && !/^https:\/\/[^\s/]+\.[^\s/]+$/.test(siteUrl)) {
  throw new Error(`SITE_URL inválido: "${siteUrl}". Use o formato https://dominio.com`);
}

export default defineConfig({
  site: siteUrl || undefined,
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
  i18n: { defaultLocale: 'pt', locales: ['pt', 'en', 'es'], routing: { prefixDefaultLocale: false } },
});
