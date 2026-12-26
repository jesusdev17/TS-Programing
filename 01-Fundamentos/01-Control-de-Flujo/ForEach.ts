const nombres: string[] = ["Alejandro", "Maria", "Luisa", "Juan", "Narcisa", "Luis", "Roberto"];

for (const nombre of nombres) {
  console.log("Nombres:", nombre);
}

nombres.forEach((nombre: string): void => console.log("forEach:", nombre));
