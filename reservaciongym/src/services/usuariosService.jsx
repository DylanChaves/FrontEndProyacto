export async function obtenerCoachPorUsuarioId(usuarioId) {
  // usuarioId puede venir como número o string -> lo normalizamos a número
  const usuarioIdNum = Number(usuarioId);
  const resp = await fetch(`http://localhost:3001/coaches?usuarioId=${usuarioIdNum}`);
  if (!resp.ok) throw new Error(`HTTP ${resp.status} en /coaches?usuarioId=${usuarioIdNum}`);

  const lista = await resp.json();
  // Si no hay coach registrado para ese usuario => 404 lógico de negocio
  if (!lista.length) throw new Error("No se encontró coach para este usuario");
  // Devolvemos el primer match: { id: "1" | "2", usuarioId: 2|3, ... }
  return lista[0];
}

// 2) Construye el resumen agregando clases + reservas del coach (robusto y real)
export async function obtenerResumenCoachPorUsuario(usuarioId) {
  const coach = await obtenerCoachPorUsuarioId(usuarioId);
  // coach.id viene como string "1"/"2" en tu db.json actual
  const coachId = coach.id; // lo dejamos como string para el filtro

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