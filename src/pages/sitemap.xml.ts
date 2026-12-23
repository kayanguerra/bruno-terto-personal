import type { APIRoute } from 'astro';
import { caminho } from '../lib/caminho';

export const GET: APIRoute = ({ site: url }) => {
  const paginas = url ? [caminho(), caminho('privacidade/')].map((p) => `<url><loc>${new URL(p, url)}</loc></url>`) : [];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paginas.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
