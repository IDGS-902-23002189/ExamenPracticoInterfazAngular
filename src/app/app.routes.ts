import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { Productos } from './components/productos/productos';


export const routes: Routes = [


  {
    path: '',
    component: Inicio
  },
  {
    path: 'productos',
    component: Productos
  },

];
