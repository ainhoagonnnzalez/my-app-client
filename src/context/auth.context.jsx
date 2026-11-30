import { createContext, useEffect, useState } from "react";
import service from "../services/index.services";

const AuthContext = createContext();
function AuthWrapper(props) {
  const [loggedUser, setLoggedUser] = useState(null);
  const [isAuthenticating, setIsAuthenticating] = useState(true);

  const authenticateUser = async () => {
    // Buscamos la pulsera en el navegador
    const authToken = localStorage.getItem("authToken");

    // Si no hay pulsera, no hay nadie logueado
    if (!authToken) {
      setLoggedUser(null);
      console.log("No hay token guardado");
      setIsAuthenticating(false);
      return;
    }

    try {
      // Le enseñamos la pulsera al backend
      const response = await service.get("/auth/verify");

      // Si es buena, apuntamos en la pizarra quién es
      console.log("Token válido:", response.data);
      setLoggedUser(response.data);
      setIsAuthenticating(false);
    } catch (error) {
      // Si es falsa o ha caducado, la pizarra se queda en blanco
      console.log("Token no válido");
      setLoggedUser(null);
      setIsAuthenticating(false);
    }
  };
  useEffect(() => {
    authenticateUser();
  }, []); // lo dejamos vacío porque solo queremos que se ejecute al cargar la página

  if (isAuthenticating) {
    return <h2>...Authenticating</h2>;
  }
  return (
    <AuthContext.Provider value={{ loggedUser, setLoggedUser, authenticateUser }}>
      {props.children}
    </AuthContext.Provider>
  );
}

export { AuthContext, AuthWrapper };
