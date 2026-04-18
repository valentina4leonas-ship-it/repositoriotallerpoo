class CuentaBancaria {
  constructor(numero, titular, saldo) {
    this.numero = numero;
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(m) {
    this.saldo += m;
  }

  retirar(m) {
    this.saldo -= m;
  }

  transferir(monto, cuentaDestino) {
    this.retirar(monto);
    cuentaDestino.depositar(monto);
  }
}

const c1 = new CuentaBancaria("5", "samuel", 1000);
const c2 = new CuentaBancaria("8", "laura", 500);

c1.transferir(200, c2);