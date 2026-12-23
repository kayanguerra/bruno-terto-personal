import dados from './dados/servicos.json';
import { lista, paraId } from '../lib/campos';
import { previa } from './site';

const todos = lista(dados.servicos).map((s) => ({ ...s, id: paraId(s.nome) }));
export type Servico = (typeof todos)[number];

export const semConfirmacao = todos.filter((s) => !s.confirmado).length;

/** No site público, só entra serviço confirmado. */
export const gruposDeServico = ['Formato', 'Objetivo']
  .map((titulo) => ({
    titulo,
    lista: todos.filter((s) => s.grupo === titulo && (previa || s.confirmado)),
  }))
  .filter((g) => g.lista.length > 0);
