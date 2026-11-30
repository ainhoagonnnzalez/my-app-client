import { Link } from "react-router-dom";

function ErrorPage() {
  return (
    <div>
      <h1>Algo ha salido mal</h1>
      <p>Ha habido un problema con el servidor. Inténtalo de nuevo en unos minutos.</p>

      <Link to="/">Volver al inicio</Link>
    </div>
  );
}

export default ErrorPage;