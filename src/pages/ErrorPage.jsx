import { Link } from "react-router-dom";
import "./StatusPage.css";

function ErrorPage() {
  return (
    <div className="estado">
      <p className="estado-fondo">500</p>
      <h1>Algo ha salido mal</h1>
      <p className="texto-suave">
        Ha habido un problema con el servidor. Inténtalo de nuevo en unos minutos.
      </p>
      <div className="estado-botones">
        <Link to="/" className="boton-link">Volver al inicio</Link>
      </div>
    </div>
  );
}

export default ErrorPage;