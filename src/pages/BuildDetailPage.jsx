import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import service from "../services/index.services";
import { AuthContext } from "../context/auth.context";

function BuildDetailPage() {
  const [build, setBuild] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const { buildId } = useParams();
  const navigate = useNavigate();

  const { loggedUser } = useContext(AuthContext);

  useEffect(() => {
    getBuild();
  }, [buildId]);

  const getBuild = async () => {
    try {
      const response = await service.get(`/builds/${buildId}`);
      setBuild(response.data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      if (error.response && error.response.status === 404) {
        navigate("/not-found");
      } else {
        navigate("/error");
      }
    }
  };
  const handleDelete = async () => {
    try {
      await service.delete(`/builds/${buildId}`);
      navigate("/my-builds");
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  if (isLoading) {
    return <h2>Cargando...</h2>;
  }

  const isOwner = loggedUser && loggedUser._id === build.owner._id;

  return (
    <div>
      <h1>{build.name}</h1>
      <h2>
        {build.car.brand} {build.car.model} ({build.car.year})
      </h2>
      <p>Creada por: {build.owner.username}</p>
      {isOwner && (
        <div>
          <Link to={`/builds/${build._id}/edit`}>Editar</Link>
          <button onClick={handleDelete}>Borrar</button>
        </div>
      )}
      <p>Tipo: {build.type === "purist" ? "Purista" : "Restomod"}</p>

      <h3>Piezas</h3>
      <ul>
        {build.parts.map((part) => {
          return (
            <li key={part._id}>
              {part.name} · {part.price} €
            </li>
          );
        })}
      </ul>

      <h3>Ficha técnica</h3>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Original</th>
            <th>Esta build</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Potencia</td>
            <td>{build.car.baseStats.power} CV</td>
            <td>{build.stats.power} CV</td>
          </tr>
          <tr>
            <td>0-100 km/h</td>
            <td>{build.car.baseStats.acceleration} s</td>
            <td>{build.stats.acceleration} s</td>
          </tr>
          <tr>
            <td>Velocidad punta</td>
            <td>{build.car.baseStats.topSpeed} km/h</td>
            <td>{build.stats.topSpeed} km/h</td>
          </tr>
          <tr>
            <td>Peso</td>
            <td>{build.car.baseStats.weight} kg</td>
            <td>{build.stats.weight} kg</td>
          </tr>
        </tbody>
      </table>

      <p>Precio de las piezas: {build.totalPrice} €</p>
      <p>Originalidad: {build.originality} / 100</p>
      <p>Valor estimado: {build.estimatedValue} €</p>
    </div>
  );
}

export default BuildDetailPage;
