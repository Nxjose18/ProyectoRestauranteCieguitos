import React from "react";
import '../hojas-de-estilo/Testimonio.css'; // Importaremos los estilos más adelante

function Testimonio2(props) {
  return (
    <div className="card card-skew">
      <div className="contenido">
        <div className="info info-left">
          <h1 className="nombre">{props.nombre}</h1>
          <div class="estrellas">{props.estrellas}</div>
        </div>
        <img className="foto-img" src={require(`../imagenes/img-${props.imagensede}.jpg`)}
          alt={`Foto de ${props.imagennombre}`}
          />
      </div>

    </div>
  );
}




export default Testimonio2;
