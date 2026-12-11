/**
 * Canais de contato comercial mostrados no site.
 * Campo vazio esconde o botão correspondente (o formulário sempre aparece).
 */
export const CONTATO = {
  /** Só dígitos, com 55 + DDD. Ex.: 5547999990000 */
  whatsapp: '5547999569597',
  email: 'contato@valeplustecnologia.com',
};

/** Produtos que o formulário e os botões de contato oferecem, na ordem do site */
export const PRODUTOS = ['Súmula Plus', 'Turma Plus', 'Controle de Cheias', 'Portal Turismo'];

/** WhatsApp com a mensagem já escrita; com o produto, ela já diz qual é */
export function linkWhatsapp(produto?: string): string | null {
  const mensagem = produto
    ? `Olá! Vim pelo site e quero conhecer o ${produto}.`
    : 'Olá! Vim pelo site da Vale Plus Tecnologia.';
  return CONTATO.whatsapp
    ? `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(mensagem)}`
    : null;
}

export function linkEmail(produto?: string): string | null {
  const assunto = produto ? `Quero conhecer o ${produto}` : 'Contato pelo site';
  return CONTATO.email ? `mailto:${CONTATO.email}?subject=${encodeURIComponent(assunto)}` : null;
}
