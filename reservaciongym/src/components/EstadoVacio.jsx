import React from 'react'

function EstadoVacio({ texto = "No hay elementos para mostrar." }) {
  return (
   <div className="vacio">
      <div className="icono">📅</div>
      <p>{texto}</p>
    </div>
  )
}

export default EstadoVacio