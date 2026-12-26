export class Persona {
  nombre: string;
  edad: number;

  constructor(nombre = "", edad = 0) {
    this.nombre = nombre;
    this.edad = edad;
  }

  presentarse(): void {
    console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} anos.`);
  }
}
