class ModificadoresAcceso {
  public publico = "Visible desde cualquier clase";
  protected protegido = "Visible en esta clase y subclases";
  private privado = "Visible solo dentro de esta clase";
  readonly soloLectura = "No se puede reasignar despues del constructor";

  mostrar(): void {
    console.log(this.publico);
    console.log(this.protegido);
    console.log(this.privado);
    console.log(this.soloLectura);
  }
}

const m = new ModificadoresAcceso();
m.mostrar();
