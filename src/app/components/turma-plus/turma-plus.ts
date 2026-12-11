import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContatoForm } from '../contato-form/contato-form';
import { VideoApresentacao } from '../video-apresentacao/video-apresentacao';
import { CONTATO, linkEmail, linkWhatsapp } from '../../core/contato.config';
import { environment } from '../../../environments/environment';

interface Item {
  icone: string;
  titulo: string;
  texto: string;
}

/**
 * Preços do Turma Plus. Precisam bater com TURMA_VALOR_MENSAL / TURMA_VALOR_ANUAL da gestão,
 * que é quem cobra de fato na página de compra.
 */
const VALOR_MENSAL = 9.9;
const VALOR_ANUAL = 99.9;

const real = (v: number) =>
  v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Página do Turma Plus: o que é, preço e link para a compra (turma.sumulaplus.com/comecar) */
@Component({
  selector: 'app-turma-plus',
  imports: [RouterLink, ContatoForm, VideoApresentacao],
  templateUrl: './turma-plus.html',
  styleUrl: './turma-plus.scss',
})
export class TurmaPlus {
  protected readonly email = CONTATO.email;
  protected readonly linkEmail = linkEmail('Turma Plus');
  protected readonly linkWhatsapp = linkWhatsapp('Turma Plus');
  protected readonly linkCompra = `${environment.turmaUrl}comecar`;

  protected readonly mensal = real(VALOR_MENSAL);
  protected readonly anual = real(VALOR_ANUAL);
  protected readonly economia = real(VALOR_MENSAL * 12 - VALOR_ANUAL);

  protected readonly recursos = [
    'Mensalidades',
    'Caixa',
    'Jogos',
    'Confirmados',
    'Artilharia',
    'Página do clube',
  ];

  /** Ilustração do topo: dados fictícios */
  protected readonly mensalidades = [
    { nome: 'Carlos Henrique', pago: true },
    { nome: 'Rafael Souza', pago: true },
    { nome: 'João Pedro', pago: false },
    { nome: 'Marcos Vinícius', pago: true },
  ];

  protected readonly funcionalidades: Item[] = [
    {
      icone: 'event_available',
      titulo: 'Mensalidades',
      texto:
        'Veja mês a mês quem já pagou e quem está devendo. Valor e meses cobrados do jeito da sua turma.',
    },
    {
      icone: 'point_of_sale',
      titulo: 'Caixa da turma',
      texto:
        'Entradas, despesas e saldo sempre em dia: a carne do churrasco, o aluguel da quadra, o uniforme novo.',
    },
    {
      icone: 'sports_soccer',
      titulo: 'Jogos e placar',
      texto:
        'Agenda de jogos com adversário, local e horário. Depois do jogo, o placar e quem fez os gols.',
    },
    {
      icone: 'how_to_reg',
      titulo: 'Confirmados',
      texto: 'Saiba antes do jogo quem vai: a lista de confirmados aparece para todo mundo.',
    },
    {
      icone: 'leaderboard',
      titulo: 'Artilharia',
      texto: 'Artilharia e saldo de gols da temporada calculados sozinhos, a cada resultado.',
    },
    {
      icone: 'public',
      titulo: 'Página do clube',
      texto:
        'Um endereço para mandar no grupo: jogos, resultados e artilharia, com os patrocinadores da turma. Nada de dinheiro aparece ali.',
    },
  ];

  protected readonly publicos: Item[] = [
    {
      icone: 'sports',
      titulo: 'Times amadores',
      texto: 'O futebol de sábado, o time de veteranos, a equipe da firma.',
    },
    {
      icone: 'schedule',
      titulo: 'Horários fixos',
      texto: 'A turma do futsal de quarta, do vôlei de terça, do basquete no ginásio.',
    },
    {
      icone: 'stadium',
      titulo: 'Quadras e ginásios',
      texto: 'Vários grupos no mesmo painel, cada um com o seu caixa separado.',
    },
  ];

  protected readonly duvidas = [
    {
      pergunta: 'Como eu assino?',
      resposta:
        'Escolha o plano na página de compra e pague por Pix ou cartão, pelo Mercado Pago. Assim que o pagamento é aprovado, o acesso chega no seu e-mail.',
    },
    {
      pergunta: 'Posso ter mais de um grupo?',
      resposta:
        'Pode. Um time com jogos e artilharia, um horário fixo de quadra, quantos precisar: cada grupo tem as suas mensalidades e o seu caixa.',
    },
    {
      pergunta: 'Todo mundo vê quem está devendo?',
      resposta:
        'Não. Mensalidades e caixa ficam só no painel de quem administra. A página do clube mostra só jogos, resultados e artilharia.',
    },
    {
      pergunta: 'Preciso instalar alguma coisa?',
      resposta: 'Não. O Turma Plus funciona no navegador do celular ou do computador.',
    },
  ];
}
