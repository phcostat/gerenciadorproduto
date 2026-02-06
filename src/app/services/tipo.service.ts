import { Injectable } from '@angular/core';
import {Tipo} from '../model/tipo';
import {HttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class TipoService {

  private apiUrl = 'https://api-loja.odiloncorrea.com/tipos';

  constructor(private http: HttpClient) { }

  salvar(tipo: Tipo): Observable<Tipo> {
    if(tipo.id === 0){
      //criar novo tipo (POST)
      return this.http.post<Tipo>(this.apiUrl, tipo);
    }else{
      //atualizar tipo existente (PUT)
      return this.http.put<Tipo>('${this.apiUrl}/${tipo.id}', tipo);
    }
  }

  listar(): Observable<Tipo[]>{
    return this.http.get<Tipo[]>(this.apiUrl);
  }

  buscarPorId(id: number): Observable<Tipo>{
    return this.http.get<Tipo>('${this.apiUrl}/${id}');
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>('${this.apiUrl}/${id}');
  }
}
