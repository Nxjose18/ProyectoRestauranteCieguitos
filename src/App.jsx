import './App.css';
import { Routes, Route } from "react-router-dom";
import Principal from "./paginas/PaginaPrincipal";
import Carta from "./paginas/PaginaCartas";
import Reservas from "./paginas/PaginaReserva";
import { useState } from "react";
import LoginModal from "./componentes/login";

function App() {

  const [mostrarLogin, setMostrarLogin] = useState(false);

  return (
    <div className="App">

      <Routes>

        <Route 
          path="/" 
          element={<Principal abrirLogin={() => setMostrarLogin(true)} />} 
        />

        <Route 
          path="/carta" 
          element={<Carta abrirLogin={() => setMostrarLogin(true)} />} 
        />

        <Route 
          path="/reservas" 
          element={<Reservas abrirLogin={() => setMostrarLogin(true)} />} 
        />

      </Routes>

      {mostrarLogin && (
        <LoginModal cerrar={() => setMostrarLogin(false)} />
      )}

    </div>
  );
}

export default App;