import React, { useEffect, useState }  from 'react'
import Encabezado from "../components/Header.jsx";
import Pestañas from "../components/Pestañas.jsx";
import EstadoVacio from "../components/EstadoVacio.jsx";
import PanelCoachResumen from "../components/PanelCoachResumen.jsx";
import TarjetaReserva from "../components/TarjetaReserva.jsx";
import { obtenerResumenCoachPorUsuario } from "../services/usuariosService.jsx";
import { obtenerReservasPorCoach } from "../services/reservasService.jsx";
import { useSesion } from "../context/SesionContext.jsx";
/* import "../styles/CoachPanelPage.css"; */

function CoachPanelPage() {
  const { usuario } = useSesion();
  const [pestaniaActiva, setPestaniaActiva] = useState("Clases Próximas");
  const [resumen, setResumen] = useState({
    totalClases: 0, totalReservas: 0, ingresos: 0, efectivo: 0, tarjeta: 0
  });
  const [reservas, setReservas] = useState([]);

  // ⬇️ nuevos estados
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelado = false;
    (async () => {
      if (!usuario?.id) return;
      setCargando(true);
      setError("");
      try {
        const r = await obtenerResumenCoachPorUsuario(usuario.id);
        if (!cancelado) setResumen(r || {
          totalClases: 0, totalReservas: 0, ingresos: 0, efectivo: 0, tarjeta: 0
        });



        const rs = await obtenerReservasPorCoach(usuario.id);
        if (!cancelado) setReservas(rs || []);
      } catch (e) {
        if (!cancelado) setError("No se pudo cargar el panel del coach.");
      } finally {
        if (!cancelado) setCargando(false);
      }
    })();
    return () => { cancelado = true; };
  }, [usuario?.id]);

    return (
      <div className="contenedor">
      <Encabezado />
      <div className="caja">
        {error && <div className="mensaje error">{error}</div>}
        {cargando ? (
          <div className="caja">Cargando…</div>
        ) : (
          <>
            <PanelCoachResumen resumen={resumen} />
            <Pestañas
              pestañaActiva={pestaniaActiva}
              onCambiar={setPestaniaActiva}
              opciones={["Clases Próximas", "Mis Reservas"]}
            />
            <div className="grid">
              {reservas.length === 0 ? (
                <EstadoVacio texto="Aún no hay reservas asignadas." />
              ) : (
                reservas.map(r => <TarjetaReserva key={r.id} reserva={r} />)
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default CoachPanelPage