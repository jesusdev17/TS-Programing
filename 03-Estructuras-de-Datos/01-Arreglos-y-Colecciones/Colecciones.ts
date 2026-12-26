const numeros: number[] = [30, 10, 20];
const ordenados: number[] = [...numeros].sort((a, b) => a - b);
console.log("Min:", Math.min(...numeros));
console.log("Ordenada:", ordenados);
