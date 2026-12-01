import { Link } from "react-router-dom";
import "./BuildCard.css";

function BuildCard(props) {
  const { build } = props;

  // Buscamos la pintura entre las piezas para saber qué foto mostrar
  const paint = build.parts.find((part) => part.category === "paint");
  const image = paint && paint.image ? paint.image : "/images/cars/mustang-rojo.webp";

  return (
    <Link to={`/builds/${build._id}`} className="build-card">
      <div className="build-card-imagen">
        <img src={image} alt={build.name} />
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