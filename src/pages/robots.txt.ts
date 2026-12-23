import type { APIRoute } from 'astro';
import { site } from '../content/site';
import { caminho } from '../lib/caminho';

export const GET: APIRoute = ({ site: url }) =>
  new Response(
    site.modoPrevia
      ? 'User-agent: *\nDisallow: /\n'
      : `User-agent: *\nAllow: /\n${url ? `Sitemap: ${new URL(caminho('sitemap.xml'), url)}\n` : ''}`,
  );
