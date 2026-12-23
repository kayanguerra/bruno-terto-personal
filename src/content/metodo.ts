import dados from './dados/metodo.json';
import { lista } from '../lib/campos';

/** Sem a validação do Bruno, a seção não vai para o site público. */
export const metodoValidado = dados.validado === true;
export const etapas = lista(dados.etapas);
