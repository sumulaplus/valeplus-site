import { RenderMode, ServerRoute } from '@angular/ssr';

// Site todo gerado como HTML estático no build (bom para o Google e hospedagem simples)
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
