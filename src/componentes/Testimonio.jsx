import React from "react";
import '../hojas-de-estilo/Testimonio.css'; // Importaremos los estilos más adelante


function Testimonio(props) {
  return (
    <div className="card card-skew">
      <div className="contenido">
        <img className="foto-img" src={require(`../imagenes/img-${props.imagensede}.jpg`)}
          alt={`Foto de ${props.imagennombre}`}
          />
        <div className="info info-center">
          <h1 className="nombre">{props.nombre}</h1>
          <div class="estrellas">{props.estrellas}</div>
        </div>
      </div>

    </div>
  );
}




export default Testimonio;
