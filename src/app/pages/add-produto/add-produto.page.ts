import { Component, OnInit } from '@angular/core';
import { Produto } from 'src/app/model/produto';
import { ProdutoService } from 'src/app/services/produto.service';
import { Tipo } from 'src/app/model/tipo';
import { TipoService } from 'src/app/services/tipo.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-add-produto',
  templateUrl: './add-produto.page.html',
  styleUrls: ['./add-produto.page.scss'],
  standalone: false
})
export class AddProdutoPage implements OnInit {

  produto: Produto;
  tipos: Tipo[];
  formGroup: FormGroup;

  constructor(private formBuilder: FormBuilder, private toastController: ToastController, private activatedRoute: ActivatedRoute, private navController: NavController, private tipoService: TipoService, private produtoService: ProdutoService) {
    this.produto = new Produto();
    this.tipos = [];
    this.formGroup = this.formBuilder.group({
      'descricao': [this.produto.descricao, Validators.compose([Validators.required])],
      'valor': [this.produto.valor, Validators.compose([Validators.required])],
      'estoque': [this.produto.estoque, Validators.compose([Validators.required])],
      'tipo': [this.produto.tipo, Validators.compose([Validators.required])],
    });
  }

  ngOnInit() {
    this.carregarTipos();
    let id = parseFloat(this.activatedRoute.snapshot.params['id']);

    if (!isNaN(id)) {
      this.produtoService.buscarPorId(id).subscribe({
        next: (produto) => {
          this.produto = produto;

          //Garante que this.produto seja um dos objetos da lista de tipos carregada
          const tipoEncontrado = this.tipos.find(t => t.id === this.produto.tipo.id);
          if (tipoEncontrado) {
            this.produto.tipo = tipoEncontrado;
          }

          this.formGroup.get('descricao')?.setValue(this.produto.descricao);
          this.formGroup.get('valor')?.setValue(this.produto.valor);
          this.formGroup.get('estoque')?.setValue(this.produto.estoque);
          this.formGroup.get('tipo')?.setValue(this.produto.tipo);
        },
        error: (err) => {
          console.error('Erro ao buscar produto por ID', err);
          this.exibirMensagem('Erro ao carregar o produto');
        }
      });
    }
  }

  salvar() {
    this.produto.descricao = this.formGroup.value.descricao;
    this.produto.valor = this.formGroup.value.valor;
    this.produto.estoque = this.formGroup.value.estoque;
    this.produto.tipo = this.formGroup.value.tipo;

    this.produtoService.salvar(this.produto).subscribe({
      next: (produto) => {
        this.exibirMensagem('Registro salvo com sucesso!!!');
        this.navController.navigateBack('/produto');
      },
      error: (err) => {
        console.error('Erro ao salvar produto', err);
        this.exibirMensagem('Erro ao salvar o registro');
      }
    })
  }

  carregarTipos(){
    this.tipoService.listar().subscribe({
      next: (dados) => {
        this.tipos = dados;
      },
      error: (erro) => {
        console.error('Erro ao carregar tipos: ', erro)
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
