import React from 'react'
import { useSesion } from "../context/SesionContext.jsx";
/* import "../styles/Header.css"; */

function Header({ titulo = "FitGym", subtitulo = "Sistema de Reservaciones" }) {
  const { usuario, cerrar } = useSesion();
    return (
    
     <header className="encabezado">
      <div className="marca">
        <div className="logo">🏋️‍♀️</div>
        <div>
          <h1 className="titulo">{titulo}</h1>
          <p className="subtitulo">{subtitulo}</p>
        </div>
      </div>

      <div className="usuario-box">
        {usuario ? (
          <>
            <div className="avatar">{iniciales(usuario.nombre)}</div>
            <div className="datos">
              <strong>{usuario.nombre}</strong>
              <span className="texto-suave">{usuario.rol}</span>
            </div>
            <button className="btn" onClick={cerrar}>Salir</button>
          </>
        ) : (
          <span className="texto-suave">No autenticado</span>
        )}
      </div>
    </header>

   
  )
}

export default Header

function iniciales(nombre = "") {
  return nombre.split(" ").map(p => p[0]?.toUpperCase()).join("").slice(0, 2);
}
