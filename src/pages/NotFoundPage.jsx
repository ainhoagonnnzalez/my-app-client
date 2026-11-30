import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div>
      <h1>404</h1>
      <h2>Esta página no existe</h2>
      <p>Puede que la build se haya borrado o que la dirección esté mal escrita.</p>

      <Link to="/">Volver al inicio</Link>
      <Link to="/gallery">Ir a la galería</Link>
    </div>
  );
}

export default NotFoundPage;