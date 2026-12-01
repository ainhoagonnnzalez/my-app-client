import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import service from "../services/index.services";
import BuildCard from "../components/BuildCard";
import "./MyBuildsPage.css";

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
    const confirmed = window.confirm("Are you sure you want to delete?");
    if (!confirmed) return;
    try {
      await service.delete(`/builds/${buildId}`);
      getMyBuilds(); // volvemos a pedir la lista para que desaparezca la borrada
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  return (
    <div className="contenedor">
      <div className="mis-builds-cabecera">
        <div>
          <p className="texto-suave">Tu garaje</p>
          <h1>Mis builds</h1>
        </div>
        <Link to="/builds/new" className="boton-link">Nueva build</Link>
      </div>

      {isLoading && <p>Cargando...</p>}

      {!isLoading && builds.length === 0 && (
        <div className="tarjeta mis-builds-vacio">
          <p>Todavía no tienes ninguna build.</p>
          <Link to="/builds/new" className="boton-link">Crear mi primera build</Link>
        </div>
      )}

      <div className="mis-builds-lista">
        {builds.map((build) => (
          <div key={build._id} className="mis-builds-item">
            <BuildCard build={build} />

            <div className="mis-builds-acciones">
              {!build.isPublic && <span className="mis-builds-privada">Privada</span>}
              <Link to={`/builds/${build._id}/edit`} className="boton-link boton-link-claro">
                Editar
              </Link>
              <button className="btn-secundario" onClick={() => handleDelete(build._id)}>
                Borrar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyBuildsPage;