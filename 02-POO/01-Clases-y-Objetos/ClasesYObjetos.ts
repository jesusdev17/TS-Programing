import { Persona } from "./Persona.ts";

const persona1 = new Persona();
persona1.nombre = "Jesus";
persona1.edad = 22;
persona1.presentarse();

const persona2 = new Persona("Maria", 25);
persona2.presentarse();
