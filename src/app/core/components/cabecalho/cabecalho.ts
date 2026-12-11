import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';

/** Seções da página inicial, na ordem ("contato" não tem link, mas encerra "sobre") */
const SECOES = ['produtos', 'videos', 'sobre', 'contato'];

/** Páginas com formulário próprio: o "Fale conosco" fica nelas */
const PAGINAS_COM_CONTATO = ['/sumula-plus', '/turma-plus'];

/** Uma seção conta como atual quando o topo dela passa desta linha (abaixo do cabeçalho) */
const LINHA = 120;

@Component({
  selector: 'app-cabecalho',
  imports: [RouterLink],
  templateUrl: './cabecalho.html',
  styleUrl: './cabecalho.scss',
})
export class Cabecalho {
  private router = inject(Router);

  protected readonly menuAberto = signal(false);
  /** Seção da página inicial visível agora, para destacar o link do menu */
  protected readonly secaoAtual = signal<string | null>(null);
  /** Para onde vai o "Fale conosco": o formulário da página do produto ou o da inicial */
  protected readonly paginaAtual = signal('/');

  protected readonly links = [
    { fragmento: 'produtos', texto: 'Produtos' },
    { fragmento: 'videos', texto: 'Vídeos' },
    { fragmento: 'sobre', texto: 'Sobre nós' },
  ];

  constructor() {
    const destroyRef = inject(DestroyRef);

    const navegacao = this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((e) => {
        const pagina = e.urlAfterRedirects.split(/[?#]/)[0];
        this.paginaAtual.set(PAGINAS_COM_CONTATO.includes(pagina) ? pagina : '/');
        if (typeof window !== 'undefined') this.atualizarSecao();
      });
    destroyRef.onDestroy(() => navegacao.unsubscribe());

    // Só no navegador: no pré-render não há rolagem
    afterNextRender(() => {
      // Cálculo leve (4 elementos): roda direto a cada rolagem
      const aoRolar = () => this.atualizarSecao();
      window.addEventListener('scroll', aoRolar, { passive: true });
      window.addEventListener('resize', aoRolar, { passive: true });
      this.atualizarSecao();

      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', aoRolar);
        window.removeEventListener('resize', aoRolar);
      });
    });
  }

  private atualizarSecao(): void {
    // As seções só existem na página inicial
    if (this.router.url.split(/[?#]/)[0] !== '/') {
      this.secaoAtual.set(null);
      return;
    }
    let atual: string | null = null;
    for (const id of SECOES) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= LINHA) atual = id;
    }
    // No fim da página a última seção pode não chegar à linha
    const noFim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (noFim && document.getElementById('contato')) atual = 'contato';
    this.secaoAtual.set(atual);
  }

  alternarMenu(): void {
    this.menuAberto.update((aberto) => !aberto);
  }

  fecharMenu(): void {
    this.menuAberto.set(false);
  }
}
