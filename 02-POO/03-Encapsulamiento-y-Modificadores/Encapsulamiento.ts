class CuentaBancaria {
  private _titular = "";
  private _saldo = 0;

  constructor(titular: string, saldoInicial: number) {
    this.titular = titular;
    this.saldo = saldoInicial;
  }

  get titular(): string {
    return this._titular;
  }

  set titular(valor: string) {
    if (valor.trim() !== "") {
      this._titular = valor.trim();
    }
  }

  get saldo(): number {
    return this._saldo;
  }

  set saldo(valor: number) {
    if (valor >= 0) {
      this._saldo = valor;
    }
  }

  depositar(monto: number): void {
    if (monto > 0) this.saldo = this._saldo + monto;
  }

  retirar(monto: number): boolean {
    if (monto > 0 && monto <= this._saldo) {
      this.saldo = this._saldo - monto;
      return true;
    }
    return false;
  }
}

const cuenta = new CuentaBancaria("Jesus", 100);
cuenta.depositar(50);
cuenta.retirar(30);
cuenta.titular = "Jesus Arica";
cuenta.saldo = 250;

console.log(`Titular: ${cuenta.titular} | Saldo: ${cuenta.saldo}`);
