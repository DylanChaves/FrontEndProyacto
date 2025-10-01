import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginRegistroPage from "../pages/LoginRegistroPage.jsx";
import AdminHomePage from "../pages/AdminHomePage.jsx";
import ClienteHomePage from "../pages/ClienteHomePage.jsx";
import CoachPanelPage from "../pages/CoachPanelPage.jsx";
import { useSesion } from "../context/SesionContext.jsx";


function AppRoutes() {
    const { usuario, cargando } = useSesion();

  function RutaProtegida({ children, rol }) {
    if (cargando) return <div className="caja">Cargando sesión…</div>;
    if (!usuario) return <Navigate to="/" replace />;
    if (rol && usuario.rol !== rol) return <Navigate to="/" replace />;
    return children;
  }
  return (
    <Router>
      <Routes>
        {}
        <Route
          path="/"
          element={
            usuario
              ? <Navigate to={`/${usuario.rol}`} replace />
              : <LoginRegistroPage />
          }
        />

        <Route
          path="/admin"
          element={
            <RutaProtegida rol="admin">
              <AdminHomePage />
            </RutaProtegida>
          }
        />

        <Route
          path="/cliente"
          element={
            <RutaProtegida rol="cliente">
              <ClienteHomePage />
            </RutaProtegida>
          }
        />

        <Route
          path="/coach"
          element={
            <RutaProtegida rol="coach">
              <CoachPanelPage />
            </RutaProtegida>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default AppRoutes