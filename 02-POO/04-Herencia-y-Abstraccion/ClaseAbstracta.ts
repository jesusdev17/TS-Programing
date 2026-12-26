abstract class Figura {
  abstract calcularArea(): number;

  describir(): void {
    console.log("Area:", this.calcularArea());
  }
}

class Rectangulo extends Figura {
  private readonly base: number;
  private readonly altura: number;

  constructor(base: number, altura: number) {
    super();
    this.base = base;
    this.altura = altura;
  }

  override calcularArea(): number {
    return this.base * this.altura;
  }
}

const figura: Figura = new Rectangulo(5, 3);
figura.describir();
