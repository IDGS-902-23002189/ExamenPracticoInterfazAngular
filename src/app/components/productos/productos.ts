import { Component } from '@angular/core';
import { Buscador } from '../buscador/buscador';
import { ListadoProductos } from '../listado-productos/listado-productos';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [Buscador, ListadoProductos],
  templateUrl: './productos.html',
  styleUrls: ['./productos.css']
})
export class Productos {

  textoBusqueda: string = '';

  categoriaSeleccionada: string | null = null;

  recibirBusqueda(texto: string): void {
    this.textoBusqueda = texto;
  }

  recibirCategoria(categoriaId: string | null): void {
    this.categoriaSeleccionada = categoriaId;
  }

}
