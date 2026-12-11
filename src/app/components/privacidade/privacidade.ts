import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTATO } from '../../core/contato.config';

@Component({
  selector: 'app-privacidade',
  imports: [RouterLink],
  templateUrl: './privacidade.html',
  styleUrl: './privacidade.scss',
})
export class Privacidade {
  protected readonly email = CONTATO.email;
}
