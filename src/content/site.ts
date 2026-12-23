import geral from './dados/geral.json';
import sobre from './dados/sobre.json';
import contato from './dados/contato.json';
import { numeroWhatsapp, texto, textos, usuarioInstagram } from '../lib/campos';

/**
 * Lê os arquivos de `dados/`, que o Pages CMS edita, e padroniza os valores.
 * O que está vazio vira `null` ou `[]`: aparece como pendência na prévia
 * e some no site público.
 */
export const site = {
  modoPrevia: geral.modoPrevia !== false,
  nome: geral.nome,
  profissao: geral.profissao,
  frase: textos(geral.frase),
  apoio: geral.apoio,
  descricaoSeo: geral.descricaoSeo,
  abertura: { foto: geral.fotoAbertura, ilustrativa: geral.fotoAberturaIlustrativa },
  sobre: {
    foto: sobre.foto,
    ilustrativa: sobre.fotoIlustrativa,
    titulo: sobre.titulo,
    paragrafos: textos(sobre.paragrafos),
    textoAprovado: sobre.textoAprovado,
    cref: texto(sobre.cref),
    formacao: textos(sobre.formacao),
    certificacoes: textos(sobre.certificacoes),
    experiencia: texto(sobre.experiencia),
    especialidades: textos(sobre.especialidades),
  },
  contato: {
    whatsapp: numeroWhatsapp(contato.whatsapp),
    instagram: usuarioInstagram(contato.instagram),
    email: texto(contato.email),
    localizacao: texto(contato.localizacao),
    formularioEndpoint: texto(contato.formularioEndpoint),
  },
};

/** Mostra avisos de conteúdo pendente só na versão de aprovação. */
export const previa = site.modoPrevia;
