import "./CarImage.css";

function CarImage(props) {
  const { parts, alt } = props;

  // Buscamos la pintura y las llantas entre las piezas
  const paint = parts.find((part) => part.category === "paint");
  const wheels = parts.find((part) => part.category === "wheels");

  const carImage = paint && paint.image ? paint.image : "/images/cars/mustang-rojo.webp";
  const wheelImage = wheels && wheels.image ? wheels.image : null;

  return (
    <div className="coche-imagen">
      <img src={carImage} alt={alt} className="coche-imagen-foto" />

      {wheelImage && (
        <>
          <img src={wheelImage} alt="" className="coche-imagen-llanta coche-imagen-delantera" />
          <img src={wheelImage} alt="" className="coche-imagen-llanta coche-imagen-trasera" />
        </>
      )}
    </div>
  );
}

export default CarImage;