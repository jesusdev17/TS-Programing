class Auto {
  marca: string;
  anio: number;

  constructor(marca: string, anio: number) {
    this.marca = marca;
    this.anio = anio;
  }
}

const auto = new Auto("Toyota", 2024);
console.log(`${auto.marca} - ${auto.anio}`);
