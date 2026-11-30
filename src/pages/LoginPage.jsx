import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import service from "../services/index.services";
import { AuthContext } from "../context/auth.context";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);

  const navigate = useNavigate();
  const { authenticateUser } = useContext(AuthContext);

  const handleLogin = async (event) => {
    event.preventDefault();

    const userCredentials = {
      email: email,
      password: password,
    };

    try {
      // 1. Enviamos los datos al backend
      const response = await service.post("/auth/login", userCredentials);

      // 2. Guardamos la pulsera en el navegador
      localStorage.setItem("authToken", response.data.authToken);

      // 3. Avisamos a la pizarra para que apunte quién ha entrado
      await authenticateUser();

      // 4. La llevamos a la página principal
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
    <div>
      <h1>Iniciar sesión</h1>

      <form onSubmit={handleLogin}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <label>Contraseña</label>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        {errorMessage && <p>{errorMessage}</p>}

        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}

export default LoginPage;
