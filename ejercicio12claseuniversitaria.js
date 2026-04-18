class Universidad {
  constructor(nombre) {
    this.nombre = nombre;
    this.departamentos = [];
  }

  agregar(dep) {
    this.departamentos.push(dep);
  }

  eliminar(dep) {
    this.departamentos = this.departamentos.filter(d => d !== dep);
  }

  mostrar() {
    console.log(this.departamentos);
  }
}

const uni = new Universidad("UIS");
uni.agregar("Ingeniería de sistemas");
uni.agregar("administracion empresas");
uni.eliminar("gastronomia");

uni.mostrar();