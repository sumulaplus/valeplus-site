import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { SumulaPlus } from './components/sumula-plus/sumula-plus';
import { TurmaPlus } from './components/turma-plus/turma-plus';
import { Privacidade } from './components/privacidade/privacidade';
import { Apresentacao } from './components/apresentacao/apresentacao';

const MARCA = 'Vale Plus Tecnologia';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  {
    path: 'sumula-plus',
    component: SumulaPlus,
    title: `Súmula Plus: gestão de campeonatos esportivos | ${MARCA}`,
  },
  {
    path: 'turma-plus',
    component: TurmaPlus,
    title: `Turma Plus: mensalidades, caixa e jogos da sua turma | ${MARCA}`,
  },
  // Vídeo do Súmula Plus: o mesmo caminho do www.sumulaplus.com
  {
    path: 'apresentacao',
    component: Apresentacao,
    title: `Conheça o Súmula Plus em 2 minutos | ${MARCA}`,
  },
  {
    path: 'privacidade',
    component: Privacidade,
    title: `Política de privacidade | ${MARCA}`,
  },
  { path: '**', redirectTo: '' },
];
