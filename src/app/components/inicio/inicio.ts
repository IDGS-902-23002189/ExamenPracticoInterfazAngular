import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../services/productos.services';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit {

  ultimosProductos: any[] = [];
  loading: boolean = false;

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.cargarUltimos();
  }

  cargarUltimos(): void {

    this.loading = true;

    this.productoService.getUltimosProductos().subscribe({
      next: (data) => {
        this.ultimosProductos = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar últimos productos', err);
        this.ultimosProductos = [];
        this.loading = false;
      }
    });
  }
}
