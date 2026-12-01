import { Link } from "react-router-dom";
import "./StatusPage.css";

function NotFoundPage() {
  return (
    <div className="estado">
      <p className="estado-fondo">404</p>
      <h1>Esta página no existe</h1>
      <p className="texto-suave">
        Puede que el enlace esté mal escrito o que la build se haya borrado.
      </p>
      <div className="estado-botones">
        <Link to="/" className="boton-link">Volver al inicio</Link>
        <Link to="/gallery" className="boton-link boton-link-claro">Ver la galería</Link>
      </div>
    </div>
  );
}

export default NotFoundPage;