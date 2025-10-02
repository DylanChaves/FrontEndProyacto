import React, { useEffect, useState } from 'react'
import Encabezado from "../components/Header.jsx";
import Pestañas from "../components/Pestañas.jsx";
import EstadoVacio from "../components/EstadoVacio.jsx";
import TarjetaReserva from "../components/TarjetaReserva.jsx";
import { obtenerReservas } from "../services/reservasService.jsx";
import "../styles/AdminHomePage.css";

function AdminHomePage() {
 
 const [pestaniaActiva, setPestaniaActiva] = useState("Reservas");
const [reservas, setReservas] = useState([]);

    useEffect(() => {
        (async () => {
        const datos = await obtenerReservas();
        setReservas(datos);
        })();
    }, []);

  return (

   <div className="contenedor">
      <Encabezado />
      <div className="caja">
                <Pestañas
          pestañaActiva={pestaniaActiva}
          onCambiar={setPestaniaActiva}
          opciones={["Reservas"]}
/>
        <div className="grid">
          {reservas.length === 0
            ? <EstadoVacio texto="No hay reservas registradas." />
            : reservas.map(r => <TarjetaReserva key={r.id} reserva={r} />)}
        </div>
      </div>
    </div>
  )
}

export default AdminHomePage