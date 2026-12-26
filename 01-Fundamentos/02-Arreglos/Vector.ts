const numeros: number[] = [10, 20, 30, 40, 50];

console.log("Primer elemento:", numeros[0]);
console.log("Longitud:", numeros.length);

numeros[1] = 25;
console.log("Vector actualizado:", numeros);

for (let i = 0; i < numeros.length; i++) {
  console.log(`Indice ${i}: ${numeros[i]}`);
}
