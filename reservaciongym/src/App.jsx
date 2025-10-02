import React from 'react'
import AppRoutes from "./routes/AppRoutes.jsx";
import { SesionProvider } from "./context/SesionContext.jsx";
import "./styles/ui.css";

function App() {


  return (
    <>
      <SesionProvider>
      <AppRoutes/>
    </SesionProvider>
   
    </>
  )
}

export default App
