import React from "react";
import '../hojas-de-estilo/botones.css'

function Botones(props) {

    return(
        <button className="botones" onClick={props.onClick}>
            {props.textob}
        </button>
    )

}

export default Botones;