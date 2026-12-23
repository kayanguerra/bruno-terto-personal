import { previa } from '../content/site';
import { gruposDeServico } from '../content/servicos';
import { metodoValidado } from '../content/metodo';
import { galeria } from '../content/galeria';
import { temResultados } from '../content/resultados';

/** Seções que podem ir ao ar agora. O menu e a página usam a mesma lista. */
export const secoes = [
  { id: 'sobre', nome: 'Sobre', visivel: true },
  { id: 'servicos', nome: 'Serviços', visivel: gruposDeServico.length > 0 },
  { id: 'metodo', nome: 'Método', visivel: previa || metodoValidado },
  { id: 'resultados', nome: 'Resultados', visivel: previa || temResultados },
  { id: 'galeria', nome: 'Galeria', visivel: galeria.length > 0 },
].filter((s) => s.visivel);

export const mostra = (id: string) => secoes.some((s) => s.id === id);
