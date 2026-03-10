
import OpcionPrincipal from '../componentes/opciones-principal-carta';
import logomenu from '../imagenes/logo.png';
import imgprincipal from '../imagenes/imagen-plato-principal.png'
import Botones from '../componentes/botones';
import NavBar from '../componentes/nav-bar';
import '../hojas-de-estilo/PaginaPrincipal.css';
import { useNavigate } from "react-router-dom";

function PaginaPrincipal({ abrirLogin }) {
  const navigate = useNavigate();
  return (
    
    <div className="App">
       <NavBar abrirLogin={abrirLogin}></NavBar>
      <main className='cuerpo'>
      <section className='seccion-principal'>
        <div className='conenedor-principal'>
          <div className='texto-principal'>
            <img alt='logo' src={logomenu}></img>
            <p>“Cocina que sabe a amor casero”</p>
            <div className='botones-principal'>
             <Botones onClick={() => navigate("/carta")} textob="Ver Carta"/>
             <Botones onClick={() => navigate("/reservas")} textob="Reservar"/>  
            </div>

          </div>
          <div className='imagen-principal'>
            <img alt='plato' src={imgprincipal}></img>
          </div>
        </div>

       <div className='opciones-carta'>
          <div className='opciones-carta-texto'>
            <p className='titulo-opcion'>CARTA</p>
            <p>¿LISTO PARA ELEGIR TU BOCADO?</p>
          </div>
          <div className='opciones-carta-btn'>
            <OpcionPrincipal onClick={() => navigate("/carta")}
              imagen='pizza'
              nombre='pizza'
            />
            <OpcionPrincipal onClick={() => navigate("/carta")}
              imagen='pollo'
              nombre='pollo'
            />
            <OpcionPrincipal onClick={() => navigate("/carta")}
              imagen='hamburguesa'
              nombre='hamburguesa'
            />
            <OpcionPrincipal onClick={() => navigate("/carta")}
              imagen='anticucho'
              nombre='anticucho'
            />
            
          </div>
       </div>
      </section>
      </main>
    </div>
  );
}

export default PaginaPrincipal;
