import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';

export type EventoVisita = 'ABRIU' | 'PLAY';

/**
 * Gestos de pessoa. Verificadores de link (o do Outlook, por exemplo) e robôs abrem a página
 * num navegador comum, mas não mexem o mouse, não tocam na tela nem digitam.
 * "scroll" fica de fora porque o próprio site rola sozinho até #contato.
 */
/**
 * A gestão recebe também as visitas do www.sumulaplus.com, no mesmo formato: as deste site vão
 * com o prefixo ("/valeplus", "/valeplus/turma-plus") para não se misturarem.
 */
export const PREFIXO_PAGINA = '/valeplus';

const GESTOS = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'keydown'] as const;

/**
 * Contador de visitas (POST /publico/visita-site na gestão): página aberta e play no vídeo.
 * Só no navegador (nunca na pré-renderização) e sem mostrar erro: se falhar, o site segue igual.
 * Só conta depois do primeiro gesto de pessoa (ou do play): até lá as visitas ficam guardadas.
 */
@Injectable({ providedIn: 'root' })
export class VisitaSiteService {
  private http = inject(HttpClient);
  private navegador = isPlatformBrowser(inject(PLATFORM_ID));
  private humano = false;
  private pendentes: { pagina: string; evento: EventoVisita }[] = [];
  private readonly aoGesto = (e: Event) => {
    if (e.isTrusted) this.confirmarHumano();
  };

  /** "?c=" do link do e-mail de prospecção (ex.: "guaicara"), mantido nas outras páginas da visita */
  private origem: string | null = null;

  constructor() {
    if (!this.navegador) return;
    this.origem = lerOrigem();
    for (const g of GESTOS) window.addEventListener(g, this.aoGesto, { passive: true });
  }

  registrar(pagina: string, evento: EventoVisita): void {
    if (!this.navegador) return;
    if (!this.humano) {
      this.pendentes.push({ pagina, evento });
      // Dar play já é gesto de pessoa
      if (evento === 'PLAY') this.confirmarHumano();
      return;
    }
    this.enviar(pagina, evento);
  }

  private confirmarHumano(): void {
    if (this.humano) return;
    this.humano = true;
    for (const g of GESTOS) window.removeEventListener(g, this.aoGesto);
    // Na ordem em que aconteceram: a página aberta antes do play
    for (const v of this.pendentes.splice(0)) this.enviar(v.pagina, v.evento);
  }

  private enviar(pagina: string, evento: EventoVisita): void {
    this.http
      .post<void>(`${environment.apiUrl}publico/visita-site`, {
        pagina: PREFIXO_PAGINA + (pagina === '/' ? '' : pagina),
        evento,
        origem: this.origem,
      })
      .subscribe({ error: () => {} });
  }
}

const CHAVE_ORIGEM = 'vp-origem';

/**
 * Origem da visita: o "?c=" da URL de entrada. Fica na sessão do navegador para valer também
 * nas páginas abertas depois (a navegação interna perde o "?c=").
 */
export function lerOrigem(): string | null {
  try {
    const c = new URLSearchParams(window.location.search).get('c')?.trim().toLowerCase() ?? '';
    if (/^[a-z0-9-]{1,60}$/.test(c)) {
      sessionStorage.setItem(CHAVE_ORIGEM, c);
      return c;
    }
    return sessionStorage.getItem(CHAVE_ORIGEM);
  } catch {
    return null; // sessionStorage bloqueado: segue sem origem
  }
}
