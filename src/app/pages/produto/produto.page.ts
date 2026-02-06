import { Component, OnInit } from '@angular/core';
import { Produto } from 'src/app/model/produto';
import { ProdutoService } from 'src/app/services/produto.service';
import { ToastController } from '@ionic/angular';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-produto',
  templateUrl: './produto.page.html',
  styleUrls: ['./produto.page.scss'],
  standalone: false
})
export class ProdutoPage implements OnInit {

  produtos: Produto[];

  constructor(private produtoService: ProdutoService, private toastController: ToastController, private alertController: AlertController) {
    this.produtos = []
  }

  ngOnInit() {
    this.carregarProdutos();
  }

  ionViewWillEnter() {
    this.carregarProdutos();
  }

  async excluir(produto: Produto) {
    const alert = await this.alertController.create({
      header: 'Confirma a exclusão',
      message: produto.descricao,
      buttons: [
        {
          text: 'Cancelar'
        },
        {
          text: 'Confirmar',
          cssClass: 'danger',
          handler: () => {
            this.produtoService.excluir(produto.id).subscribe({
              next: () => {
                this.carregarProdutos();
                this.exibirMensagem('Registro excluído com sucesso!!!');
              },
              error: (err) => {
                console.error('Erro ao excluir produto: ', err);
                this.exibirMensagem('Erro ao excluir o registro.')

              }
            });
          }
        }
      ]
    });
    await alert.present()
  }

  carregarProdutos() {
    this.produtoService.listar().subscribe({
      next: (produtos) => {
        this.produtos = produtos;
      },
      error: (erro) => {
        console.error('Erro ao listar produtos: ', erro);
        this.exibirMensagem('Erro ao carregar os produtos.');
      }
    });
  }

  async exibirMensagem(texto: string) {
    const toast = await this.toastController.create({
      message: texto,
      duration: 1500
    });
    toast.present()
  }
}
