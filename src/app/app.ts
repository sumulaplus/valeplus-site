import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Cabecalho } from './core/components/cabecalho/cabecalho';
import { Rodape } from './core/components/rodape/rodape';
import { VisitaSiteService } from './services/visita-site.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Cabecalho, Rodape],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  constructor() {
    const visitas = inject(VisitaSiteService);
    let ultima = '';
    // Conta cada página aberta (rolar até #contato na mesma página não conta de novo)
    inject(Router)
      .events.pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((e) => {
        const pagina = e.urlAfterRedirects.split(/[?#]/)[0] || '/';
        if (pagina === ultima) return;
        ultima = pagina;
        visitas.registrar(pagina, 'ABRIU');
      });
  }
}
