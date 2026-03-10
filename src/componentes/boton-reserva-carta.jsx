import React from "react";
import '../hojas-de-estilo/boton-reserva-carta.css'
function BotonRCarta(props) {
    return(
      <button className="boton_reserva_carta" onClick={props.onClick}>
        !Reserva Ahora¡
      </button>

    )
}

export default BotonRCarta