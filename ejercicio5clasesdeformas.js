class Forma {
  calcularArea() {
    return 0;
  }
}

class Circulo extends Forma {
  constructor(radio) {
    super();
    this.radio = radio;
  }

  calcularArea() {
    return Math.PI * this.radio ** 2;
  }
}

class Triangulo extends Forma {
  constructor(base, altura) {
    super();
    this.base = base;
    this.altura = altura;
  }

  calcularArea() {
    return (this.base * this.altura) / 2;
  }
}

const c = new Circulo(5);
const t = new Triangulo(10, 4);

console.log(c.calcularArea());
console.log(t.calcularArea());