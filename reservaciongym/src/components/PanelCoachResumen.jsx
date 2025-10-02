import React from 'react'
/* import "../styles/PanelCoachResumen.css"; */

function PanelCoachResumen({ resumen }) {
  return (
    <div>
     <section className="panel-resumen">
      <div className="cuadro">
        <span className="etiqueta gris">Total Clases</span>
        <h2>{resumen.totalClases}</h2>
      </div>
      <div className="cuadro">
        <span className="etiqueta gris">Reservaciones</span>
        <h2>{resumen.totalReservas}</h2>
      </div>
      <div className="cuadro">
        <span className="etiqueta gris">Ingresos</span>
        <h2>₡{resumen.ingresos}</h2>
      </div>
      <div className="cuadro">
        <span className="etiqueta gris">Efectivo</span>
        <h2>₡{resumen.efectivo}</h2>
      </div>
      <div className="cuadro">
        <span className="etiqueta gris">Tarjeta</span>
        <h2>₡{resumen.tarjeta}</h2>
      </div>
    </section>
    </div>
  )
}

export default PanelCoachResumen