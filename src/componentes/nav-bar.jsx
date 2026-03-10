import React from "react";
import '../hojas-de-estilo/nav-bar.css'
import Botones from '../componentes/botones';
import logomenu from '../imagenes/logo.png';
import { Link } from "react-router-dom";

function NavBar({ abrirLogin }) {

    return(
       <header className='nav-bar'>

        <div className='barra-menu-logo'>
            <img alt='logo' src={logomenu}/>
        </div>

        <div className='nav-menu-opciones'>
             
            <ul>

              <Botones textob="Login" onClick={abrirLogin}/>
              <Botones textob='Registrarse' onClick={abrirLogin}/>

              <li><Link to="/">Home</Link></li>

              <li><Link to="/reservas">Reservas</Link></li>

              <li><Link to="/carta">Carta</Link></li>

              <li><Link to="/">Contacto</Link></li>

            </ul>

        </div>

      </header>
    )
}

export default NavBar