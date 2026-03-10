import { FaUser, FaCalendarAlt, FaClock, FaBuilding, FaTable, FaCommentDots } from "react-icons/fa";
import "../hojas-de-estilo/barra_pasos_reserva.css";

function PasosReserva() {
  return (
    <div className="contenedor-pasos">

      <div className="paso">
        <FaUser />
        <span>Personas</span>
      </div>

      <div className="linea"></div>

      <div className="paso">
        <FaCalendarAlt />
        <span>Fecha</span>
      </div>

      <div className="linea"></div>

      <div className="paso">
        <FaClock />
        <span>Hora</span>
      </div>

      <div className="linea"></div>

      <div className="paso activo">
        <FaBuilding />
        <span>Sede</span>
      </div>

      <div className="linea"></div>

      <div className="paso">
        <FaTable />
        <span>Mesa</span>
      </div>

      <div className="linea"></div>

      <div className="paso">
        <FaCommentDots />
        <span>Tus datos</span>
      </div>

    </div>
  );
}

export default PasosReserva;