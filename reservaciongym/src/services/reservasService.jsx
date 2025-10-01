export async function obtenerReservas() {
  try {
    const resp = await fetch(`http://localhost:3001/reservas`);
    return await resp.json();
  } catch (error) {
    console.error("No se pudieron obtener reservas", error);
    throw error;
  }
}

export async function obtenerMisReservas(idUsuario) {
  try {
    const resp = await fetch(`http://localhost:3001/reservas?usuarioId=${idUsuario}`);
    return await resp.json();
  } catch (error) {
    console.error("No se pudieron obtener mis reservas", error);
    throw error;
  }
}

export async function reservarClase(datosReserva) {
  try {
    const resp = await fetch(`http://localhost:3001/reservas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datosReserva)
    });
    return await resp.json();
  } catch (error) {
    console.error("No se pudo crear la reserva", error);
    throw error;
  }
}

// PATCH EXACTO con tu formato
export async function actualizarEstadoReserva(idReserva, estado) {
  try {
    const resp = await fetch(`http://localhost:3001/reservas/${idReserva}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estado })
    });
    return await resp.json();
  } catch (error) {
    console.error("No se pudo actualizar estado de reserva", error);
    throw error;
  }
} 

export async function obtenerReservasPorCoach(idCoach) {
  try {
    const resp = await fetch(`http://localhost:3001/reservas?coachId=${idCoach}`);
    return await resp.json();
  } catch (error) {
    console.error("No se pudieron obtener mis reservas", error);
    throw error;
  }
}
