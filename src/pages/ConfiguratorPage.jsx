import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import service from "../services/index.services";
import calculateBuild from "../utils/calculateBuild";
import StatsChart from "../components/StatsChart";
import { AuthContext } from "../context/auth.context";

const categories = [
  { key: "paint", label: "Pintura" },
  { key: "wheels", label: "Llantas" },
  { key: "engine", label: "Motor" },
  { key: "brakes", label: "Frenos" },
  { key: "suspension", label: "Suspensión" },
];

function ConfiguratorPage() {
  const [car, setCar] = useState(null);
  const [parts, setParts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedParts, setSelectedParts] = useState({});
  const [name, setName] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [errors, setErrors] = useState([]);

  const navigate = useNavigate();
  const { buildId } = useParams();
  const { loggedUser } = useContext(AuthContext);

  // Si en la URL hay un buildId, estamos editando
  const isEditing = buildId !== undefined;

  useEffect(() => {
    getData();
  }, [buildId]);

  const getData = async () => {
    try {
      let baseCar;
      let build = null;

      if (isEditing) {
        // Editar: cargamos la build y usamos su coche
        const buildResponse = await service.get(`/builds/${buildId}`);
        build = buildResponse.data;

        // Solo la dueña puede editarla
        if (build.owner._id !== loggedUser._id) {
          navigate(`/builds/${buildId}`);
          return;
        }

        baseCar = build.car;
      } else {
        // Crear: cogemos el primer coche activo
        const carsResponse = await service.get("/cars");
        baseCar = carsResponse.data[0];
      }

      const partsResponse = await service.get(`/cars/${baseCar._id}/parts`);

      setCar(baseCar);
      setParts(partsResponse.data);

      const initialSelection = {};

      if (build) {
        // Editar: marcamos las piezas que ya tenía la build
        build.parts.forEach((part) => {
          initialSelection[part.category] = part._id;
        });
        setName(build.name);
        setIsPublic(build.isPublic);
      } else {
        // Crear: la primera pieza de cada categoría
        categories.forEach((category) => {
          const firstPart = partsResponse.data.find((part) => {
            return part.category === category.key;
          });
          initialSelection[category.key] = firstPart._id;
        });
        setName("");
        setIsPublic(true);
      }

      setSelectedParts(initialSelection);
      setErrors([]);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  const handleSelectPart = (categoryKey, partId) => {
    setSelectedParts({ ...selectedParts, [categoryKey]: partId });
  };

  const handleSave = async () => {
    const buildData = {
      name: name,
      parts: Object.values(selectedParts),
      isPublic: isPublic,
    };

    try {
      if (isEditing) {
        await service.put(`/builds/${buildId}`, buildData);
        navigate(`/builds/${buildId}`);
      } else {
        const response = await service.post("/builds", { ...buildData, car: car._id });
        navigate(`/builds/${response.data._id}`);
      }
    } catch (error) {
      console.log(error);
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
    return <h2>Cargando...</h2>;
  }

  const selectedIds = Object.values(selectedParts);

  const chosenParts = parts.filter((part) => {
    return selectedIds.includes(part._id);
  });

  const calculated = calculateBuild(car, chosenParts);

  return (
    <div>
      <h1>{isEditing ? "Editar build" : "Configurador"}</h1>
      <h2>
        {car.brand} {car.model} ({car.year})
      </h2>

      {/* Opciones por categoría */}
      {categories.map((category) => {
        const categoryParts = parts.filter((part) => {
          return part.category === category.key;
        });

        return (
          <div key={category.key}>
            <h3>{category.label}</h3>

            {categoryParts.map((part) => {
              const isSelected = selectedParts[category.key] === part._id;

              return (
                <button
                  key={part._id}
                  onClick={() => handleSelectPart(category.key, part._id)}
                >
                  {part.name} · {part.price} € {isSelected && "✓"}
                </button>
              );
            })}
          </div>
        );
      })}

      {/* Ficha técnica */}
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
      <StatsChart original={car.baseStats} build={calculated.stats} />

      <p>Precio de las piezas: {calculated.totalPrice} €</p>
      <p>Originalidad: {calculated.originality} / 100</p>
      <p>Valor estimado: {calculated.estimatedValue} €</p>
      <p>Tipo: {calculated.type === "purist" ? "Purista" : "Restomod"}</p>

      {/* Guardar */}
      <h3>Tu build</h3>

      <label>Nombre de la build</label>
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <label>
        <input
          type="checkbox"
          checked={isPublic}
          onChange={(event) => setIsPublic(event.target.checked)}
        />
        Mostrar en la galería
      </label>

      {errors.length > 0 && (
        <ul>
          {errors.map((error) => {
            return <li key={error}>{error}</li>;
          })}
        </ul>
      )}

      <button onClick={handleSave}>
        {isEditing ? "Guardar cambios" : "Guardar build"}
      </button>
    </div>
  );
}

export default ConfiguratorPage;