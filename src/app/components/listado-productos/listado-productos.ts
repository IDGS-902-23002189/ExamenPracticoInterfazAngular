import { Component, Input, OnChanges, SimpleChanges, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../services/productos.services';
import { finalize, Subject } from 'rxjs';

@Component({
  selector: 'app-listado-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listado-productos.html'
})
export class ListadoProductos implements OnInit, OnChanges {

  @Input() textoBusqueda: string = '';
  @Input() categoriaSeleccionada: string | null = null;

  productos: any[] = [];
  loading: boolean = false;

  private request$ = new Subject<void>();

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  ngOnChanges(): void {
    this.cargarProductos();
  }

  private cargarProductos(): void {

    const texto = (this.textoBusqueda || '').trim();
    const categoria = this.categoriaSeleccionada;

    this.loading = true;

    let peticion$;

    if (!texto && !categoria) {
      peticion$ = this.productoService.getProductos();
    }
    else if (texto && !categoria) {
      peticion$ = this.productoService.buscarProductos(texto);
    }
    else if (!texto && categoria) {
      peticion$ = this.productoService.buscarPorCategoria(categoria);
    }
    else {
      peticion$ = this.productoService.buscarPorCategoriaYNombre(categoria!, texto);
    }

    peticion$
      .pipe(
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (data) => {
          this.productos = data;
        },
        error: (err) => {
          console.error(err);
          this.productos = [];
        }
      });
  }
}
