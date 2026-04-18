class Producto {
  constructor(id, nombre, precio) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
  }

  total(cantidad) {
    return this.precio * cantidad;
  }
}

class ProductoCuidadoPersonal extends Producto {
  constructor(id, nombre, precio, garantia) {
    super(id, nombre, precio);
    this.garantia = garantia;
  }

  total(cantidad) {
    return (this.precio * cantidad) + 12; 
  }
}

const prod = new ProductoCuidadoPersonal(1, "desodorante", 10, "1 año");
console.log(prod.total(12));
