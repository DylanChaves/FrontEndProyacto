import React from 'react'
/* import "../styles/Pestanias.css"; */

function Pestañas({ pestaña, onCambiar, opciones }) {
  return (
     <div className="pestanias">
      {opciones.map((op) => (
        <button
          key={op}
          className={"chip " + (pestaña === op ? "activa" : "")}
          onClick={() => onCambiar(op)}
        >
          {op}
        </button>
      ))}
    </div>
  )
}

export default Pestañas