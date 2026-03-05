import './App.css';
import OpcionPrincipal from './componentes/opciones-principal-carta';
import logomenu from './imagenes/logo.png';
import imgprincipal from './imagenes/imagen-plato-principal.png'

function App() {
  return (
    <div className="App">
      <header className='nav-bar'>
        <div className='barra-menu-logo'>
            <img alt='logo' src={logomenu}/>
        </div>
        <div className='nav-menu-opciones'>
             
            <ul>
              <button className='btn-login'>Login</button>
              <button className='btn-registro'>Registro</button>
              <li><a>Home</a></li>
              <li><a>Reservas</a></li>
              <li><a>Carta</a></li>
              <li><a>Contacto</a></li>
            </ul>
        </div>
      </header>
      <main className='cuerpo'>
      <section className='seccion-principal'>
        <div className='conenedor-principal'>
          <div className='texto-principal'>
            <img alt='logo' src={logomenu}></img>
            <p>“Cocina que sabe a amor casero”</p>
            <button className='btn-r'>Reservar</button>
            <button className='btn-c'>Ver Carta</button>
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
            <OpcionPrincipal
              imagen='pizza'
              nombre='pizza'
            />
            <OpcionPrincipal
              imagen='pollo'
              nombre='pollo'
            />
            <OpcionPrincipal
              imagen='hamburguesa'
              nombre='hamburguesa'
            />
            <OpcionPrincipal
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

export default App;
