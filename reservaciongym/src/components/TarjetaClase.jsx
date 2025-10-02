import React from 'react'
import { actualizarCupo } from "../services/clasesService.jsx";
/* import "../styles/TarjetaClase.css"; */

function TarjetaClase({ clase, onReservar }) {
  
  return (
    <div>
         <article className="tarjeta">
      <h3 className="titulo-tarjeta">{clase.titulo}</h3>
      <p className="texto-suave">{clase.descripcion}</p>
      <div className="fila">
        <span>🗓 {formatearFecha(clase.fecha)}</span>
        <span>⏱ 1h{clase.hora} ({clase.duracion} min)</span>
        <span>Efectivo ₡2000{clase.precio}</span>
      </div>
      <div className="fila">
        <span>Coach: <strong>{clase.coachNombre}</strong></span>
        <span>Cupo: {clase.ocupados}/{clase.cupo}</span>
      </div>
        <button
          className="btn primario"
          disabled={(clase.ocupados ?? 0) >= (clase.cupo ?? Infinity)}
          onClick={async () => {
            await onReservar(clase);
            await actualizarCupo(clase.id, (clase.ocupados ?? 0) + 1);
          }}
        >
          {(clase.ocupados ?? 0) >= (clase.cupo ?? Infinity) ? "Cupo lleno" : "Reservar"}
        </button>
    </article>
    </div>
  )
}

export default TarjetaClase

function formatearFecha(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString();
  } catch { return iso; }
}