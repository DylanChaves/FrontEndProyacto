export async function listarClases() {
  try {
    const resp = await fetch(`http://localhost:3001/clases`);
    return await resp.json();
  } catch (error) {
    console.error("No se pudieron obtener las clases", error);
    throw error;
  }
}

export async function crearClase(nuevaClase) {
  try {
    const resp = await fetch(`http://localhost:3001/clases`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevaClase)
    });
    return await resp.json();
  } catch (error) {
    console.error("No se pudo crear la clase", error);
    throw error;
  }
}




export async function actualizarCupo(idClase, nuevoOcupados) {
  const resp = await fetch(`http://localhost:3001/clases/${idClase}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ocupados: nuevoOcupados })
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  return await resp.json();
}