class Nodo<T> {
  valor: T;
  siguiente: Nodo<T> | null;

  constructor(valor: T, siguiente: Nodo<T> | null = null) {
    this.valor = valor;
    this.siguiente = siguiente;
  }
}

class ListaEnlazada<T> {
  private cabeza: Nodo<T> | null = null;

  agregarInicio(valor: T): void {
    this.cabeza = new Nodo(valor, this.cabeza);
  }

  agregarFinal(valor: T): void {
    const nuevo = new Nodo(valor);
    if (!this.cabeza) {
      this.cabeza = nuevo;
      return;
    }
    let actual = this.cabeza;
    while (actual.siguiente) actual = actual.siguiente;
    actual.siguiente = nuevo;
  }

  eliminarInicio(): void {
    if (this.cabeza) this.cabeza = this.cabeza.siguiente;
  }

  aArreglo(): T[] {
    const res: T[] = [];
    for (let actual = this.cabeza; actual; actual = actual.siguiente) {
      res.push(actual.valor);
    }
    return res;
  }
}

const turnos = new ListaEnlazada<string>();
turnos.agregarFinal("Ana");
turnos.agregarInicio("Maria");
turnos.agregarFinal("Lucia");
turnos.eliminarInicio();
console.log(turnos.aArreglo());
