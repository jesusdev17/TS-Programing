const matriz: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
];

console.log("Filas:", matriz.length);
console.log("Columnas fila 0:", matriz[0].length);
console.log("Elemento [1][2]:", matriz[1][2]);

for (const fila of matriz) {
  console.log(fila.join(" "));
}
