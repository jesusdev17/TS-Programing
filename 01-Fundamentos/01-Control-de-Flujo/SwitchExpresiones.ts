// TS no tiene switch como expresion nativo; se usa Record<number, string>
const dato: number = 3;

const mensajes: Record<number, string> = {
  1: "Es el numero 1",
  2: "Es el numero 2",
  3: "Es el numero 3",
  4: "Es el numero 4",
  5: "Es el numero 5",
};

const mensaje: string = mensajes[dato] ?? "El numero no esta en el rango de 1-5";
console.log(mensaje);
