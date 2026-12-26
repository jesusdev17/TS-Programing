import fs from "node:fs";
import path from "node:path";

const origen: string = path.join(import.meta.dirname, "notas.txt");
const destino: string = path.join(import.meta.dirname, "notas.bak");
if (fs.existsSync(origen)) {
  fs.copyFileSync(origen, destino);
  console.log("Backup creado:", destino);
} else {
  console.log("No hay archivo origen para respaldar.");
}
