import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cabecera',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './cabecera.html',
  styleUrls: ['./cabecera.css']
})
export class Cabecera {}
