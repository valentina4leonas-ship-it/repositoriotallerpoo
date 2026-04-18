
class Vehiculo {
    constructor(marca, modelo, año) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }

    
    mostrarDetalles() {
        console.log(`Marca: ${this.marca}, Modelo: ${this.modelo}, Año: ${this.año}`);
    }
}


class Car extends Vehiculo {
    constructor(marca, modelo, año, puertas) {
        super(marca, modelo, año); 
        this.puertas = puertas;
    }

    
    mostrarDetalles() {
        console.log(`Marca: ${this.marca}, Modelo: ${this.modelo}, Año: ${this.año}, Puertas: ${this.puertas}`);
    }
}


let vehiculo1 = new Vehiculo("Toyota", "Hilux", 2020);
let carro1 = new Car("Mazda", "3", 2022, 4);


vehiculo1.mostrarDetalles();
carro1.mostrarDetalles(); 