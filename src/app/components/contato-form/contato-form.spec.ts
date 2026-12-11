import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ContatoForm, mascaraTelefone } from './contato-form';

describe('mascaraTelefone', () => {
  it('formata fixo e celular enquanto digita', () => {
    expect(mascaraTelefone('47')).toBe('(47');
    expect(mascaraTelefone('4733334444')).toBe('(47) 3333-4444');
    expect(mascaraTelefone('47999990000')).toBe('(47) 99999-0000');
    expect(mascaraTelefone('(47) 99999-00001234')).toBe('(47) 99999-0000');
  });
});

describe('ContatoForm', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContatoForm],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  function preencher(form: HTMLElement, campo: string, valor: string) {
    const el = form.querySelector<HTMLInputElement>('#' + campo)!;
    el.value = valor;
    el.dispatchEvent(new Event('input'));
  }

  it('não envia sem nome, e-mail e aceite', async () => {
    const fixture = TestBed.createComponent(ContatoForm);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    el.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    fixture.detectChanges();

    http.expectNone(() => true);
    expect(el.textContent).toContain('Informe seu nome.');
  });

  it('envia sem o aceite no corpo e mostra o sucesso', async () => {
    const fixture = TestBed.createComponent(ContatoForm);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    preencher(el, 'nome', 'Fulano');
    preencher(el, 'email', 'fulano@liga.com');
    preencher(el, 'telefone', '47999990000');
    el.querySelector<HTMLInputElement>('input[type=checkbox]')!.click();
    el.querySelector<HTMLButtonElement>('button[type=submit]')!.click();

    const req = http.expectOne((r) => r.url.endsWith('publico/contato-site'));
    expect(req.request.method).toBe('POST');
    expect(req.request.body.telefone).toBe('(47) 99999-0000');
    expect(req.request.body.aceite).toBeUndefined();
    req.flush(null);
    fixture.detectChanges();

    expect(el.textContent).toContain('Mensagem enviada!');
  });

  it('manda o produto escolhido na primeira linha da mensagem', async () => {
    const fixture = TestBed.createComponent(ContatoForm);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    preencher(el, 'nome', 'Fulano');
    preencher(el, 'email', 'fulano@prefeitura.sc.gov.br');
    const produto = el.querySelector<HTMLSelectElement>('#produto')!;
    produto.value = 'Controle de Cheias';
    produto.dispatchEvent(new Event('change'));
    preencher(el, 'mensagem', 'Queremos ver uma demonstração.');
    el.querySelector<HTMLInputElement>('input[type=checkbox]')!.click();
    el.querySelector<HTMLButtonElement>('button[type=submit]')!.click();

    const req = http.expectOne((r) => r.url.endsWith('publico/contato-site'));
    expect(req.request.body.mensagem).toBe(
      'Produto de interesse: Controle de Cheias\n\nQueremos ver uma demonstração.',
    );
    expect(req.request.body.produto).toBeUndefined();
    req.flush(null);
  });

  it('na página de um produto, não pergunta o produto e já manda o da página', async () => {
    const fixture = TestBed.createComponent(ContatoForm);
    fixture.componentRef.setInput('produto', 'Turma Plus');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('#produto')).toBeNull();

    preencher(el, 'nome', 'Fulano');
    preencher(el, 'email', 'fulano@time.com');
    el.querySelector<HTMLInputElement>('input[type=checkbox]')!.click();
    el.querySelector<HTMLButtonElement>('button[type=submit]')!.click();

    const req = http.expectOne((r) => r.url.endsWith('publico/contato-site'));
    expect(req.request.body.mensagem).toBe('Produto de interesse: Turma Plus');
    req.flush(null);
  });

  it('mostra a mensagem de erro do backend', async () => {
    const fixture = TestBed.createComponent(ContatoForm);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    preencher(el, 'nome', 'Fulano');
    preencher(el, 'email', 'fulano@liga.com');
    el.querySelector<HTMLInputElement>('input[type=checkbox]')!.click();
    el.querySelector<HTMLButtonElement>('button[type=submit]')!.click();

    http
      .expectOne((r) => r.url.endsWith('publico/contato-site'))
      .flush({ message: 'Muitos envios seguidos.' }, { status: 400, statusText: 'Bad Request' });
    fixture.detectChanges();

    expect(el.textContent).toContain('Muitos envios seguidos.');
  });
});
