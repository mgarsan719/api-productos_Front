export class Producto {

    //Atributos
    constructor(
        private _cantidad: number,
        private _codBarras: string,
        private _fechaLanzamiento : Date,
        private _marca: string,
        private _modelo: string,
        private _precio: number
    ) {}

    //Geters
    get cantidad(): number {return this.cantidad}
    get codBarras(): string {return this.codBarras}
    get fechaLanzamiento(): Date {return this.fechaLanzamiento}
    get marca(): string {return this.marca}
    get modelo(): string {return this.modelo}
    get precio(): number {return this.precio}

    //Setters
    set cantidad(value: number) { this.cantidad = value}
    set codBarras(value: string) { this.codBarras = value}
    set fechaLanzamiento(value: Date) { this.fechaLanzamiento = value}
    set marca(value: string) { this.marca = value}
    set modelo(value: string) { this.modelo = value}
    set precio(value: number) { this.precio = value}

    

}
