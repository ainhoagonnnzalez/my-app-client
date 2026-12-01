import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import service from "../services/index.services";
import { AuthContext } from "../context/auth.context";
import "./AuthPage.css";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const { authenticateUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const response = await service.post("/auth/login", { email, password });
      localStorage.setItem("authToken", response.data.authToken);
      await authenticateUser();
      navigate("/");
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
        <h1>Iniciar sesión</h1>
        <p className="texto-suave">Entra para guardar y editar tus builds.</p>

        <form onSubmit={handleLogin}>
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

          <button type="submit">Entrar</button>
        </form>

        <p className="auth-cambiar">
          ¿No tienes cuenta? <Link to="/signup">Regístrate</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;