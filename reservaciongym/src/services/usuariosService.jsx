export async function obtenerCoachPorUsuarioId(usuarioId) {
 
  const usuarioIdNum = Number(usuarioId);
  const resp = await fetch(`http://localhost:3001/coaches?usuarioId=${usuarioIdNum}`);
  if (!resp.ok) throw new Error(`HTTP ${resp.status} en /coaches?usuarioId=${usuarioIdNum}`);

  const lista = await resp.json();
  
  if (!lista.length) throw new Error("No se encontró coach para este usuario");
  
  return lista[0];
}


export async function obtenerResumenCoachPorUsuario(usuarioId) {
  const coach = await obtenerCoachPorUsuarioId(usuarioId);

  const coachId = coach.id; 

  const [clasesResp, reservasResp] = await Promise.all([
    fetch(`http://localhost:3001/clases?coachId=${coachId}`),
    fetch(`http://localhost:3001/reservas?coachId=${coachId}`)
  ]);
  if (!clasesResp.ok || !reservasResp.ok) {
    throw new Error(`HTTP ${clasesResp.status}/${reservasResp.status} al cargar datos`);
  }

  const [clases, reservas] = await Promise.all([clasesResp.json(), reservasResp.json()]);

  const totalClases = clases.length;
  const totalReservas = reservas.length;
  const ingresos = reservas.reduce((acc, r) => acc + (Number(r.monto) || 0), 0);
  const efectivo = reservas
    .filter(r => r.metodoPago === "efectivo")
    .reduce((acc, r) => acc + (Number(r.monto) || 0), 0);
  const tarjeta = ingresos - efectivo;

  return { totalClases, totalReservas, ingresos, efectivo, tarjeta, coach };
}
// Listar usuarios por rol (ej: "coach")
export async function listarUsuariosPorRol(rol) {
  try {
    const resp = await fetch(`http://localhost:3001/usuarios?rol=${encodeURIComponent(rol)}`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  } catch (error) {
    console.error("No se pudieron obtener usuarios por rol", error);
    throw error;
  }
}

// Listar coaches
export async function listarCoaches() {
  try {
    const resp = await fetch(`http://localhost:3001/coaches`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  } catch (error) {
    console.error("No se pudieron obtener coaches", error);
    throw error;
  }
}

// Crear coach
export async function crearCoach(nuevo) {
  try {
    const payload = {
      usuarioId: Number(nuevo.usuarioId),
      nombre: (nuevo.nombre ?? "").trim(),
      email: (nuevo.email ?? "").trim(),
      especialidad: (nuevo.especialidad ?? "").trim(),
      experiencia_anios: Number(nuevo.experiencia_anios ?? 0),
      valoracion_promedio: Number(nuevo.valoracion_promedio ?? 0)
    };

    const resp = await fetch(`http://localhost:3001/coaches`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

    return await resp.json();
  } catch (error) {
    console.error("No se pudo crear el coach", error);
    throw error;
  }
}
export async function crearCoachNuevo(datos) {
  try {
    const payload = {
      usuario: (datos.usuario ?? "").trim(),
      email: (datos.email ?? "").trim(),
      contrasena: (datos.contrasena ?? "coach123").trim(),
      telefono: (datos.telefono ?? "").trim(),
      rol: "coach"
    };

    const resp = await fetch("http://localhost:3001/usuarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  } catch (error) {
    console.error("No se pudo crear el coach", error);
    throw error;
  }
}

// Actualizar el rol de un usuario existente a "coach"
export async function actualizarRolCoach(idUsuario) {
  try {
    const resp = await fetch(`http://localhost:3001/usuarios/${idUsuario}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rol: "coach" })
    });

    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  } catch (error) {
    console.error("No se pudo actualizar el rol del usuario a coach", error);
    throw error;
  }
}