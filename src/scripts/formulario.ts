/**
 * Formulário de contato. Ordem de entrega:
 *  1. formularioEndpoint configurado: envia por POST (JSON);
 *  2. só WhatsApp configurado: abre a conversa com a mensagem pronta;
 *  3. nada configurado: avisa que o envio está desligado, sem fingir sucesso.
 */
const form = document.querySelector<HTMLFormElement>('[data-form]')!;
const retorno = form.querySelector<HTMLElement>('[data-retorno]')!;
const botao = form.querySelector<HTMLButtonElement>('[type=submit]')!;
const { endpoint, whatsapp } = form.dataset;

// "Tenho interesse" nos cartões já marca a opção no formulário.
document.querySelectorAll<HTMLElement>('[data-interesse]').forEach((a) =>
  a.addEventListener('click', () => {
    const opcao = form.querySelector<HTMLInputElement>(`[data-servico="${a.dataset.interesse}"]`);
    if (opcao) opcao.checked = true;
  }),
);

document.querySelector('[data-sem-whats]')?.addEventListener('click', () => {
  document.querySelector('[data-aviso-whats]')!.textContent =
    'O número do Bruno ainda não foi cadastrado. Assim que for, este botão abre a conversa.';
});

const regras: Record<string, (c: HTMLInputElement) => string> = {
  nome: (c) => (c.value.trim().length < 2 ? 'Escreva o seu nome.' : ''),
  telefone: (c) => {
    const n = c.value.replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '');
    return n.length === 10 || n.length === 11 ? '' : 'Escreva o número com DDD, como 11 91234-5678.';
  },
  aceite: (c) => (c.checked ? '' : 'Marque a caixa para enviarmos o seu contato.'),
};
const validar = (id: string) => {
  const campo = form.querySelector<HTMLInputElement>(`#${id}`)!;
  const erro = regras[id](campo);
  campo.setAttribute('aria-invalid', String(!!erro));
  form.querySelector(`#${id}-erro`)!.textContent = erro;
  return erro ? campo : null;
};
for (const id of Object.keys(regras)) {
  form.querySelector(`#${id}`)!.addEventListener('input', (e) => {
    if ((e.target as Element).getAttribute('aria-invalid') === 'true') validar(id);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  retorno.textContent = '';
  const erros = Object.keys(regras).map(validar).filter((c) => c !== null);
  if (erros.length) return erros[0].focus();

  const d = new FormData(form);
  if (d.get('_gotcha')) return;
  const dados = {
    nome: String(d.get('nome')).trim(),
    telefone: String(d.get('telefone')).trim(),
    interesse: d.getAll('interesse').join(', '),
    mensagem: String(d.get('mensagem')).trim(),
  };

  if (endpoint) {
    botao.disabled = true;
    retorno.textContent = 'Enviando…';
    try {
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(dados),
      });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      retorno.textContent = 'Mensagem enviada. O Bruno responde pelo WhatsApp que você informou.';
    } catch {
      retorno.textContent = 'A mensagem não foi enviada. Confira a sua conexão e tente de novo; o que você escreveu continua aqui.';
    } finally {
      botao.disabled = false;
    }
    return;
  }

  if (whatsapp) {
    const texto = [
      `Olá, Bruno! Meu nome é ${dados.nome}.`,
      dados.interesse && `Tenho interesse em: ${dados.interesse}.`,
      dados.mensagem,
      `Meu número: ${dados.telefone}`,
    ].filter(Boolean).join('\n');
    retorno.textContent = 'Abrindo o WhatsApp. Toque em enviar por lá para concluir.';
    location.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(texto)}`;
    return;
  }

  retorno.textContent = 'Tudo preenchido certo, mas nada foi enviado: falta cadastrar o WhatsApp do Bruno para ativar o envio.';
});
