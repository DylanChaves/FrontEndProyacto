import React, { useEffect, useState } from 'react'
import Encabezado from "../components/Header.jsx";
import Pestañas from "../components/Pestañas.jsx";
import EstadoVacio from "../components/EstadoVacio.jsx";
import TarjetaClase from "../components/TarjetaClase.jsx";
import TarjetaReserva from "../components/TarjetaReserva.jsx";
import { listarClases } from "../services/clasesService.jsx";
import { reservarClase, obtenerMisReservas } from "../services/reservasService.jsx";
import { useSesion } from "../context/SesionContext.jsx";
/* import "../styles/ClienteHomePage.css"; */

function ClienteHomePage() {
   const [pestaniaActiva, setPestaniaActiva] = useState("Clases Disponibles");
  const [listaClases, setListaClases] = useState([]);
  const [listaReservas, setListaReservas] = useState([]);
  const { usuario } = useSesion();

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState({ tipo: "", texto: "" });

  useEffect(() => {
    let cancelado = false;
    (async () => {
      setCargando(true);
      setError("");
      try {
        const clases = await listarClases();
        if (!cancelado) setListaClases(clases || []);

        if (usuario?.id) {
          const mis = await obtenerMisReservas(usuario.id);
          if (!cancelado) setListaReservas(mis || []);
        }
      } catch (e) {
        if (!cancelado) setError("No se pudo cargar la información.");
      } finally {
        if (!cancelado) setCargando(false);
      }
    })();
    return () => { cancelado = true; };
  }, [usuario?.id]);

 async function manejarReserva(clase) {
  setMsg({ tipo: "", texto: "" });
  try {
    const nueva = {
      usuarioId: usuario.id,
      tituloClase: clase.titulo,
      descripcion: clase.descripcion,
      coachId: clase.coachId,
      coachNombre: clase.coachNombre,
      fechaTexto: clase.fecha,
      hora: clase.hora,
      duracion: clase.duracion,
      metodoPago: "tarjeta",
      monto: clase.precio,
      estado: "confirmada",
      reservadoEl: new Date().toLocaleString()
    };
    const creada = await reservarClase(nueva);
    setListaReservas(prev => [creada, ...prev]);
    setMsg({ tipo: "exito", texto: "Reserva creada correctamente." });
  } catch (e) {
    setMsg({ tipo: "error", texto: "No se pudo reservar." });
  }
}
  
    return (
      <div className="contenedor">
      <Encabezado />
      <div className="caja">
        {msg.texto && <div className={`mensaje ${msg.tipo}`}>{msg.texto}</div>}
        {error && <div className="mensaje error">{error}</div>}

        <Pestañas
          pestañaActiva={pestaniaActiva}
          onCambiar={setPestaniaActiva}
          opciones={["Clases Disponibles", "Mis Reservas"]}
        />

        {cargando ? (
          <div className="caja">Cargando…</div>
        ) : pestaniaActiva === "Clases Disponibles" ? (
          <div className="grid">
            {listaClases.length === 0 ? (
              <EstadoVacio texto="Aún no hay clases publicadas." />
            ) : (
              listaClases.map(cl => (
                <TarjetaClase key={cl.id} clase={cl} onReservar={manejarReserva} />
              ))
            )}
          </div>
        ) : (
          <div className="grid">
            {listaReservas.length === 0 ? (
              <EstadoVacio texto="No tienes reservas todavía." />
            ) : (
              listaReservas.map(r => <TarjetaReserva key={r.id} reserva={r} />)
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ClienteHomePage