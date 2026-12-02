import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/auth.context";
import "./Navbar.css";

function Navbar() {
  const { loggedUser, authenticateUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    localStorage.removeItem("authToken");
    await authenticateUser();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">PATINA</Link>

      <div className="navbar-links">
        <Link to="/gallery">Galería</Link>
        {loggedUser && (
          <>
            <Link to="/builds/new">Nueva build</Link>
            <Link to="/my-builds">Mis builds</Link>
          </>
        )}
      </div>

      <div className="navbar-usuario">
        {loggedUser ? (
          <>
            <Link to="/profile">Hola, {loggedUser.username}</Link>
            <button className="btn-secundario" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup" className="navbar-signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;