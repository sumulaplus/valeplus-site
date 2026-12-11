import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { CONTATO, linkEmail, linkWhatsapp } from '../../contato.config';

@Component({
  selector: 'app-rodape',
  imports: [RouterLink],
  templateUrl: './rodape.html',
  styleUrl: './rodape.scss',
})
export class Rodape {
  protected readonly sumulaUrl = environment.sumulaUrl;
  protected readonly turmaUrl = environment.turmaUrl;
  protected readonly ano = new Date().getFullYear();
  protected readonly email = CONTATO.email;
  protected readonly linkEmail = linkEmail();
  protected readonly linkWhatsapp = linkWhatsapp();
}
