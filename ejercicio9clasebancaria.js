class CuentaBancaria {
  constructor(numero, saldo) {
    this.numero = numero;
    this.saldo = saldo;
  }

  depositar(monto) {
    this.saldo += monto;
  }

  retirar(monto) {
    this.saldo -= monto;
  }
}

const cuenta = new CuentaBancaria("123", 1000);
cuenta.depositar(800);
cuenta.retirar(500);

console.log(cuenta.saldo);