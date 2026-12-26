// 'nombre' y 'veces' son parametros
function repetirSaludo(nombre: string, veces: number): void {
  for (let i = 0; i < veces; i++) {
    console.log(`Hola, ${nombre}`);
  }
}

// "Jesus" y 2 son argumentos
repetirSaludo("Jesus", 2);
