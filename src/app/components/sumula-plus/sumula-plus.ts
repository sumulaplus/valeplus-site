import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContatoForm } from '../contato-form/contato-form';
import { CONTATO, linkEmail, linkWhatsapp } from '../../core/contato.config';

interface Item {
  icone: string;
  titulo: string;
  texto: string;
}

@Component({
  selector: 'app-sumula-plus',
  imports: [RouterLink, ContatoForm],
  templateUrl: './sumula-plus.html',
  styleUrl: './sumula-plus.scss',
})
/** Página do Súmula Plus (o mesmo conteúdo da home do www.sumulaplus.com) */
export class SumulaPlus {
  protected readonly email = CONTATO.email;
  protected readonly linkEmail = linkEmail('Súmula Plus');
  protected readonly linkWhatsapp = linkWhatsapp('Súmula Plus');

  protected readonly modalidades = [
    'Futebol de campo',
    'Futsal',
    'Fut7',
    'Vôlei',
    'Vôlei de praia',
    'Handebol',
    'Bocha',
  ];

  /** Ilustração do topo: dados fictícios */
  protected readonly classificacao = [
    { equipe: 'Esporte Clube Vale', pontos: 13, jogos: 5, saldo: '+9' },
    { equipe: 'Unidos do Bairro', pontos: 10, jogos: 5, saldo: '+4' },
    { equipe: 'Atlético Serra', pontos: 7, jogos: 5, saldo: '0' },
    { equipe: 'Real Ribeirão', pontos: 3, jogos: 5, saldo: '-6' },
  ];

  protected readonly problemas: Item[] = [
    {
      icone: 'table_view',
      titulo: 'Planilha para tudo',
      texto: 'Inscrições, tabela e artilharia espalhadas em arquivos que só uma pessoa entende.',
    },
    {
      icone: 'style',
      titulo: 'Cartão contado na mão',
      texto: 'Atleta suspenso que entra em campo porque ninguém somou os amarelos a tempo.',
    },
    {
      icone: 'phone_in_talk',
      titulo: 'Telefone tocando',
      texto: 'Dirigentes e torcida perguntando resultado, horário e classificação o tempo todo.',
    },
  ];

  protected readonly funcionalidades: Item[] = [
    {
      icone: 'how_to_reg',
      titulo: 'Inscrição online',
      texto:
        'Cada equipe recebe um link por e-mail e cadastra os próprios atletas, comissão técnica e escudo. Você só confere e aprova.',
    },
    {
      icone: 'account_tree',
      titulo: 'Tabela e chaveamento',
      texto:
        'Fases de grupos e mata-mata, sorteio de confrontos e cruzamento entre grupos, com o fluxo das fases sempre à vista.',
    },
    {
      icone: 'description',
      titulo: 'Súmula digital',
      texto:
        'Lance gols, cartões e faltas de cada jogo. A súmula sai pronta em PDF, com o modelo da sua competição.',
    },
    {
      icone: 'leaderboard',
      titulo: 'Classificação automática',
      texto:
        'Classificação, artilharia, defesa menos vazada e estatísticas de vôlei atualizadas a cada resultado lançado.',
    },
    {
      icone: 'gavel',
      titulo: 'Suspensões sem erro',
      texto:
        'Acúmulo de amarelos, vermelhos, julgamentos e absolvições calculados pelo sistema, com o histórico de cartões de cada atleta.',
    },
    {
      icone: 'public',
      titulo: 'Resultados para o público',
      texto:
        'Atletas, dirigentes e torcida acompanham jogos, resultados e classificação pelo celular, sem precisar de login.',
    },
    {
      icone: 'emoji_events',
      titulo: 'Várias competições',
      texto:
        'Organize competições, edições e categorias (por idade, por exemplo) no mesmo lugar, ano após ano.',
    },
    {
      icone: 'place',
      titulo: 'Locais e agenda',
      texto: 'Cadastre os locais dos jogos e monte a agenda da rodada sem conflito de horário.',
    },
    {
      icone: 'verified_user',
      titulo: 'Controle e segurança',
      texto:
        'Usuários com permissões diferentes e registro de quem alterou o quê. Os dados de cada organização ficam separados.',
    },
  ];

  protected readonly passos: Item[] = [
    {
      icone: 'add_circle',
      titulo: 'Cadastre a competição',
      texto: 'Crie a edição, as categorias e o formato das fases.',
    },
    {
      icone: 'groups',
      titulo: 'Abra as inscrições',
      texto: 'As equipes recebem o link e enviam atletas e documentos.',
    },
    {
      icone: 'sports_soccer',
      titulo: 'Lance os jogos',
      texto: 'Monte a tabela e registre os resultados e a súmula de cada partida.',
    },
    {
      icone: 'campaign',
      titulo: 'Todo mundo acompanha',
      texto: 'Classificação, artilharia e suspensões se atualizam sozinhas para o público.',
    },
  ];

  protected readonly publicos: Item[] = [
    {
      icone: 'shield',
      titulo: 'Ligas e associações',
      texto: 'Campeonatos amadores e regionais com várias categorias.',
    },
    {
      icone: 'account_balance',
      titulo: 'Prefeituras',
      texto: 'Secretarias e departamentos de esporte com campeonatos municipais.',
    },
    {
      icone: 'military_tech',
      titulo: 'Federações',
      texto: 'Competições oficiais com regras de suspensão e julgamento.',
    },
    {
      icone: 'event',
      titulo: 'Organizadores de torneios',
      texto: 'Copas, torneios de férias e eventos de fim de semana.',
    },
  ];

  protected readonly duvidas = [
    {
      pergunta: 'Preciso instalar alguma coisa?',
      resposta:
        'Não. O Súmula Plus funciona no navegador, no computador ou no celular. É só entrar com seu usuário.',
    },
    {
      pergunta: 'Quais modalidades o sistema atende?',
      resposta: 'Futebol de campo, futsal, fut7, vôlei, vôlei de praia, handebol e bocha.',
    },
    {
      pergunta: 'Quanto custa?',
      resposta:
        'O valor depende do tamanho e da quantidade das suas competições. Fale com a gente e enviamos uma proposta.',
    },
    {
      pergunta: 'O público precisa criar conta para ver os resultados?',
      resposta:
        'Não. Jogos, resultados e classificação ficam em um site público que qualquer pessoa abre pelo celular.',
    },
    {
      pergunta: 'Meus dados ficam misturados com os de outras organizações?',
      resposta:
        'Não. Cada organização tem uma área própria e separada, com seus usuários e permissões.',
    },
    {
      pergunta: 'Como eu começo?',
      resposta:
        'Mande uma mensagem pelo formulário abaixo. Entramos em contato, mostramos o sistema e criamos o acesso da sua organização.',
    },
    {
      pergunta: 'Já sou cliente. Onde eu entro?',
      resposta:
        'Em app.sumulaplus.com, com o seu usuário e senha. O link também fica no rodapé deste site.',
    },
  ];
}
