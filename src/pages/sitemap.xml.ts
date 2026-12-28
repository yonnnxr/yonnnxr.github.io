import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const pages = { 'pt-BR': new URL('/', site).href, en: new URL('/en/', site).href };
  const links = [...Object.entries(pages), ['x-default', pages['pt-BR']]].map(([lang, url]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${url}"/>`).join('');
  const urls = Object.values(pages).map((url) => `<url><loc>${url}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>${links}</url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
