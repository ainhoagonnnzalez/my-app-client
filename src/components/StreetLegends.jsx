import { useState } from "react";
import { Link } from "react-router-dom";
import "./StreetLegends.css";

const photos = [
  "/images/legends/legend-1.webp",
  "/images/legends/legend-2.webp",
  "/images/legends/legend-3.webp",
  "/images/legends/legend-4.webp",
  "/images/legends/legend-5.webp",
];

function StreetLegends() {
  // La foto que está abierta en grande (null = ninguna)
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section className="leyendas">
      <div className="leyendas-cabecera">
        <p className="leyendas-etiqueta">Street legends</p>
        <h2>Clásicos que nacieron para correr</h2>
        <p className="leyendas-texto">
          Motores tocados, llantas anchas y cero miedo a perder originalidad.
          El restomod llevado al extremo.
        </p>
      </div>

      <div className="leyendas-carrusel">
        {photos.map((photo) => (
          <button
            key={photo}
            className="leyendas-foto"
            onClick={() => setSelectedPhoto(photo)}
          >
            <img src={photo} alt="Coche clásico" loading="lazy" />
          </button>
        ))}
      </div>

      <div className="leyendas-boton">
        <Link to="/builds/new" className="boton-link leyendas-link">Configura una leyenda</Link>
      </div>

      {/* FOTO EN GRANDE: solo aparece si hay una seleccionada */}
      {selectedPhoto && (
        <div className="leyendas-visor" onClick={() => setSelectedPhoto(null)}>
          <button className="leyendas-cerrar">✕</button>
          <img src={selectedPhoto} alt="Coche clásico" />
        </div>
      )}
    </section>
  );
}

export default StreetLegends;