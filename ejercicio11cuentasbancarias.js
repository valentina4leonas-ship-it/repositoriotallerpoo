class BankAccount {
    constructor(numeroCuenta, titular, saldo) {
        this.numeroCuenta = numeroCuenta;
        this.titular = titular;
        this.saldo = saldo;
    }

    
    depositar(monto) {
        this.saldo += monto;
        console.log(`${this.titular} depositó $${monto}. Nuevo saldo: $${this.saldo}`);
    }

    
    retirar(monto) {
        if (monto > this.saldo) {
            console.log("Fondos insuficientes");
        } else {
            this.saldo -= monto;
            console.log(`${this.titular} retiró $${monto}. Nuevo saldo: $${this.saldo}`);
        }
    }

    
    transferir(monto, otraCuenta) {
        if (monto > this.saldo) {
            console.log("No se puede transferir, saldo insuficiente");
        } else {
            this.saldo -= monto;
            otraCuenta.saldo += monto;

            console.log(`${this.titular} transfirió $${monto} a ${otraCuenta.titular}`);
        }
    }

    
    mostrarDetalles() {
        console.log(`Cuenta: ${this.numeroCuenta}, Titular: ${this.titular}, Saldo: $${this.saldo}`);
    }
}

let cuenta1 = new BankAccount("001", "Valentina", 1000);
let cuenta2 = new BankAccount("002", "Carlos", 500);

// Mostrar datos iniciales
cuenta1.mostrarDetalles();
cuenta2.mostrarDetalles();

console.log("------");

// Depositar
cuenta1.depositar(200);

// Retirar
cuenta2.retirar(100);

console.log("------");

// Transferir
cuenta1.transferir(300, cuenta2);

console.log("------");

// Mostrar datos finales
cuenta1.mostrarDetalles();
cuenta2.mostrarDetalles();