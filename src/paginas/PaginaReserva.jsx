
import Testimonio from '../componentes/Testimonio.jsx';
import Testimonio2 from '../componentes/Testimonio2.jsx';
import PasosReserva from '../componentes/barra_pasos_reserva';
import NavBar from '../componentes/nav-bar';
import '../hojas-de-estilo/PaginaReserva.css'
function PaginaReserva({ abrirLogin }) {

  return (
    
    <div className="App">
       <NavBar abrirLogin={abrirLogin}></NavBar>
      <main className='cuerpo3'>
        <section className='seccion_reserva'>
          <PasosReserva></PasosReserva>
              <section className="pro">
              
                <h1 className='siep'>Elija su sede favorita</h1>
                <h1 className='siep'>────────────────────────</h1>
                <a href="#">                
                  <Testimonio className="a"
                  imagensede="sede"
                  imagennombre="sede"                  
                  nombre="SJM"
                  estrellas="★★★★"
                  /></a>
                <a href="">
                  <Testimonio2 className="a"
                  nombre="Surco"
                  imagensede="sede"
                  imagennombre="sede"
                  estrellas="★★★★"
                  />
                </a>
                <a href="">
                <Testimonio className="a"
                  nombre="Lurin"
                  imagensede="sede"
                  imagennombre="sede"
                  estrellas="★★★★★"></Testimonio>
                </a> 
            </section>
                
        </section>
      </main>
      
    </div>
  );
}

export default PaginaReserva;
