import React from "react";
import '../hojas-de-estilo/barra_menu_cartas.css'
function BarraMenuCartas(props) {
    return(
        <div className="contenedor_Menu">
            <button className="btn" >PIZAA</button>
            <button className="btn">HAMBURGUESAS</button>
            <button className="btn" >  POLLOS A LA BRAZA</button>
            <button className="btn" >  ANTICUCHOS</button>
        </div>

    )
}

export default BarraMenuCartas