// Firmas de sobrecarga + una sola implementacion
function calcularArea(lado: number): number;
function calcularArea(base: number, altura: number): number;
function calcularArea(ladoOBase: number, altura?: number): number {
  if (altura === undefined) {
    return ladoOBase * ladoOBase;
  }
  return ladoOBase * altura;
}

console.log("Cuadrado:", calcularArea(4));
console.log("Rectangulo:", calcularArea(4.5, 2.0));
