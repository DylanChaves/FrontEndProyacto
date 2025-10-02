import React from 'react'
/* import "../styles/TarjetaReserva.css"; */

function TarjetaReserva({ reserva }) {
  return (
    <div>
         <article className="tarjeta">
      <div className="fila">
        <h3 className="titulo-tarjeta">{reserva.tituloClase}</h3>
        <span className={"etiqueta " + (reserva.estado === "confirmada" ? "estado-confirmada" : "estado-pendiente")}>
          {reserva.estado ?? "pendiente"}
        </span>
      </div>
      <p className="texto-suave">{reserva.descripcion}</p>
      <div className="fila">
        <span>👤 {reserva.coachNombre}</span>
        <span>🗓{reserva.fechaTexto}</span>
        <span>⏱ {reserva.hora} ({reserva.duracion} 1h)</span>
        <span>Metodo pago💳 {reserva.metodoPago} - ₡{reserva.monto}</span>
      </div>
      {reserva.reservadoEl && (
        <p className="texto-mini">Reservado el {reserva.reservadoEl}</p>
      )}
    </article>
    </div>
  )
}

export default TarjetaReserva