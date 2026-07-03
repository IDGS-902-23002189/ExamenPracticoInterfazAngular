import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProductoService } from '../../services/productos.services';
import { Categoria } from '../../models/categoria';

@Component({
  selector: 'app-buscador',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscador.html',
   styleUrls: ['./buscador.css']
})
export class Buscador implements OnInit {

  nombre: string = '';

  categorias: Categoria[] = [];

  categoriaSeleccionada: string | null = null;

  @Output() buscar = new EventEmitter<string>();

  @Output() categoriaSeleccionadaChange = new EventEmitter<string | null>();

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.productoService.getCategorias().subscribe({
      next: (data: Categoria[]) => {
        this.categorias = data;
      },
      error: (error) => {
        console.error('Error al cargar categorías', error);
      }
    });
  }

  buscarProducto(): void {
    this.buscar.emit(this.nombre);
  }

  seleccionarCategoria(categoriaId: string): void {

    if (this.categoriaSeleccionada === categoriaId) {
      this.categoriaSeleccionada = null;
    } else {
      this.categoriaSeleccionada = categoriaId;
    }

    this.categoriaSeleccionadaChange.emit(this.categoriaSeleccionada);
  }

}
