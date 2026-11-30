import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import service from "../services/index.services";
import BuildCard from "../components/BuildCard";

function GalleryPage() {
  const [builds, setBuilds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [type, setType] = useState("");
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    getBuilds();
  }, [type, search]);

  const getBuilds = async () => {
    try {
      const response = await service.get("/builds", {
        params: { type: type, search: search },
      });
      setBuilds(response.data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  return (
    <div>
      <h1>Galería</h1>

      <div>
        <button onClick={() => setType("")}>Todos {type === "" && "✓"}</button>
        <button onClick={() => setType("purist")}>Purista {type === "purist" && "✓"}</button>
        <button onClick={() => setType("restomod")}>Restomod {type === "restomod" && "✓"}</button>
      </div>

      <input
        type="text"
        placeholder="Buscar por nombre..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {isLoading && <p>Cargando...</p>}

      {!isLoading && builds.length === 0 && <p>No hay builds que coincidan.</p>}

      {builds.map((build) => {
        return <BuildCard key={build._id} build={build} />;
      })}
    </div>
  );
}

export default GalleryPage;