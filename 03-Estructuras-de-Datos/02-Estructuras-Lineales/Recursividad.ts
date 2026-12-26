function factorial(n: number): number {
  if (n <= 1) {
    return 1; // Caso base
  }
  return n * factorial(n - 1); // Llamada recursiva
}

console.log("Factorial de 5:", factorial(5));
