class Animal {
  constructor(especie, sonido) {
    this.especie = especie;
    this.sonido = sonido;
  }

  hacerSonido() {
    console.log(this.sonido);
  }
}

class Perro extends Animal {
  constructor(especie, sonido, color) {
    super(especie, sonido);
    this.color = color;
  }

  hacerSonido() {
    console.log(`${this.sonido} - Color: ${this.color}`);
  }
}

const perro = new Perro("Perro", "Guau guau", "blanco");
perro.hacerSonido();