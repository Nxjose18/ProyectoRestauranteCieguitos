import React from "react";
import '../hojas-de-estilo/titulo_sub_carta.css'
function BotonSede(props) {
    return(
        <button className="btn_sedes">
          <img src={require(`../imagenes/img-${props.imagensede}.png`)}
          alt={`Foto de ${props.nombresede}`}
          />
          <p className="nombre_sede">{props.nombresede}</p>
          <p className="estrellas_sedes">{props.estrellas}</p>
        </button>

    )
}

export default BotonSede