function dividir(a: number, b: number): number {
  if (b === 0) {
    throw new Error("No se puede dividir entre cero");
  }
  return a / b;
}

try {
  console.log(dividir(10, 0));
} catch (error: unknown) {
  const mensaje = error instanceof Error ? error.message : String(error);
  console.log("Error:", mensaje);
} finally {
  console.log("Bloque finally ejecutado.");
}
