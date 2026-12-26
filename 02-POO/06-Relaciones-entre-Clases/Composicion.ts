class Motor {
  encender(): void {
    console.log("Motor encendido.");
  }
}

class Auto {
  private readonly motor = new Motor(); // El Motor nace y muere dentro del Auto

  arrancar(): void {
    this.motor.encender();
  }
}

const auto = new Auto();
auto.arrancar();
