import { Link } from "react-router-dom";
import CarImage from "./CarImage";
import "./BuildCard.css";

function BuildCard(props) {
  const { build } = props;

  return (
    <Link to={`/builds/${build._id}`} className="build-card">
      <div className="build-card-imagen">
        <CarImage car={build.car} parts={build.parts} alt={build.name} />
      </div>

      <div className="build-card-info">
        <div className="build-card-cabecera">
          <h3>{build.name}</h3>
          <span className={build.type === "purist" ? "etiqueta etiqueta-purista" : "etiqueta etiqueta-restomod"}>
            {build.type === "purist" ? "Purista" : "Restomod"}
          </span>
        </div>

        <p className="texto-suave">
          {build.car.brand} {build.car.model} · {build.car.year}
        </p>

        <div className="build-card-datos">
          <div>
            <p className="texto-suave">Originalidad</p>
            <p>{build.originality}%</p>
          </div>
          <div>
            <p className="texto-suave">Potencia</p>
            <p>{build.stats.power} CV</p>
          </div>
          <div>
            <p className="texto-suave">Valor</p>
            <p>{build.estimatedValue.toLocaleString("es-ES")} €</p>
          </div>
        </div>

        {build.owner && build.owner.username && (
          <p className="texto-suave build-card-autor">Por {build.owner.username}</p>
        )}
      </div>
    </Link>
  );
}

export default BuildCard;