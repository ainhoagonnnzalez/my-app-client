import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import service from "../services/index.services";
import calculateBuild from "../utils/calculateBuild";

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

  useEffect(() => {
    getCarAndParts();
  }, []);

  const getCarAndParts = async () => {
    try {
      // 1. Pedimos los coches activos y cogemos el primero
      const carsResponse = await service.get("/cars");
      const firstCar = carsResponse.data[0];

      // 2. Pedimos las piezas de ese coche
      const partsResponse = await service.get(`/cars/${firstCar._id}/parts`);

      // 3. Lo guardamos en los estados
      setCar(firstCar);
      setParts(partsResponse.data);

      // 4. Por defecto, elegimos la primera pieza de cada categoría
      const initialSelection = {};
      categories.forEach((category) => {
        const firstPart = partsResponse.data.find((part) => {
          return part.category === category.key;
        });
        initialSelection[category.key] = firstPart._id;
      });
      setSelectedParts(initialSelection);

      setIsLoading(false);
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  // Elegir una pieza: copiamos lo elegido y cambiamos solo esa categoría
  const handleSelectPart = (categoryKey, partId) => {
    setSelectedParts({ ...selectedParts, [categoryKey]: partId });
  };

  // Guardar la build en el backend
  const handleSave = async () => {
    const newBuild = {
      name: name,
      car: car._id,
      parts: Object.values(selectedParts),
      isPublic: isPublic,
    };

    try {
      const response = await service.post("/builds", newBuild);
      navigate(`/builds/${response.data._id}`);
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

  // Los ids de las piezas elegidas
  const selectedIds = Object.values(selectedParts);

  // Las piezas completas que corresponden a esos ids
  const chosenParts = parts.filter((part) => {
    return selectedIds.includes(part._id);
  });

  // Los números de la build (vista previa; el backend vuelve a calcularlos al guardar)
  const calculated = calculateBuild(car, chosenParts);

  return (
    <div>
      <h1>Configurador</h1>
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

      <button onClick={handleSave}>Guardar build</button>
    </div>
  );
}

export default ConfiguratorPage;