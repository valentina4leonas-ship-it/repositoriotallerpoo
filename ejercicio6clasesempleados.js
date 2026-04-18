class Empleado {
  constructor(nombre, salario) {
    this.nombre = nombre;
    this.salario = salario;
  }

  salarioAnual() {
    return this.salario * 12;
  }
}

class Gerente extends Empleado {
  constructor(nombre, salario, departamento) {
    super(nombre, salario);
    this.departamento = departamento;
  }

  salarioAnual() {
    return (this.salario * 12) + 2000; // bono
  }
}

const g1 = new Gerente("luisa", 2400, "Ventas");
const g2 = new Gerente("kevin", 2100, "TI");

console.log(g1.salarioAnual());
console.log(g2.salarioAnual());