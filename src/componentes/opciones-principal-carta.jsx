import React from "react";
import '../hojas-de-estilo/opciones_principal_carta.css'
function OpcionesCarta(props) {
    return(
        <button className="btn_opcion">
          <img src={require(`../imagenes/img-${props.imagen}.png`)}
          alt={`Foto de ${props.nombre}`}
          />
          <span className="nombre-plato">{props.nombre}</span>
        </button>

    )
}

export default OpcionesCarta