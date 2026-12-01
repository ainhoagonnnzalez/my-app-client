import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import service from "../services/index.services";
import BuildCard from "../components/BuildCard";

function HomePage() {
  const [latestBuilds, setLatestBuilds] = useState([]);

  useEffect(() => {
    getLatestBuilds();
  }, []);

  const getLatestBuilds = async () => {
    try {
      const response = await service.get("/builds", { params: { limit: 3 } });
      setLatestBuilds(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>PATINA</h1>
      <p>Restaura o modifica un clásico pieza a pieza.</p>
      <p>¿Conservas su historia o lo modernizas? Cada decisión cambia sus prestaciones, su originalidad y su valor.</p>

      <Link to="/builds/new">Empieza tu build</Link>
      <Link to="/gallery">Ver la galería</Link>

      <h2>Últimas builds</h2>

      {latestBuilds.length === 0 && <p>Todavía no hay builds.</p>}

      {latestBuilds.map((build) => {
        return <BuildCard key={build._id} build={build} />;
      })}
    </div>
  );
}

export default HomePage;