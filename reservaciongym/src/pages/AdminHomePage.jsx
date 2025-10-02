import React, { useEffect, useState } from 'react'
import Encabezado from "../components/Header.jsx";
import Pestañas from "../components/Pestañas.jsx";
import EstadoVacio from "../components/EstadoVacio.jsx";
import TarjetaReserva from "../components/TarjetaReserva.jsx";
import { obtenerReservas } from "../services/reservasService.jsx";
import { listarClases, crearClase } from "../services/clasesService.jsx";
import { listarCoaches, crearCoach, listarUsuariosPorRol, crearCoachNuevo, actualizarRolCoach } from "../services/usuariosService.jsx";
import TarjetaClase from "../components/TarjetaClase.jsx";
/* import "../styles/AdminHomePage.css"; */

function AdminHomePage() {
 
const [pestaniaActiva, setPestaniaActiva] = useState("Reservas");
  const [reservas, setReservas] = useState([]);

  // Coaches
  const [coaches, setCoaches] = useState([]);
  const [usuariosCoach, setUsuariosCoach] = useState([]);
  const [formCoach, setFormCoach] = useState({
    usuarioId: "", nombre: "", email: "", especialidad: "",
    experiencia_anios: "", valoracion_promedio: "0"
  });

  // Clases
  const [clases, setClases] = useState([]);
  const [formClase, setFormClase] = useState({
    titulo: "", descripcion: "", fecha: "", hora: "", cupo: "", coachId: "", lugar: ""
  });

  const [msg, setMsg] = useState({ tipo: "", texto: "" });

  useEffect(() => {
    (async () => {
      try {
        const [rs, cs, cls, us] = await Promise.all([
          obtenerReservas(),
          listarCoaches(),
          listarClases(),
          listarUsuariosPorRol("coach")
        ]);
        setReservas(rs || []);
        setCoaches(cs || []);
        setClases(cls || []);
        setUsuariosCoach(us || []);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  function actualizarCampoCoach(e) {
    const { name, value } = e.target;
    setFormCoach(prev => ({ ...prev, [name]: value }));
  }

  async function enviarCoach(e) {
    e.preventDefault();
    try {
      const creado = await crearCoach(formCoach);
      setCoaches(prev => [...prev, creado]);
      setFormCoach({
        usuarioId: "", nombre: "", email: "", especialidad: "",
        experiencia_anios: "", valoracion_promedio: "0"
      });
      setMsg({ tipo: "exito", texto: "Coach agregado correctamente." });
    } catch (error) {
      setMsg({ tipo: "error", texto: "No se pudo crear el coach." });
    }
  }

  function actualizarCampoClase(e) {
    const { name, value } = e.target;
    setFormClase(prev => ({ ...prev, [name]: value }));
  }

  async function enviarClase(e) {
    e.preventDefault();
    try {
      
      const inicioISO = new Date(`${formClase.fecha}T${formClase.hora}:00`).toISOString();

      const payload = {
        titulo: (formClase.titulo ?? "").trim(),
        descripcion: (formClase.descripcion ?? "").trim(),
        fecha: formClase.fecha,
        inicio: inicioISO,      
        fin: inicioISO,         
        cupo: Number(formClase.cupo ?? 0),
        ocupados: 0,
        coachId: Number(formClase.coachId),
        lugar: (formClase.lugar ?? "").trim()
      };

      const creada = await crearClase(payload);
      setClases(prev => [...prev, creada]);
      setFormClase({ titulo: "", descripcion: "", fecha: "", hora: "", cupo: "", coachId: "", lugar: "" });
      setMsg({ tipo: "exito", texto: "Clase creada correctamente." });
    } catch (error) {
      setMsg({ tipo: "error", texto: "No se pudo crear la clase." });
    }
  }
  const [nuevoCoach, setNuevoCoach] = useState({ usuario: "", email: "", telefono: "" });

function manejarCambioNuevoCoach(e) {
  const { name, value } = e.target;
  setNuevoCoach(prev => ({ ...prev, [name]: value }));
}

async function enviarNuevoCoach(e) {
  e.preventDefault();
  try {
    const creado = await crearCoachNuevo(nuevoCoach);
    setMsg({ tipo: "exito", texto: "Coach agregado correctamente." });
    setNuevoCoach({ usuario: "", email: "", telefono: "" });
  } catch (error) {
    setMsg({ tipo: "error", texto: "No se pudo agregar el coach." });
  }
}

  return (

  <div className="contenedor">
      <Encabezado />
      <div className="caja">
        <Pestañas
          pestaña={pestaniaActiva}
          onCambiar={setPestaniaActiva}
          opciones={["Reservas", "Coaches", "Clases"]}
        />

        {msg.texto && <div className={`mensaje ${msg.tipo}`}>{msg.texto}</div>}

        {pestaniaActiva === "Reservas" && (
          <div className="grid">
            {reservas.length === 0
              ? <EstadoVacio texto="No hay reservas registradas." />
              : reservas.map(r => <TarjetaReserva key={r.id} reserva={r} />)}
          </div>
        )}

        {pestaniaActiva === "Coaches" && (
          <div className="panel">
            <h2>Agregar Coach</h2>
            <form onSubmit={enviarCoach} className="formulario">
              <div className="fila">
                <label>Usuario (coach)</label>
                <select
                  name="usuarioId"
                  value={formCoach.usuarioId}
                  onChange={actualizarCampoCoach}
                  required
                >
                  <option value="">-- Seleccione --</option>
                  {usuariosCoach.map(u => (
                    <option key={u.id} value={u.id}>
                      {u.usuario} ({u.email})
                    </option>
                  ))}
                </select>
              </div>

              <div className="fila">
                <label>Nombre</label>
                <input name="nombre" value={formCoach.nombre} onChange={actualizarCampoCoach} required />
              </div>

              <div className="fila">
                <label>Email</label>
                <input type="email" name="email" value={formCoach.email} onChange={actualizarCampoCoach} required />
              </div>

              <div className="fila">
                <label>Especialidad</label>
                <input name="especialidad" value={formCoach.especialidad} onChange={actualizarCampoCoach} />
              </div>

              <div className="fila">
                <label>Experiencia (años)</label>
                <input type="number" name="experiencia_anios" min="0" value={formCoach.experiencia_anios} onChange={actualizarCampoCoach} />
              </div>

              <div className="fila">
                <label>Valoración promedio</label>
                <input type="number" step="0.1" min="0" max="5" name="valoracion_promedio" value={formCoach.valoracion_promedio} onChange={actualizarCampoCoach} />
              </div>

              <button className="btn">Guardar Coach</button>
            </form>

            <h3 className="mt-3">Coaches registrados</h3>
            <div className="lista">
              {coaches.length === 0
                ? <EstadoVacio texto="No hay coaches." />
                : coaches.map(c => (
                    <article className="tarjeta" key={c.id}>
                      <h4 className="titulo-tarjeta">{c.nombre}</h4>
                      <p className="texto-suave">{c.email} — {c.especialidad}</p>
                      <div className="fila">
                        <span>UsuarioId: {c.usuarioId}</span>
                        <span>Exp: {c.experiencia_anios} años</span>
                        <span>⭐ {c.valoracion_promedio}</span>
                      </div>
                    </article>
                  ))}
            </div>
          </div>
        )}

        {pestaniaActiva === "Clases" && (
          <div className="panel">
            <h2>Crear Clase</h2>
            <form onSubmit={enviarClase} className="formulario">
              <div className="fila">
                <label>Título</label>
                <input name="titulo" value={formClase.titulo} onChange={actualizarCampoClase} required />
              </div>

              <div className="fila">
                <label>Descripción</label>
                <textarea name="descripcion" value={formClase.descripcion} onChange={actualizarCampoClase} />
              </div>

              <div className="fila">
                <label>Fecha</label>
                <input type="date" name="fecha" value={formClase.fecha} onChange={actualizarCampoClase} required />
              </div>

              <div className="fila">
                <label>Hora</label>
                <input type="time" name="hora" value={formClase.hora} onChange={actualizarCampoClase} required />
              </div>

              <div className="fila">
                <label>Cupo</label>
                <input type="number" min="1" name="cupo" value={formClase.cupo} onChange={actualizarCampoClase} required />
              </div>

              <div className="fila">
                <label>Coach</label>
                <select name="coachId" value={formClase.coachId} onChange={actualizarCampoClase} required>
                  <option value="">-- Seleccione --</option>
                  {coaches.map(c => (
                    <option key={c.id} value={c.id}>{c.nombre}</option>
                  ))}
                </select>
              </div>

              <div className="fila">
                <label>Lugar</label>
                <input name="lugar" value={formClase.lugar} onChange={actualizarCampoClase} />
              </div>

              <button className="btn">Guardar Clase</button>
            </form>

            <h3 className="mt-3">Clases registradas</h3>
            <div className="lista">
              {clases.length === 0
                ? <EstadoVacio texto="No hay clases." />
                : clases.map(cl => (
                    <TarjetaClase key={cl.id} clase={cl} />
                  ))}
            </div>
          </div>
        )}
      </div>
      {pestaniaActiva === "Coaches" && (
  <div className="panel">
    <h2>Agregar nuevo Coach</h2>
    <form onSubmit={enviarNuevoCoach} className="formulario">
      <div className="fila">
        <label>Usuario</label>
        <input name="usuario" value={nuevoCoach.usuario} onChange={manejarCambioNuevoCoach} required />
      </div>

      <div className="fila">
        <label>Email</label>
        <input type="email" name="email" value={nuevoCoach.email} onChange={manejarCambioNuevoCoach} required />
      </div>

      <div className="fila">
        <label>Teléfono</label>
        <input name="telefono" value={nuevoCoach.telefono} onChange={manejarCambioNuevoCoach} />
      </div>

      <button className="btn">Guardar Coach</button>
    </form>
    
  </div>
)}

    </div>
  )
}

export default AdminHomePage