import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { site } from '../content/site';
import { nomeDoArquivo } from '../lib/fotos';

/** Imagem de compartilhamento (WhatsApp, redes): segue a foto da abertura. */
export const GET: APIRoute = async () => {
  const fundo = await sharp(`src/assets/fotos/${nomeDoArquivo(site.abertura.foto)}`)
    .rotate()
    .resize(840, 630, { fit: 'cover', position: 'top' })
    .grayscale()
    .toBuffer();
  const sombra = Buffer.from(
    `<svg width="1200" height="630"><defs><linearGradient id="g"><stop offset=".3" stop-color="#080808"/><stop offset=".7" stop-color="#080808" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`,
  );
  const logo = await sharp('src/assets/logo/logo-amarela.png').resize({ width: 500 }).toBuffer();
  const imagem = await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#080808' } })
    .composite([
      { input: fundo, left: 360, top: 0 },
      { input: sombra, left: 0, top: 0 },
      { input: logo, left: 60, top: 136 },
    ])
    .jpeg({ quality: 84 })
    .toBuffer();
  return new Response(new Uint8Array(imagem), { headers: { 'Content-Type': 'image/jpeg' } });
};
