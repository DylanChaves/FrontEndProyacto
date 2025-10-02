import  { useState } from 'react'
import Encabezado from "../components/Header.jsx";
import { registrar, iniciarSesion } from "../services/authService.jsx";
import { useNavigate } from "react-router-dom";
import { useSesion } from "../context/SesionContext.jsx";
import "../styles/LoginRegistroPage.css";

function LoginRegistroPage() {

  const [modoFormulario, setModoFormulario] = useState("login"); // "login" | "registro"
  const [formulario, setFormulario] = useState({ nombre: "", email: "", telefono: "", contrasena: "" });
  const [msg, setMsg] = useState({ tipo: "", texto: "" });  // ← mensajes inline
  const [cargando, setCargando] = useState(false);          // ← evita doble envío
  const { iniciar } = useSesion();
  const navigate = useNavigate();

  function actualizarCampo(e) {
    const { name, value } = e.target;
    setFormulario(prev => ({ ...prev, [name]: value }));
  }

  function emailValido(email) {
    return /\S+@\S+\.\S+/.test(email);
  }

  async function enviar(e) {
    e.preventDefault();
    if (cargando) return;

    setMsg({ tipo: "", texto: "" });

    // Validaciones comunes
    if (!formulario.email || !formulario.contrasena) {
      return setMsg({ tipo: "error", texto: "Completa correo y contraseña." });
    }
    if (!emailValido(formulario.email)) {
      return setMsg({ tipo: "error", texto: "Ingresa un correo válido." });
    }
    if (formulario.contrasena.length < 6) {
      return setMsg({ tipo: "error", texto: "La contraseña debe tener al menos 6 caracteres." });
    }

    try {
      setCargando(true);

      if (modoFormulario === "registro") {
        if (!formulario.nombre) {
          return setMsg({ tipo: "error", texto: "Completa tu nombre para registrarte." });
        }
        const nuevo = await registrar({ ...formulario, rol: "cliente" });
        if (!nuevo?.id) {
          return setMsg({ tipo: "error", texto: "No se pudo registrar. Intenta de nuevo." });
        }
        setMsg({ tipo: "exito", texto: "Registro exitoso. Ahora inicia sesión." });
        setModoFormulario("login");
        // Opcional: limpiar contraseña al pasar a login
        setFormulario(prev => ({ ...prev, contrasena: "" }));
      } else {
        const u = await iniciarSesion(formulario.email, formulario.contrasena);
        if (!u) {
          return setMsg({ tipo: "error", texto: "Credenciales inválidas." });
        }
        iniciar(u);
        if (u.rol === "admin") navigate("/admin");
        else if (u.rol === "coach") navigate("/coach");
        else navigate("/cliente");
      }
    } catch (err) {
      console.error(err);
      setMsg({ tipo: "error", texto: "Error en la autenticación. Intenta nuevamente." });
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="contenedor">
      <Encabezado />
      <div className="caja">
        <div className="pestanias">
          <button
            className={"chip " + (modoFormulario === "login" ? "activa" : "")}
            onClick={() => { setModoFormulario("login"); setMsg({ tipo: "", texto: "" }); }}
            type="button"
          >
            Iniciar Sesión
          </button>
          <button
            className={"chip " + (modoFormulario === "registro" ? "activa" : "")}
            onClick={() => { setModoFormulario("registro"); setMsg({ tipo: "", texto: "" }); }}
            type="button"
          >
            Registrarse
          </button>
        </div>

        {/* Mensaje inline */}
        {msg.texto && <div className={`mensaje ${msg.tipo}`}>{msg.texto}</div>}

        <form className="formulario" onSubmit={enviar} noValidate>
          {modoFormulario === "registro" && (
            <>
              <label>Nombre</label>
              <input
                name="nombre"
                value={formulario.nombre}
                onChange={actualizarCampo}
                placeholder="Tu nombre"
                autoComplete="name"
              />
              <label>Teléfono</label>
              <input
                name="telefono"
                value={formulario.telefono}
                onChange={actualizarCampo}
                placeholder="Ej: 8888-8888"
                autoComplete="tel"
              />
            </>
          )}

          <label>Correo</label>
          <input
            name="email"
            type="email"
            value={formulario.email}
            onChange={actualizarCampo}
            placeholder="correo@dominio.com"
            autoComplete="email"
          />

          <label>Contraseña</label>
          <input
            name="contrasena"
            type="password"
            value={formulario.contrasena}
            onChange={actualizarCampo}
            placeholder="Mínimo 6 caracteres"
            autoComplete={modoFormulario === "login" ? "current-password" : "new-password"}
          />

          <button className="btn primario" type="submit" disabled={cargando}>
            {cargando ? "Procesando…" : (modoFormulario === "login" ? "Entrar" : "Crear cuenta")}
          </button>
        </form>
      </div>
    </div>
  )
}

export default LoginRegistroPage