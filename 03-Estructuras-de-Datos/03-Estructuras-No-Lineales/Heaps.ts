class MinHeap {
  private datos: number[] = [];

  push(valor: number): void {
    this.datos.push(valor);
    this.datos.sort((a, b) => a - b); // Simple para repaso; real usa siftUp/siftDown O(log n)
  }

  pop(): number | undefined {
    return this.datos.shift();
  }

  peek(): number | undefined {
    return this.datos[0];
  }
}

const minHeap = new MinHeap();
minHeap.push(40);
minHeap.push(10);
minHeap.push(25);
console.log("Menor:", minHeap.pop());
console.log("Siguiente:", minHeap.peek());
