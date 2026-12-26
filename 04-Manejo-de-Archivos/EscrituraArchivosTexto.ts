import fs from "node:fs";
import path from "node:path";

const ruta: string = path.join(import.meta.dirname, "notas.txt");
fs.writeFileSync(ruta, "Linea 1: Repaso TS\nLinea 2: Archivos\n", "utf8");
console.log("Escrito en:", ruta);
