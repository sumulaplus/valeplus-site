import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ContatoSite } from '../model/contato-site';

@Injectable({ providedIn: 'root' })
export class ContatoSiteService {
  private http = inject(HttpClient);

  enviar(contato: ContatoSite): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}publico/contato-site`, contato);
  }
}
