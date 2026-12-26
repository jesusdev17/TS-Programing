const notas: number[] = [14, 18, 16];
console.log("Primero:", notas[0]);
console.log("Total:", notas.length);
console.log("Ordenado:", [...notas].sort((a, b) => a - b));
