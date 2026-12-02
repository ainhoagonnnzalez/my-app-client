import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import service from "../services/index.services";
import "./ProfilePage.css";

function ProfilePage() {
  const [user, setUser] = useState(null);
  const [builds, setBuilds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const userResponse = await service.get("/users/me");
      const buildsResponse = await service.get("/builds/mine");
      setUser(userResponse.data);
      setBuilds(buildsResponse.data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  // Se ejecuta cuando eliges un archivo en el input
  const handleAvatarChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Comprobamos el formato y el tamaño antes de enviarla
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      setUploadError("Formato no válido. Usa una imagen JPG, PNG o WEBP.");
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setUploadError("La imagen es demasiado grande (máximo 3 MB).");
      return;
    }

    setUploadError("");
    setIsUploading(true);

    try {
      // 1. Subimos la imagen a Cloudinary (a través de nuestro backend)
      const uploadData = new FormData();
      uploadData.append("image", file);
      const uploadResponse = await service.post("/upload", uploadData);

      // 2. Guardamos el enlace en el usuario
      const userResponse = await service.put("/users/me", {
        avatar: uploadResponse.data.imageUrl,
      });

      setUser(userResponse.data);
    } catch (error) {
      console.log(error);
      setUploadError("No se ha podido subir la imagen. Prueba con otra.");
    }

    setIsUploading(false);
  };

  if (isLoading) {
    return <p className="contenedor">Cargando...</p>;
  }

  // Estadísticas a partir de sus builds
  const puristCount = builds.filter((build) => build.type === "purist").length;
  const restomodCount = builds.filter((build) => build.type === "restomod").length;
  const memberSince = new Date(user.createdAt).toLocaleDateString("es-ES", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="contenedor perfil">
      {/* CABECERA: foto + nombre */}
      <section className="perfil-cabecera">
        <div className="perfil-avatar">
          {user.avatar ? (
            <img src={user.avatar} alt={user.username} />
          ) : (
            <span>{user.username[0].toUpperCase()}</span>
          )}
        </div>

        <div>
          <p className="texto-suave">Miembro desde {memberSince}</p>
          <h1>{user.username}</h1>

          {/* El input está escondido; el label hace de botón */}
          <label className="boton-link boton-link-claro perfil-subir">
            {isUploading ? "Subiendo..." : "Cambiar foto"}
            <input
              type="file"
              accept="image/jpeg, image/png, image/webp"
              onChange={handleAvatarChange}
              disabled={isUploading}
            />
          </label>

          {uploadError && <p className="mensaje-error">{uploadError}</p>}
        </div>
      </section>

      {/* TARJETAS */}
      <section className="perfil-tarjetas">
        <div className="tarjeta">
          <h3>Mis datos</h3>
          <ul className="perfil-datos">
            <li>
              <span className="texto-suave">Usuario</span>
              <span>{user.username}</span>
            </li>
            <li>
              <span className="texto-suave">Email</span>
              <span>{user.email}</span>
            </li>
            <li>
              <span className="texto-suave">Rol</span>
              <span>{user.role === "admin" ? "Administrador" : "Usuario"}</span>
            </li>
          </ul>
        </div>

        <div className="tarjeta">
          <h3>Mi garaje</h3>
          <div className="perfil-stats">
            <div>
              <p className="perfil-numero">{builds.length}</p>
              <p className="texto-suave">Builds</p>
            </div>
            <div>
              <p className="perfil-numero">{puristCount}</p>
              <p className="texto-suave">Puristas</p>
            </div>
            <div>
              <p className="perfil-numero">{restomodCount}</p>
              <p className="texto-suave">Restomod</p>
            </div>
          </div>
          <Link to="/my-builds" className="boton-link">Ver mis builds</Link>
        </div>
      </section>
    </div>
  );
}

export default ProfilePage;