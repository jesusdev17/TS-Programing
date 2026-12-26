const datos: number[] = [14, 7, 25, 3, 19, 8];
const objetivo: number = 25;
let indice: number = -1;

for (let i = 0; i < datos.length; i++) {
  if (datos[i] === objetivo) {
    indice = i;
    break;
  }
}

if (indice !== -1) {
  console.log("Encontrado en el indice:", indice);
} else {
  console.log("No encontrado");
}
