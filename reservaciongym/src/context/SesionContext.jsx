import React, { createContext, useContext, useEffect, useState } from "react";

const SesionContext = createContext();

export function SesionProvider({ children }) {
  const [usuarioActual, setUsuarioActual] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    try {
      const guardado = localStorage.getItem("usuarioActual");
      if (guardado) {
        const parseado = JSON.parse(guardado);
        if (parseado && typeof parseado === "object") {
          setUsuarioActual(parseado);
        }
      }
    } catch (e) {
      console.error("No se pudo leer la sesión almacenada:", e);

    } finally {
      setCargando(false);
    }
  }, []);

  function iniciarSesionContexto(u) {
    setUsuarioActual(u);
    localStorage.setItem("usuarioActual", JSON.stringify(u));
  }

  function cerrarSesionContexto() {
    setUsuarioActual(null);
    localStorage.removeItem("usuarioActual");
  }
  return (
    <SesionContext.Provider
      value={{
        usuario: usuarioActual,
        iniciar: iniciarSesionContexto,
        cerrar: cerrarSesionContexto,
        cargando, // ← NUEVO: úsalo en tus rutas protegidas
      }}
    >
      {children}
    </SesionContext.Provider>
  );
}

export function useSesion() {
  return useContext(SesionContext);
}
