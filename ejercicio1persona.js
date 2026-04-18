class persona {
    constructor(nombre, edad, pais){
        this.nombre = nombre;
        this.edad = edad;
        this.pais = pais;
    }

    mostrarDatos(){
        console.log(`nombre: ${this.nombre}`);
        console.log(`edad: ${this.edad}`);
        console.log(`pais: ${this.pais}
  `);
    }
}

let persona1 = new persona("paula", 19, "colombia");
let persona2 = new persona("adriana", 20, "agentina");

persona1.mostrarDatos();
persona2.mostrarDatos();