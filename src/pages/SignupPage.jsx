import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import service from "../services/index.services";
import "./AuthPage.css";

function SignupPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const handleSignup = async (event) => {
    event.preventDefault();
    const newUser = { username, email, password };

    try {
      await service.post("/auth/signup", newUser);
      navigate("/login");
    } catch (error) {
      console.log(error);
      if (error.response && error.response.status === 400) {
        setErrorMessage(error.response.data.message);
      } else {
        navigate("/error");
      }
    }
  };

  return (
    <div className="auth-pagina">
      <div className="tarjeta auth-tarjeta">
        <h1>Crear cuenta</h1>
        <p className="texto-suave">Regístrate para empezar a restaurar o modificar tu clásico.</p>

        <form onSubmit={handleSignup}>
          <label>
            Nombre de usuario
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>

          <label>
            Contraseña
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          {errorMessage && <p className="mensaje-error">{errorMessage}</p>}

          <button type="submit">Crear cuenta</button>
        </form>

        <p className="auth-cambiar">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}

export default SignupPage;