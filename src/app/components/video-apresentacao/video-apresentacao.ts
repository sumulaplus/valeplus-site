import { Component, inject, input } from '@angular/core';
import { VisitaSiteService } from '../../services/visita-site.service';

/**
 * Vídeo de apresentação de um produto (arquivos em public/videos). O primeiro play da visita
 * conta no contador do site como "PLAY" da página informada.
 */
@Component({
  selector: 'app-video-apresentacao',
  template: `
    <div class="cartao video">
      <video controls playsinline preload="none" [poster]="capa()" (play)="aoTocar()">
        <source [src]="video()" type="video/mp4" />
        Seu navegador não reproduz vídeos.
        <a [href]="video()">Baixe o vídeo aqui</a>.
      </video>
    </div>
  `,
  styles: `
    .video {
      overflow: hidden;
      background: var(--tinta);
      box-shadow: 0 18px 40px rgba(11, 22, 48, 0.12);
    }

    video {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 9;
      background: var(--tinta);
    }
  `,
})
export class VideoApresentacao {
  private visitas = inject(VisitaSiteService);
  private assistiu = false;

  /** Ex.: /videos/sumulaplus-apresentacao.mp4 */
  readonly video = input.required<string>();
  readonly capa = input.required<string>();
  /** Página registrada no play (ex.: /apresentacao, /turma-plus) */
  readonly pagina = input.required<string>();

  /** Primeiro play nesta visita (pausar e voltar não conta de novo) */
  protected aoTocar() {
    if (this.assistiu) return;
    this.assistiu = true;
    this.visitas.registrar(this.pagina(), 'PLAY');
  }
}
