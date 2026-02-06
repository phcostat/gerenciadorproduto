import { Injectable } from '@angular/core';
import { Produto } from '../model/produto';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private apiUrl = 'https://api-loja.odiloncorrea.com/tipos';

  constructor(private http: HttpClient) { }

  salvar(produto: Produto): Observable<Produto> {
    if (produto.id === 0) {
      //criar novo produto (POST)
      return this.http.post<Produto>(this.apiUrl, produto);
    } else {
      //atualizar tipo existente (PUT)
      return this.http.put<Produto>('${this.apiUrl}/${produto.id}', produto);
    }
  }

  listar(): Observable<Produto[]> {
    return this.http.get<Produto[]>(this.apiUrl);
  }

  buscarPorId(id: number): Observable<Produto> {
    return this.http.get<Produto>('${this.apiUrl}/${id}');
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>('${this.apiUrl}/${id}');
  }
}
