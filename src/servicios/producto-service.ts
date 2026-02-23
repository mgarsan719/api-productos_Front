import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {

  //Atributos
  private endpoint: string = "http://localhost:8080/api/productos";

  //Constructor
  constructor(private http: HttpClient) {}

  //METODOS
  public getAllProducts(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.endpoint)
  }
}
