import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import service from "../services/index.services";
import calculateBuild from "../utils/calculateBuild";
import StatsChart from "../components/StatsChart";
import { AuthContext } from "../context/auth.context";
import "./ConfiguratorPage.css";

const categories = [
  { key: "paint", label: "Pintura" },
  { key: "wheels", label: "Llantas" },
  { key: "engine", label: "Motor" },
  { key: "brakes", label: "Frenos" },
  { key: "suspension", label: "Suspensión" },
];

// Foto que se usa si una pintura no tiene imagen
const defaultImage = "/images/cars/mustang-rojo.png";

function ConfiguratorPage() {
  const { buildId } = useParams();
  const navigate = useNavigate();
  const { loggedUser } = useContext(AuthContext);

  const [car, setCar] = useState(null);
  const [parts, setParts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedParts, setSelectedParts] = useState({});
  const [name, setName] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [errors, setErrors] = useState([]);
  const [activeCategory, setActiveCategory] = useState("paint"); // pestaña abierta
  const [previousImage, setPreviousImage] = useState(null); // foto de abajo

  const isEditing = buildId !== undefined;

  useEffect(() => {
    getData();
  }, [buildId]);

  const getData = async () => {
    try {
      setIsLoading(true);
      let baseCar;
      let buildParts = [];

      if (isEditing) {
        const buildResponse = await service.get(`/builds/${buildId}`);
        const build = buildResponse.data;

        if (build.owner._id !== loggedUser._id) {
          navigate("/my-builds");
          return;
        }

        baseCar = build.car;
        buildParts = build.parts;
        setName(build.name);
        setIsPublic(build.isPublic);
      } else {
        const carsResponse = await service.get("/cars");
        baseCar = carsResponse.data[0];
        setName("");
        setIsPublic(true);
      }

      const partsResponse = await service.get(`/cars/${baseCar._id}/parts`);
      const allParts = partsResponse.data;

      const initialSelection = {};
      if (isEditing) {
        buildParts.forEach((part) => {
          initialSelection[part.category] = part._id;
        });
      } else {
        categories.forEach((category) => {
          const firstPart = allParts.find(
            (part) => part.category === category.key,
          );
          if (firstPart) {
            initialSelection[category.key] = firstPart._id;
          }
        });
      }

      setCar(baseCar);
      setParts(allParts);
      setSelectedParts(initialSelection);
      setErrors([]);
      setPreviousImage(null);
      setActiveCategory("paint");
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  // Busca la pintura por su id y devuelve su foto
  const getPaintImage = (paintId) => {
    const paint = parts.find((part) => part._id === paintId);
    if (paint && paint.image) {
      return paint.image;
    }
    return defaultImage;
  };

  const handleSelectPart = (categoryKey, partId) => {
    // Si cambiamos de pintura, la foto que se veía pasa a ser la de abajo
    if (categoryKey === "paint" && partId !== selectedParts.paint) {
      setPreviousImage(getPaintImage(selectedParts.paint));
    }
    setSelectedParts({ ...selectedParts, [categoryKey]: partId });
  };

  const handleSave = async (event) => {
    event.preventDefault();
    const partIds = Object.values(selectedParts);

    try {
      if (isEditing) {
        await service.put(`/builds/${buildId}`, {
          name,
          parts: partIds,
          isPublic,
        });
        navigate(`/builds/${buildId}`);
      } else {
        const response = await service.post("/builds", {
          name,
          car: car._id,
          parts: partIds,
          isPublic,
        });
        navigate(`/builds/${response.data._id}`);
      }
    } catch (error) {
      if (error.response && error.response.status === 400) {
        if (error.response.data.errors) {
          setErrors(error.response.data.errors);
        } else {
          setErrors([error.response.data.message]);
        }
      } else {
        navigate("/error");
      }
    }
  };

  if (isLoading) {
    return <p className="contenedor">Cargando...</p>;
  }

  const selectedIds = Object.values(selectedParts);
  const chosenParts = parts.filter((part) => selectedIds.includes(part._id));
  const calculated = calculateBuild(car, chosenParts);
  const currentImage = getPaintImage(selectedParts.paint);
  // Llanta elegida: si tiene imagen, la ponemos encima de las ruedas de la foto
  const wheelPart = parts.find((part) => part._id === selectedParts.wheels);
  const wheelImage = wheelPart && wheelPart.image ? wheelPart.image : null;
  const categoryParts = parts.filter(
    (part) => part.category === activeCategory,
  );

  return (
    <div className="configurador">
      {/* ESCENA: el coche grande */}
      <section className="config-escena">
        <p className="config-fondo-nombre">{car.model}</p>

        <div
          className={
            activeCategory === "wheels"
              ? "config-coche zoom-rueda"
              : "config-coche"
          }
        >
          {previousImage && (
            <img src={previousImage} alt="" className="coche-anterior" />
          )}
          <img
            key={currentImage}
            src={currentImage}
            alt={`${car.brand} ${car.model}`}
            className="coche-actual"
          />
          {wheelImage && (
            <>
              <img
                key={`delantera-${wheelImage}`}
                src={wheelImage}
                alt=""
                className="llanta llanta-delantera"
              />
              <img
                key={`trasera-${wheelImage}`}
                src={wheelImage}
                alt=""
                className="llanta llanta-trasera"
              />
            </>
          )}
        </div>
      </section>

      {/* CABECERA: nombre del coche y precio */}
      <section className="config-cabecera contenedor">
        <div>
          <p className="texto-suave">
            {isEditing ? "Editando build" : "Nueva build"}
          </p>
          <h1>
            {car.brand} {car.model}
          </h1>
          <p className="texto-suave">
            {car.year} · {calculated.type === "purist" ? "Purista" : "Restomod"}{" "}
            · Originalidad {calculated.originality}%
          </p>
        </div>

        <div className="config-precio">
          <p className="texto-suave">Valor estimado</p>
          <p className="config-precio-numero">
            {calculated.estimatedValue.toLocaleString("es-ES")}{" "}
            <span className="moneda">€</span>
          </p>{" "}
          <p className="texto-suave">
            Inversión: {calculated.totalPrice.toLocaleString("es-ES")} €
          </p>
        </div>
      </section>

      {/* TARJETAS */}
      <section className="config-tarjetas contenedor">
        {/* Opciones con pestañas */}
        <div className="tarjeta">
          <div className="config-pestanas">
            {categories.map((category) => (
              <button
                key={category.key}
                className={
                  activeCategory === category.key
                    ? "pestana pestana-activa"
                    : "pestana"
                }
                onClick={() => setActiveCategory(category.key)}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="config-lista">
            {categoryParts.map((part) => (
              <button
                key={part._id}
                className={
                  selectedParts[activeCategory] === part._id
                    ? "opcion opcion-activa"
                    : "opcion"
                }
                onClick={() => handleSelectPart(activeCategory, part._id)}
              >
                {activeCategory === "paint" && (
                  <span
                    className="muestra-color"
                    style={{ backgroundColor: part.svgValue }}
                  ></span>
                )}
                <span className="opcion-nombre">{part.name}</span>
                <span className="texto-suave">
                  {part.price === 0
                    ? "De serie"
                    : `${part.price.toLocaleString("es-ES")} €`}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Ficha técnica */}
        <div className="tarjeta">
          <h3>Ficha técnica</h3>
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Original</th>
                <th>Tu build</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Potencia</td>
                <td>{car.baseStats.power} CV</td>
                <td>{calculated.stats.power} CV</td>
              </tr>
              <tr>
                <td>0-100 km/h</td>
                <td>{car.baseStats.acceleration} s</td>
                <td>{calculated.stats.acceleration} s</td>
              </tr>
              <tr>
                <td>Velocidad punta</td>
                <td>{car.baseStats.topSpeed} km/h</td>
                <td>{calculated.stats.topSpeed} km/h</td>
              </tr>
              <tr>
                <td>Peso</td>
                <td>{car.baseStats.weight} kg</td>
                <td>{calculated.stats.weight} kg</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Gráfico */}
        <div className="tarjeta">
          <h3>Original vs tu build</h3>
          <StatsChart original={car.baseStats} build={calculated.stats} />
        </div>

        {/* Guardar */}
        <div className="tarjeta">
          <h3>Guardar build</h3>
          <form onSubmit={handleSave}>
            <label>
              Nombre
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>

            <label className="config-check">
              <input
                type="checkbox"
                checked={isPublic}
                onChange={(event) => setIsPublic(event.target.checked)}
              />
              Pública (aparece en la galería)
            </label>

            {errors.length > 0 && (
              <ul className="mensaje-error">
                {errors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            )}

            <button type="submit">
              {isEditing ? "Guardar cambios" : "Guardar build"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default ConfiguratorPage;
