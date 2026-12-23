import dados from './dados/resultados.json';
import { lista } from '../lib/campos';

interface Real { aluno: string; autorizado: boolean }
interface Comparacao extends Real { antes: string; depois: string; periodo: string }
interface Evolucao extends Real { medida: string; antes: string; depois: string; periodo: string }
interface Depoimento extends Real { texto: string }
interface Historia extends Real { titulo: string; texto: string }

/** Só é publicado o que tem autorização por escrito do aluno. */
const autorizados = <T extends Real>(itens: unknown) =>
  lista(itens as T[]).filter((i) => i.autorizado === true);

export const comparacoes = autorizados<Comparacao>(dados.comparacoes);
export const evolucoes = autorizados<Evolucao>(dados.evolucoes);
export const depoimentos = autorizados<Depoimento>(dados.depoimentos);
export const historias = autorizados<Historia>(dados.historias);

export const temResultados =
  comparacoes.length + evolucoes.length + depoimentos.length + historias.length > 0;
