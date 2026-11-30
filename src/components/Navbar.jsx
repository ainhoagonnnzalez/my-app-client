import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/auth.context";
function Navbar() {
    const { loggedUser } = useContext(AuthContext);
  return (
    <nav>
      <Link to="/">Garaje</Link>
      <Link to="/gallery">Galería</Link>
      <Link to="/builds/new">Nueva build</Link>
      <Link to="/my-builds">Mis builds</Link>
      <Link to="/login">Login</Link>
      <Link to="/signup">Signup</Link>
      <p>{loggedUser ? `Hola, ${loggedUser.username}` : "No hay nadie logueado"}</p>
    </nav>
  );
}

export default Navbar;