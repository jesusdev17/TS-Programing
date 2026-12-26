class Empleado {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  calcularPago(): number {
    return 0;
  }
}

class EmpleadoFijo extends Empleado {
  private readonly sueldoMensual: number;

  constructor(nombre: string, sueldoMensual: number) {
    super(nombre);
    this.sueldoMensual = sueldoMensual;
  }

  override calcularPago(): number {
    return this.sueldoMensual;
  }
}

class EmpleadoPorHora extends Empleado {
  private readonly horas: number;
  private readonly tarifa: number;

  constructor(nombre: string, horas: number, tarifa: number) {
    super(nombre);
    this.horas = horas;
    this.tarifa = tarifa;
  }

  override calcularPago(): number {
    return this.horas * this.tarifa;
  }
}

const equipo: Empleado[] = [
  new EmpleadoFijo("Ana", 2400),
  new EmpleadoPorHora("Luis", 40, 35),
];

for (const e of equipo) {
  console.log(`${e.nombre} -> Pago: ${e.calcularPago()}`);
}
