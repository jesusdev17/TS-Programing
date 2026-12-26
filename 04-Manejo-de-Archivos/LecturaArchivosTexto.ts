import fs from "node:fs";
import path from "node:path";

const ruta: string = path.join(import.meta.dirname, "notas.txt");
if (fs.existsSync(ruta)) {
  console.log(fs.readFileSync(ruta, "utf8"));
} else {
  console.log("No existe notas.txt todavia.");
}
