import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import service from "../services/index.services";
import BuildCard from "../components/BuildCard";
import IntroVideo from "../components/IntroVideo";
import "./HomePage.css";
import StreetLegends from "../components/StreetLegends";

function HomePage() {
  const [latestBuilds, setLatestBuilds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getLatestBuilds();
  }, []);

  const getLatestBuilds = async () => {
    try {
      const response = await service.get("/builds", { params: { limit: 3 } });
      setLatestBuilds(response.data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  return (
    <div className="home">
      {/* PORTADA: el vídeo que avanza con el scroll */}
      <IntroVideo />

      {/* Lo que aparece al terminar la animación */}
      <section className="home-hero">
        <p className="texto-suave">Configurador de coches clásicos</p>
        <p className="home-intro">
          Restaura o modifica un clásico pieza a pieza y descubre cómo cambian su
          rendimiento, su originalidad y su valor.
        </p>

        <div className="home-botones">
          <Link to="/builds/new" className="boton-link">Empieza tu build</Link>
          <Link to="/gallery" className="boton-link boton-link-claro">Ver la galería</Link>
        </div>
      </section>

      {/* EL DILEMA */}
      <section className="contenedor">
        <h2>¿Purista o restomod?</h2>
        <div className="home-dilema">
          <div className="tarjeta">
            <p className="home-etiqueta">Purista</p>
            <h3>Conservar la historia</h3>
            <p>
              Piezas originales y de época. El coche pierde poco rendimiento, pero
              mantiene su originalidad y su valor de colección.
            </p>
          </div>

          <div className="tarjeta">
            <p className="home-etiqueta">Restomod</p>
            <h3>Clásico por fuera, moderno por dentro</h3>
            <p>
              Motores actuales, mejores frenos y suspensión. Gana potencia y
              fiabilidad, pero cada cambio le resta originalidad.
            </p>
          </div>
        </div>
      </section>
            <StreetLegends />

      {/* ÚLTIMAS BUILDS */}
      <section className="contenedor">
        <div className="home-titulo-builds">
          <h2>Últimas builds</h2>
          <Link to="/gallery">Ver todas →</Link>
        </div>

        {isLoading && <p>Cargando...</p>}

        {!isLoading && latestBuilds.length === 0 && (
          <p className="texto-suave">Todavía no hay builds públicas. ¡Crea la primera!</p>
        )}

        <div className="home-builds">
          {latestBuilds.map((build) => (
            <BuildCard key={build._id} build={build} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;