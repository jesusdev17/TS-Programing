function multiplicar(a: number, b: number): number {
  return a * b;
}

function esMayorDeEdad(edad: number): boolean {
  return edad >= 18;
}

const producto: number = multiplicar(6, 7);
console.log("Producto:", producto);
console.log("Mayor de edad:", esMayorDeEdad(20));
