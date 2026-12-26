class Libro {
  titulo: string;
  paginas: number;

  constructor();
  constructor(titulo: string);
  constructor(titulo: string, paginas: number);
  constructor(titulo = "Sin titulo", paginas?: number) {
    this.titulo = titulo;
    this.paginas = paginas ?? (titulo === "Sin titulo" ? 0 : 100);
  }
}

const l1 = new Libro();
const l2 = new Libro("TS Basico");
const l3 = new Libro("POO Avanzada", 320);

console.log(`${l1.titulo} (${l1.paginas})`);
console.log(`${l2.titulo} (${l2.paginas})`);
console.log(`${l3.titulo} (${l3.paginas})`);
