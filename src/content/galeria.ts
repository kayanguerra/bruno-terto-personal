import dados from './dados/galeria.json';
import { lista } from '../lib/campos';

export const galeria = lista(dados.fotos);
export const categorias = [...new Set(galeria.map((g) => g.categoria))];
