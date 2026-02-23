import { Component, Signal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { Producto } from '../models/producto';
import { ProductoService } from '../servicios/producto-service';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public producto: Signal<Producto[]>;

  constructor(private productoService: ProductoService) {
    this.producto = toSignal(this.productoService.getAllProducts(), {initialValue: []});
  }

}
