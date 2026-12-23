// Lista o que falta antes de publicar. Uso: npm run pendencias
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const carregar = (arquivo) => vite.ssrLoadModule(`/src/content/${arquivo}.ts`);
const { site } = await carregar('site');
const { semConfirmacao: aConfirmar } = await carregar('servicos');
const { metodoValidado } = await carregar('metodo');
const { temResultados } = await carregar('resultados');
const { galeria } = await carregar('galeria');
await vite.close();

const { sobre, contato } = site;
const semCanal = !contato.whatsapp && !contato.formularioEndpoint;
const itens = [
  [semCanal, 'BLOQUEIA', 'Sem WhatsApp nem formulário ativo: ninguém consegue falar com o Bruno'],
  [!sobre.cref, 'BLOQUEIA', 'CREF não informado (Resolução CONFEF 617/2026, art. 61)'],
  [aConfirmar > 0, 'BLOQUEIA', `${aConfirmar} serviços sem confirmação`],
  [!sobre.textoAprovado, 'BLOQUEIA', 'Texto do "Sobre" não aprovado'],
  [!process.env.SITE_URL, 'BLOQUEIA', 'SITE_URL não definida (canonical, sitemap, compartilhamento)'],
  [!metodoValidado, 'esconde', 'Método não validado: a seção não aparece'],
  [!temResultados, 'esconde', 'Nenhum resultado real: a seção não aparece'],
  [!sobre.formacao.length, 'esconde', 'Formação vazia'],
  [!contato.instagram, 'esconde', 'Instagram vazio'],
  [!contato.localizacao, 'esconde', 'Local de atendimento vazio'],
  [galeria.some((g) => g.ilustrativa), 'troque', 'A galeria ainda usa fotos ilustrativas'],
].filter(([falta]) => falta);

console.log(itens.length ? '\nAntes de publicar:\n' : '\nNada pendente.');
for (const [, nivel, texto] of itens) console.log(`  ${nivel.padEnd(9)} ${texto}`);
console.log(`\nmodoPrevia está ${site.modoPrevia ? 'LIGADO (site fora do Google)' : 'desligado (site público)'}.\n`);
if (itens.some(([, n]) => n === 'BLOQUEIA')) process.exitCode = 1;
