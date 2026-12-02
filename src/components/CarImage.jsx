import "./CarImage.css";

// Convierte la posición guardada en la base de datos en estilos CSS
function wheelStyle(position) {
  return {
    left: `${position.x}%`,
    top: `${position.y}%`,
    width: `${position.width}%`,
  };
}

function CarImage(props) {
  const { car, parts, alt } = props;

  const paint = parts.find((part) => part.category === "paint");
  const wheels = parts.find((part) => part.category === "wheels");

  // La foto se construye con el coche y el color
  const color = paint && paint.colorKey ? paint.colorKey : "rojo";
  const carImage = `/images/cars/${car.slug}-${color}.webp`;
  const wheelImage = wheels && wheels.image ? wheels.image : null;

  return (
    <div className="coche-imagen">
      <img src={carImage} alt={alt} className="coche-imagen-foto" />

      {wheelImage && car.wheelPositions && (
        <>
          <img src={wheelImage} alt="" className="coche-imagen-llanta" style={wheelStyle(car.wheelPositions.front)} />
          <img src={wheelImage} alt="" className="coche-imagen-llanta" style={wheelStyle(car.wheelPositions.rear)} />
        </>
      )}
    </div>
  );
}

export default CarImage;