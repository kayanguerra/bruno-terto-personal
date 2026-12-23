/** O painel pode salvar um campo apagado como '', null ou nada. Aqui tudo vira null. */
export const texto = (v: unknown): string | null =>
  typeof v === 'string' && v.trim() ? v.trim() : null;

export const lista = <T>(v: T[] | null | undefined): T[] => v ?? [];

export const textos = (v: string[] | null | undefined): string[] =>
  lista(v).map(texto).filter((t) => t !== null);

/** Aceita "(11) 91234-5678" ou "+55 11..." e devolve "5511912345678". */
export function numeroWhatsapp(v: unknown): string | null {
  const n = (texto(v) ?? '').replace(/\D/g, '').replace(/^0+/, '');
  if (!n) return null;
  return n.length <= 11 ? `55${n}` : n;
}

/** Aceita "@perfil", "perfil" ou o link completo e devolve "perfil". */
export const usuarioInstagram = (v: unknown): string | null =>
  texto((texto(v) ?? '').replace(/^.*instagram\.com\//i, '').replace(/^@/, '').replace(/[/?#].*$/, ''));

export const paraId = (nome: string) =>
  nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
