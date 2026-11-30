import { useState } from "react";
import { useNavigate } from "react-router-dom";
import service from "../services/index.services";

function SignupPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);

  const navigate = useNavigate();

  const handleSignup = async (event) => {
    // 1. Evitamos que la página se recargue
    event.preventDefault();

    // 2. Preparamos los datos con los mismos nombres que espera el backend
    const newUser = {
      username: username,
      email: email,
      password: password,
    };

    try {
      // 3. Los enviamos a POST /api/auth/signup
      await service.post("/auth/signup", newUser);

      // 4. Si todo va bien, vamos al login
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
    <div>
      <h1>Crear cuenta</h1>

      <form onSubmit={handleSignup}>
        <label>Nombre de usuario</label>
        <input
          type="text"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />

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
        <button type="submit">Registrarme</button>
      </form>
    </div>
  );
}

export default SignupPage;
