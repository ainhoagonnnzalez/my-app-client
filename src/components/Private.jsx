import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/auth.context";

function Private(props) {
  const { loggedUser } = useContext(AuthContext);

  // Si hay alguien logueado, enseñamos la página
  if (loggedUser) {
    return props.children;
  }

  // Si no, lo mandamos al login
  return <Navigate to="/login" />;
}

export default Private;