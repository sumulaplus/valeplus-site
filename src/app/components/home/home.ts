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

interface Produto {
  nome: string;
  /** Logo em public/produtos; sem logo, mostra o ícone */
  logo?: string;
  /** Logo claro (o do Súmula): ganha fundo e borda para não sumir no cartão branco */
  logoClaro?: boolean;
  icone: string;
  publico: string;
  texto: string;
  recursos: string[];
  /** Página do produto neste site */
  pagina?: string;
  /** Link de fora (assinar, ver funcionando) */
  externo?: { texto: string; url: string };
}

/** Página inicial da Vale Plus Tecnologia: a empresa e os produtos */
@Component({
  selector: 'app-home',
  imports: [RouterLink, ContatoForm, VideoApresentacao],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly email = CONTATO.email;
  protected readonly linkEmail = linkEmail();
  protected readonly linkWhatsapp = linkWhatsapp();

  protected readonly produtos: Produto[] = [
    {
      nome: 'Súmula Plus',
      logo: 'produtos/sumula-plus.png',
      logoClaro: true,
      icone: 'emoji_events',
      publico: 'Prefeituras, ligas e federações',
      texto:
        'Gestão completa de campeonatos esportivos: da inscrição das equipes à classificação, com súmula digital e resultado ao vivo para o público.',
      recursos: ['Inscrição online', 'Súmula digital', 'Classificação automática', 'Suspensões'],
      pagina: '/sumula-plus',
    },
    {
      nome: 'Turma Plus',
      logo: 'produtos/turma-plus.svg',
      icone: 'groups',
      publico: 'Times amadores e turmas de quadra',
      texto:
        'Mensalidades, caixa e jogos da sua turma num painel só, com uma página do clube para todo mundo acompanhar placar e artilharia.',
      recursos: ['Mensalidades', 'Caixa', 'Jogos e artilharia', 'Página do clube'],
      pagina: '/turma-plus',
      externo: { texto: 'Assinar', url: `${environment.turmaUrl}comecar` },
    },
    {
      nome: 'Controle de Cheias',
      icone: 'water',
      publico: 'Municípios e Defesa Civil',
      texto:
        'Nível dos rios e das barragens em tempo real, previsão, histórico e alertas para a população, num site público do município e num painel para a Defesa Civil.',
      recursos: ['Nível dos rios', 'Barragens', 'Alertas', 'Simulador de cheia'],
    },
    {
      nome: 'Portal Turismo',
      icone: 'travel_explore',
      publico: 'Secretarias de turismo',
      texto:
        'Portal de turismo do município: atrativos, hospedagem, gastronomia, eventos e notícias, em vários idiomas, com acessibilidade e gerenciado pela própria prefeitura.',
      recursos: ['Atrativos e hospedagem', 'Eventos', 'Vários idiomas', 'Acessibilidade'],
    },
  ];

  protected readonly diferenciais: Item[] = [
    {
      icone: 'cloud_done',
      titulo: 'Na nuvem, sem instalar',
      texto:
        'Tudo funciona no navegador, no computador ou no celular. As atualizações chegam sozinhas.',
    },
    {
      icone: 'support_agent',
      titulo: 'Suporte de perto',
      texto: 'Você fala direto com quem desenvolve o sistema, por WhatsApp ou e-mail.',
    },
    {
      icone: 'tune',
      titulo: 'Do seu jeito',
      texto:
        'Regras, regulamentos e configurações se ajustam à realidade de cada cliente, sem gambiarra.',
    },
    {
      icone: 'verified_user',
      titulo: 'Dados separados e seguros',
      texto:
        'Cada cliente tem a sua área, com usuários, permissões e registro de quem alterou o quê.',
    },
  ];
}
