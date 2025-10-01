export async function iniciarSesion(correo, clave) {
  const resp = await fetch(`http://localhost:3001/usuarios`);
  const usuarios = await resp.json();
  return usuarios.find(u => u.email === correo && u.contrasena === clave) || null;
}

// Registrar usuario
export async function registrar(datosUsuario) {
  try {
    const resp = await fetch(`http://localhost:3001/usuarios`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datosUsuario)
    });
    return await resp.json();
  } catch (error) {
    console.error("Error al registrar usuario", error);
    throw error;
  }
}