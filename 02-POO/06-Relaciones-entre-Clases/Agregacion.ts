class Estilista {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }
}

class Salon {
  nombre: string;
  equipo: Estilista[];

  constructor(nombre: string, equipo: Estilista[]) {
    this.nombre = nombre;
    this.equipo = equipo; // Objetos creados fuera del Salon
  }
}

const e1 = new Estilista("Alessia");
const e2 = new Estilista("Valeria");

const salon = new Salon("Salon de Alessia", [e1, e2]);
console.log(`${salon.nombre} -> ${salon.equipo.map((e) => e.nombre).join(", ")}`);
