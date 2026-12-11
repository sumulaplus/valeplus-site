import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { linkWhatsapp } from '../../core/contato.config';
import { VideoApresentacao } from '../video-apresentacao/video-apresentacao';

/**
 * Página do vídeo do Súmula Plus, mandada por e-mail e WhatsApp (/apresentacao). Mesmo caminho do
 * www.sumulaplus.com, para facilitar o redirecionamento quando aquele site sair do ar.
 */
@Component({
  selector: 'app-apresentacao',
  imports: [RouterLink, VideoApresentacao],
  templateUrl: './apresentacao.html',
  styleUrl: './apresentacao.scss',
})
export class Apresentacao {
  protected readonly whatsapp = linkWhatsapp('Súmula Plus');

  protected readonly destaques = [
    { icone: 'how_to_reg', texto: 'Inscrição online feita pelas próprias equipes' },
    { icone: 'account_tree', texto: 'Tabela e agenda de jogos geradas pelo sistema' },
    { icone: 'phone_android', texto: 'Súmula digital no celular do mesário' },
    { icone: 'live_tv', texto: 'Resultado ao vivo no site para o público' },
    { icone: 'leaderboard', texto: 'Classificação e suspensões automáticas' },
  ];
}
