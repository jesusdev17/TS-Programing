interface Notificable {
  enviar(mensaje: string): void;
}

class CorreoNotificacion implements Notificable {
  enviar(mensaje: string): void {
    console.log("Correo enviado:", mensaje);
  }
}

const canal: Notificable = new CorreoNotificacion();
canal.enviar("Reserva confirmada");
