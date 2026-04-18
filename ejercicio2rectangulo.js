class rectangulo {
    constructor(ancho,alto){
        this.ancho = ancho;
        this.alto = alto;
    }

    calcularArea(){
        return this.ancho * this.alto;
    }

    calcularPerimetro(){
        return 2*(this.ancho + this.alto);
    }
}

let rectangulo1 = new rectangulo(5,3);

console.log("Area:", rectangulo1.calcularArea());
console.log("Perimetro:", rectangulo1.calcularPerimetro());