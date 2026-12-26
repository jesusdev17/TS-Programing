// En TS los arreglos tipados son dinamicos (equivalente a ArrayList<String>)
const servicios: string[] = [];
servicios.push("Manicure");
servicios.push("Pedicure");
servicios[1] = "Pedicure Spa";
console.log(servicios);
