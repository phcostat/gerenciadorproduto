import { Tipo } from "./tipo";

export class Produto {
  id: number;
  descricao: string;
  valor: number;
  estoque: number;
  tipo: Tipo;

  constructor() {
    this.id = 0;
    this.descricao = "";
    this.valor = 0;
    this.estoque = 0;
    this.tipo = new Tipo();
  }
}
