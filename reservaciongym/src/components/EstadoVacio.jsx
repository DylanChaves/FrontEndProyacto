import React from 'react'
/* import "../styles/EstadoVacio.css"; */

function EstadoVacio({ texto = "No hay elementos para mostrar." }) {
  return (
   <div className="vacio">
      <div className="icono">📅</div>
      <p>{texto}</p>
    </div>
  )
}

export default EstadoVacio