import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import service from "../services/index.services";
import BuildCard from "../components/BuildCard";

function MyBuildsPage() {
  const [builds, setBuilds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    getMyBuilds();
  }, []);

  const getMyBuilds = async () => {
    try {
      const response = await service.get("/builds/mine");
      setBuilds(response.data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  const handleDelete = async (buildId) => {
    try {
      await service.delete(`/builds/${buildId}`);
      getMyBuilds();
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  if (isLoading) {
    return <h2>Cargando...</h2>;
  }

  return (
    <div>
      <h1>Mis builds</h1>

      {builds.length === 0 && (
        <p>
          Todavía no tienes builds. <Link to="/builds/new">Crea la primera</Link>
        </p>
      )}

      {builds.map((build) => {
        return (
          <div key={build._id}>
            <BuildCard build={build} />
            {!build.isPublic && <p>Privada</p>}
            <Link to={`/builds/${build._id}/edit`}>Editar</Link>
            <button onClick={() => handleDelete(build._id)}>Borrar</button>
          </div>
        );
      })}
    </div>
  );
}

export default MyBuildsPage;