class Cliente {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }
}

class Factura {
  emitir(cliente: Cliente, total: number): void {
    console.log(`Factura para ${cliente.nombre} -> S/ ${total}`);
  }
}

const cliente = new Cliente("Jesus");
const factura = new Factura();
factura.emitir(cliente, 120.0);
