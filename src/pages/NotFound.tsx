import { Link } from "react-router-dom";
import { Eyebrow } from "../components/Eyebrow";

export function NotFound() {
  return (
    <div className="page">
      <Eyebrow>ERROR 404</Eyebrow>
      <h1 className="page-title">Pagina no encontrada</h1>
      <p className="page-subtitle">
        La ruta que buscas no existe o fue movida.
      </p>
      <Link to="/flights" className="btn btn--primary btn--sm">
        Volver a vuelos
      </Link>
    </div>
  );
}
