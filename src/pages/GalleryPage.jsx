import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import service from "../services/index.services";
import BuildCard from "../components/BuildCard";
import "./GalleryPage.css";

// Botones de filtro: el texto que se ve y el valor que mandamos al backend
const filters = [
  { value: "", label: "Todos" },
  { value: "purist", label: "Purista" },
  { value: "restomod", label: "Restomod" },
];

function GalleryPage() {
  const [builds, setBuilds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [type, setType] = useState("");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Cada vez que cambia el filtro o la búsqueda, volvemos a pedir las builds
  useEffect(() => {
    getBuilds();
  }, [type, search]);

  const getBuilds = async () => {
    try {
      const response = await service.get("/builds", { params: { type, search } });
      setBuilds(response.data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  return (
    <div className="contenedor">
      <div className="galeria-cabecera">
        <div>
          <p className="texto-suave">Builds de la comunidad</p>
          <h1>Galería</h1>
        </div>

        <input
          type="text"
          className="galeria-buscador"
          placeholder="Buscar por nombre..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="galeria-filtros">
        {filters.map((filter) => (
          <button
            key={filter.label}
            className={type === filter.value ? "filtro filtro-activo" : "filtro"}
            onClick={() => setType(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {isLoading && <p>Cargando...</p>}

      {!isLoading && builds.length === 0 && (
        <p className="texto-suave">No hay builds que coincidan con tu búsqueda.</p>
      )}

      <div className="galeria-lista">
        {builds.map((build) => (
          <BuildCard key={build._id} build={build} />
        ))}
      </div>
    </div>
  );
}

export default GalleryPage;