import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { VisitaSiteService, lerOrigem } from './visita-site.service';

describe('VisitaSiteService', () => {
  let service: VisitaSiteService;
  let http: HttpTestingController;
  const enviados = () =>
    http.match(() => true).map((r) => `${r.request.body.pagina} ${r.request.body.evento}`);

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(VisitaSiteService);
    http = TestBed.inject(HttpTestingController);
  });

  it('não conta a página aberta sem gesto de pessoa (robô ou verificador de link)', () => {
    service.registrar('/', 'ABRIU');
    window.dispatchEvent(new Event('pointermove')); // evento criado por script não conta
    expect(enviados()).toEqual([]);
  });

  it('conta as páginas guardadas no primeiro gesto de pessoa', () => {
    service.registrar('/', 'ABRIU');
    service.registrar('/apresentacao', 'ABRIU');
    (service as any).aoGesto({ isTrusted: true });
    service.registrar('/', 'ABRIU');
    expect(enviados()).toEqual([
      '/valeplus ABRIU',
      '/valeplus/apresentacao ABRIU',
      '/valeplus ABRIU',
    ]);
  });

  it('lê a origem do ?c= e guarda para as próximas páginas', () => {
    sessionStorage.clear();
    history.replaceState(null, '', '/?c=Guaicara');
    expect(lerOrigem()).toBe('guaicara');
    history.replaceState(null, '', '/apresentacao');
    expect(lerOrigem()).toBe('guaicara');
    sessionStorage.clear();
    history.replaceState(null, '', '/?c=S%C3%A3o%20Manuel');
    expect(lerOrigem()).toBeNull();
    history.replaceState(null, '', '/');
  });

  it('o play já confirma que é pessoa, e a página aberta vai antes', () => {
    service.registrar('/apresentacao', 'ABRIU');
    service.registrar('/apresentacao', 'PLAY');
    expect(enviados()).toEqual(['/valeplus/apresentacao ABRIU', '/valeplus/apresentacao PLAY']);
  });
});
