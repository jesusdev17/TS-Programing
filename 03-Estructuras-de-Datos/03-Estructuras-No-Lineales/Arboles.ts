class Nodo {
  valor: number;
  izq: Nodo | null;
  der: Nodo | null;

  constructor(valor: number, izq: Nodo | null = null, der: Nodo | null = null) {
    this.valor = valor;
    this.izq = izq;
    this.der = der;
  }
}

function inOrden(nodo: Nodo | null, salida: number[] = []): number[] {
  if (!nodo) return salida;
  inOrden(nodo.izq, salida);
  salida.push(nodo.valor);
  inOrden(nodo.der, salida);
  return salida;
}

const raiz = new Nodo(10, new Nodo(5), new Nodo(15));
console.log(inOrden(raiz).join(" "));
