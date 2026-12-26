const grafo = new Map<string, string[]>();
grafo.set("A", ["B", "C"]);
grafo.set("B", ["D"]);
grafo.set("D", []);

console.log("Vecinos de A:", grafo.get("A"));
