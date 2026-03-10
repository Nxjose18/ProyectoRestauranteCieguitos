
import ObjetoCarta from '../componentes/objeto-carta';
import BtnReservaCarta from '../componentes/boton-reserva-carta';
import TituloCarta from '../componentes/titulo_carta';
import SubtituloCarta from '../componentes/subtitulo_carta';
import BarraMenuCartas from '../componentes/barra_menu_cartas';
import NavBar from '../componentes/nav-bar';
import '../hojas-de-estilo/PaginaCartas.css'
import { useNavigate } from "react-router-dom";

function PaginaCartas({ abrirLogin }) {
  const navigate = useNavigate();
  function crearCartas(lista) {

  const filas = [];

  for (let i = 0; i < lista.length; i += 2) {
    filas.push(lista.slice(i, i + 2));
  }

  return filas.map((fila, index) => (
    <ObjetoCarta
      key={index}

      imagen1={fila[0].imagen}
      nombre1={fila[0].nombre}
      titulop1={fila[0].titulo}
      subtitulop1={fila[0].subtitulo}

      imagen2={fila[1].imagen}
      nombre2={fila[1].nombre}
      titulop2={fila[1].titulo}
      subtitulop2={fila[1].subtitulo}
    />
  ));
}
const pizzasVegetarianas = [
  { imagen:"pizza", nombre:"pizza", titulo:"Pizza Americana", subtitulo:"Queso + Peperoni" },
  { imagen:"pizza", nombre:"pizza", titulo:"Pizza BBQ", subtitulo:"Carne + BBQ" },
  { imagen:"pizza", nombre:"pizza", titulo:"Pizza Hawaiana", subtitulo:"Piña + Jamón" },
  { imagen:"pizza", nombre:"pizza", titulo:"Pizza Especial", subtitulo:"4 Quesos" }
];

const pizzasMixtas = [
  { imagen:"pizza", nombre:"pizza", titulo:"Pizza Suprema", subtitulo:"Carne + Queso" },
  { imagen:"pizza", nombre:"pizza", titulo:"Pizza Deluxe", subtitulo:"Jamón + Tocino" },
  { imagen:"pizza", nombre:"pizza", titulo:"Pizza Familiar", subtitulo:"Pollo + Champiñones" },
  { imagen:"pizza", nombre:"pizza", titulo:"Pizza BBQ Mix", subtitulo:"Carne + BBQ" }
];
const cartasVegetarianas = crearCartas(pizzasVegetarianas);
const cartasMixtas = crearCartas(pizzasMixtas);
  return (
    
    <div className="App">
       <NavBar abrirLogin={abrirLogin}></NavBar>
      <main className='cuerpo2'>
       <section className='Seccion-carta'>
        <div className='contenerdor_btn_reserva'>
          <BtnReservaCarta onClick={() => navigate("/reservas")} textob="Reservar"/>
        </div>
        <div className='contenedor_Hamburguesa_tipo1'>
          <TituloCarta titulo="Pizzas"/>
          <SubtituloCarta subtitulo="Vegetarianas"/>
         <div className='fila-v-1'>
           {cartasVegetarianas}
         </div>
         <div className='fila-v-2'>
           {cartasMixtas}
         </div>
        </div>

        <div className='contenedor_Hamburguesa_tipo2'>
          <TituloCarta titulo="Pizzas"/>
          <SubtituloCarta subtitulo="Mixtas"/>
        <div className='fila-v-1'>
           {cartasVegetarianas}
         </div>
         <div className='fila-v-2'>
           {cartasMixtas}
         </div> 
        </div>
        <div className='contenedor_opciones_carta'>
          <BarraMenuCartas></BarraMenuCartas>
        </div>
        
       </section>
      </main>
      
    </div>
  );
}

export default PaginaCartas;
