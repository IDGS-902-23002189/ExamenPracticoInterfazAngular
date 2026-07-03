import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { Categoria } from '../models/categoria';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private apiUrl = `${environment.endPoint}/api/Productos`;
  private apiCategorias = `${environment.endPoint}/api/Categorias`;

  constructor(private http: HttpClient) {}

  // Obtener todos los productos
  getProductos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Obtener todas las categorías
  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.apiCategorias);
  }

  // Buscar productos por nombre
  buscarProductos(nombre: string): Observable<any[]> {

    const params = new HttpParams()
      .set('nombre', nombre);

    return this.http.get<any[]>(
      `${this.apiUrl}/Buscar`,
      { params }
    );
  }


  // Buscar por categoría
buscarPorCategoria(categoriaId: string): Observable<any[]> {
  return this.http.get<any[]>(
    `${this.apiUrl}/Categoria/${categoriaId}`
  );
}

// Buscar por categoría y nombre
buscarPorCategoriaYNombre(categoriaId: string, nombre: string): Observable<any[]> {

  const params = new HttpParams()
    .set('categoriaId', categoriaId)
    .set('nombre', nombre);

  return this.http.get<any[]>(
    `${this.apiUrl}/CategoriaNombre`,
    { params }
  );
}

getUltimosProductos(): Observable<any[]> {
  return this.http.get<any[]>(
    `${this.apiUrl}/Ultimos`
  );
}

}
