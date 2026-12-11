import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PRODUTOS } from '../../core/contato.config';
import { ContatoSiteService } from '../../services/contato-site.service';

export const UFS =
  'AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO'.split(' ');

const DICA_GERAL = 'Conte o que você precisa: qual produto, para quem, em que cidade...';
const DICAS: Record<string, string> = {
  'Súmula Plus': 'Quais competições você organiza? Quantas equipes, categorias...',
  'Turma Plus': 'Conte sobre a sua turma: time, horário de quadra, quantos participantes...',
};

/** (47) 99999-0000 enquanto digita */
export function mascaraTelefone(valor: string): string {
  const d = valor.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

@Component({
  selector: 'app-contato-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './contato-form.html',
  styleUrl: './contato-form.scss',
})
export class ContatoForm {
  private fb = inject(FormBuilder);
  private service = inject(ContatoSiteService);

  /** Produto da página (Súmula Plus, Turma Plus...): esconde a escolha do produto */
  readonly produto = input<string>();

  protected readonly produtos = PRODUTOS;
  protected readonly dicaMensagem = computed(() => DICAS[this.produto() ?? ''] ?? DICA_GERAL);
  protected readonly ufs = UFS;
  protected readonly enviando = signal(false);
  protected readonly enviado = signal(false);
  protected readonly erro = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    telefone: ['', Validators.pattern(/^\(\d{2}\) \d{4,5}-\d{4}$/)],
    organizacao: ['', Validators.maxLength(150)],
    cidade: ['', Validators.maxLength(100)],
    uf: [''],
    produto: [''],
    // 2000 no backend: sobra espaço para a linha do produto de interesse
    mensagem: ['', Validators.maxLength(1900)],
    aceite: [false, Validators.requiredTrue],
    // Honeypot: escondido de quem usa o site
    site: [''],
  });

  /** ?produto= do link "Quero saber mais" de um produto, na página inicial */
  private readonly produtoDoLink = toSignal(
    inject(ActivatedRoute).queryParamMap.pipe(map((q) => q.get('produto'))),
  );

  constructor() {
    effect(() => {
      const escolhido = this.produtoDoLink();
      if (escolhido && PRODUTOS.includes(escolhido) && !this.produto()) {
        this.form.controls.produto.setValue(escolhido);
      }
    });
  }

  invalido(campo: keyof typeof this.form.controls): boolean {
    const controle = this.form.controls[campo];
    return controle.invalid && (controle.touched || controle.dirty);
  }

  formatarTelefone(): void {
    const controle = this.form.controls.telefone;
    controle.setValue(mascaraTelefone(controle.value), { emitEvent: false });
  }

  enviar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { aceite, produto, mensagem, ...dados } = this.form.getRawValue();
    // O backend não tem campo de produto: vai na primeira linha da mensagem
    const interesse = this.produto() || produto;
    const contato = {
      ...dados,
      mensagem: interesse ? `Produto de interesse: ${interesse}\n\n${mensagem}`.trim() : mensagem,
    };
    this.enviando.set(true);
    this.erro.set(null);
    this.service.enviar(contato).subscribe({
      next: () => {
        this.enviando.set(false);
        this.enviado.set(true);
        this.form.reset();
      },
      error: (e: HttpErrorResponse) => {
        this.enviando.set(false);
        this.erro.set(
          e.status === 400 && e.error?.message
            ? e.error.message
            : 'Não foi possível enviar agora. Tente de novo em instantes.',
        );
      },
    });
  }

  novaMensagem(): void {
    this.enviado.set(false);
  }
}
