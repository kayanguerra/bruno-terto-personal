import type { ImageMetadata } from 'astro';

const arquivos = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/fotos/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

const PASTA = '../assets/fotos/';
const porCaminho = new Map(
  Object.entries(arquivos).map(([c, m]) => [c.slice(PASTA.length).normalize('NFC'), m.default]),
);

/** "/fotos/nome.jpg", como o painel salva, vira "nome.jpg". */
export const nomeDoArquivo = (caminho: string) => caminho.replace(/^\/?fotos\//, '').normalize('NFC');

/** Recebe o caminho salvo pelo painel ("/fotos/nome.jpg") e devolve a imagem otimizável. */
export function foto(caminho: string): ImageMetadata {
  const nome = nomeDoArquivo(caminho);
  const achada = porCaminho.get(nome);
  if (!achada) throw new Error(`A foto "${nome}" não existe em src/assets/fotos. Escolha outra no painel.`);
  return achada;
}
