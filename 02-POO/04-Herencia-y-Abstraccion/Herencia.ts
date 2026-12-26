class Animal {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  comer(): void {
    console.log(`${this.nombre} esta comiendo.`);
  }
}

class Perro extends Animal {
  ladrar(): void {
    console.log(`${this.nombre} dice: guau.`);
  }
}

const perro = new Perro("Rocky");
perro.comer();
perro.ladrar();
