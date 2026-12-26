const etiquetas = new Set<string>();
etiquetas.add("Cabello");
etiquetas.add("Cabello"); // Ignorado: Set no permite duplicados
etiquetas.add("Unas");
console.log(etiquetas);
