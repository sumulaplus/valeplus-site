/** Formulário "Fale conosco" (POST /publico/contato-site). */
export interface ContatoSite {
  nome: string;
  email: string;
  telefone?: string;
  organizacao?: string;
  cidade?: string;
  uf?: string;
  mensagem?: string;
  /** Honeypot: fica escondido; só robô preenche */
  site?: string;
}
