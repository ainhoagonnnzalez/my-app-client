import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/auth.context";

function Navbar() {
  const { loggedUser, authenticateUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    localStorage.removeItem("authToken");
    await authenticateUser();
    navigate("/login");
  };

  return (
    <nav>
      <Link to="/">PATINA</Link>
      <Link to="/gallery">Galería</Link>

      {loggedUser ? (
        <>
          <Link to="/builds/new">Nueva build</Link>
          <Link to="/my-builds">Mis builds</Link>
          <span>Hola, {loggedUser.username}</span>
          <button onClick={handleLogout}>Cerrar sesión</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;