import React from "react";
import '../hojas-de-estilo/objeto-carta.css'

function ObjetoCarta(props) {
    return(
      <div className="contenedor_complemento">
        <div className="objeto-1">
            <img className="img_o" src={require(`../imagenes/img-${props.imagen1}.png`)}
            alt={`Foto de ${props.nombre1}`}/>
            <div className="contenedor_texto">
             <p className="titulo_plato">{props.titulop1}</p>
             <p className="subtitulo_plato">{props.subtitulop1}</p>
            </div>
        </div>
        <div className="objeto-2">
            <div className="contenedor_texto">
             <p className="titulo_plato">{props.titulop2}</p>
             <p className="subtitulo_plato">{props.subtitulop2}</p>
            </div>
            <img className="img_o" src={require(`../imagenes/img-${props.imagen2}.png`)}
            alt={`Foto de ${props.nombre2}`}/>
        </div>
            
     </div>

    )
}

export default ObjetoCarta