import React from "react";
import "../hojas-de-estilo/login_modal.css";
import logomenu from '../imagenes/logo.png';

function LoginModal({ cerrar }) {
  return (
    <div className="overlay_login">
      <div className="contenedor_login">        
        <p>Iniciar Sesión</p>
        <div className="formulario">
        <input type="text" placeholder="Usuario" />
        <input type="password" placeholder="Contraseña" />

        <button>Ingresar</button>
        <button onClick={cerrar}>Cerrar</button>
        </div>

        <img alt="logomenu" src={logomenu}/>
      </div>
      
    </div>
  );
}

export default LoginModal;