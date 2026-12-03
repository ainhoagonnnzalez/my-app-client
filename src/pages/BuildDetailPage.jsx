import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import service from "../services/index.services";
import StatsChart from "../components/StatsChart";
import { AuthContext } from "../context/auth.context";
import CarImage from "../components/CarImage";
import "./BuildDetailPage.css";
import PaymentIntent from "../components/PaymentIntent";

// Nombre en español de cada categoría de pieza
const categoryLabels = {
  paint: "Pintura",
  finish: "Acabado",
  wheels: "Llantas",
  wheelColor: "Color de llantas",
  engine: "Motor",
  brakes: "Frenos",
  suspension: "Suspensión",
  exhaust: "Escape",
  detail: "Detalles",
};

function BuildDetailPage() {
  const { buildId } = useParams();
  const navigate = useNavigate();
  const { loggedUser } = useContext(AuthContext);

  const [build, setBuild] = useState(null);
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newComment, setNewComment] = useState("");
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [showPaymentIntent, setShowPaymentIntent] = useState(false);

  useEffect(() => {
    getData();
  }, [buildId]);

  const getData = async () => {
    try {
      const buildResponse = await service.get(`/builds/${buildId}`);
      setBuild(buildResponse.data);
      await getComments();
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      if (error.response && error.response.status === 404) {
        navigate("/not-found");
      } else {
        navigate("/error");
      }
    }
  };

  const getComments = async () => {
    const response = await service.get("/comments", { params: { build: buildId } });
    setComments(response.data);
  };

  // ---------- BUILD ----------
  const handleDeleteBuild = async () => {
    const confirmed = window.confirm("Are you sure you want to delete?");
    if (!confirmed) return;
    try {
      await service.delete(`/builds/${buildId}`);
      navigate("/my-builds");
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  // ---------- COMENTARIOS ----------
  const handleCreateComment = async (event) => {
    event.preventDefault();
    if (newComment.trim() === "") return; // no mandamos comentarios vacíos
    

    try {
      await service.post("/comments", { text: newComment, build: buildId });
      setNewComment("");
      getComments();
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  const handleStartEdit = (comment) => {
    setEditingCommentId(comment._id);
    setEditingText(comment.text);
  };

  const handleUpdateComment = async (commentId) => {
    if (editingText.trim() === "") return;

    try {
      await service.put(`/comments/${commentId}`, { text: editingText });
      setEditingCommentId(null);
      setEditingText("");
      getComments();
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  const handleDeleteComment = async (commentId) => {
    const confirmed = window.confirm("Are you sure you want to delete?");
    if (!confirmed) return;
    try {
      await service.delete(`/comments/${commentId}`);
      getComments();
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  if (isLoading) {
    return <p className="contenedor">Cargando...</p>;
  }

  // Datos que calculamos una vez cargada la build
  const isOwner = loggedUser && build.owner._id === loggedUser._id;
  const isAdmin = loggedUser && loggedUser.role === "admin";


  return (
    <div className="detalle">
      {/* ESCENA */}
      <section className="detalle-escena">
        <p className="detalle-fondo-nombre">{build.car.model}</p>
        <div className="detalle-coche">
          <CarImage car={build.car} parts={build.parts} alt={build.name} />
        </div>      </section>

      {/* CABECERA */}
      <section className="contenedor detalle-cabecera">
        <div>
          <p className="texto-suave">
            {build.car.brand} {build.car.model} · {build.car.year}
          </p>
          <h1>{build.name}</h1>
          <div className="detalle-meta">
            <span className={build.type === "purist" ? "etiqueta etiqueta-purista" : "etiqueta etiqueta-restomod"}>
              {build.type === "purist" ? "Purista" : "Restomod"}
            </span>
            {build.owner && <span className="texto-suave">Por {build.owner.username}</span>}
          </div>
        </div>

        <div className="detalle-precio">
          <p className="texto-suave">Valor estimado</p>
          <p className="detalle-precio-numero">
            {build.estimatedValue.toLocaleString("es-ES")} <span className="moneda">€</span>
          </p>
          <p className="texto-suave">Inversión: {build.totalPrice.toLocaleString("es-ES")} €</p>
        </div>
      </section>

      {/* BOTONES DEL DUEÑO */}
      {isOwner && (
        <div className="contenedor detalle-acciones">
          <Link to={`/builds/${build._id}/edit`} className="boton-link boton-link-claro">
            Editar
          </Link>
          <button className="btn-secundario" onClick={handleDeleteBuild}>
            Borrar
          </button>
        </div>
      )}

            {/* RESERVA EN EL TALLER (solo el dueño) */}
      {isOwner && (
        <section className="contenedor">
          <div className="tarjeta">
            <h3>¿Quieres hacerla realidad?</h3>
            <p className="texto-suave">
              Reserva una cita en el taller con una señal de 50 €.
            </p>
            {showPaymentIntent === false ? (
              <button onClick={() => setShowPaymentIntent(true)}>Reservar cita en el taller</button>
            ) : (
              <PaymentIntent buildId={build._id} />
            )}
          </div>
        </section>
      )}

      {/* TARJETAS */}
      <section className="contenedor detalle-tarjetas">
        <div className="tarjeta">
          <h3>Piezas</h3>
          <ul className="detalle-piezas">
            {build.parts.map((part) => (
              <li key={part._id}>
                <span className="texto-suave">{categoryLabels[part.category]}</span>
                <span>{part.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="tarjeta">
          <h3>Ficha técnica</h3>
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Original</th>
                <th>Esta build</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Potencia</td>
                <td>{build.car.baseStats.power} CV</td>
                <td>{build.stats.power} CV</td>
              </tr>
              <tr>
                <td>0-100 km/h</td>
                <td>{build.car.baseStats.acceleration} s</td>
                <td>{build.stats.acceleration} s</td>
              </tr>
              <tr>
                <td>Velocidad punta</td>
                <td>{build.car.baseStats.topSpeed} km/h</td>
                <td>{build.stats.topSpeed} km/h</td>
              </tr>
              <tr>
                <td>Peso</td>
                <td>{build.car.baseStats.weight} kg</td>
                <td>{build.stats.weight} kg</td>
              </tr>
              <tr>
                <td>Originalidad</td>
                <td>100%</td>
                <td>{build.originality}%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="tarjeta detalle-grafico">
          <h3>Original vs esta build</h3>
          <StatsChart original={build.car.baseStats} build={build.stats} />
        </div>
      </section>

      {/* COMENTARIOS */}
      <section className="contenedor">
        <h2>Comentarios ({comments.length})</h2>

        {loggedUser ? (
          <form onSubmit={handleCreateComment} className="detalle-form-comentario">
            <textarea
              rows="3"
              placeholder="¿Qué te parece esta build?"
              value={newComment}
              onChange={(event) => setNewComment(event.target.value)}
            />
            <button type="submit">Comentar</button>
          </form>
        ) : (
          <p className="texto-suave">
            <Link to="/login">Inicia sesión</Link> para dejar un comentario.
          </p>
        )}

        <div className="detalle-comentarios">
          {comments.map((comment) => {
            const isAuthor = loggedUser && comment.author && comment.author._id === loggedUser._id;

            return (
              <div key={comment._id} className="comentario">
                <div className="comentario-cabecera">
                  <strong>{comment.author ? comment.author.username : "Usuario eliminado"}</strong>
                  <span className="texto-suave">
                    {new Date(comment.createdAt).toLocaleDateString("es-ES")}
                  </span>
                </div>

                {editingCommentId === comment._id ? (
                  <div className="comentario-editando">
                    <textarea
                      rows="2"
                      value={editingText}
                      onChange={(event) => setEditingText(event.target.value)}
                    />
                    <div className="comentario-acciones">
                      <button className="boton-texto" onClick={() => handleUpdateComment(comment._id)}>
                        Guardar
                      </button>
                      <button className="boton-texto" onClick={() => setEditingCommentId(null)}>
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <p>{comment.text}</p>
                )}

                {editingCommentId !== comment._id && (isAuthor || isAdmin) && (
                  <div className="comentario-acciones">
                    {isAuthor && (
                      <button className="boton-texto" onClick={() => handleStartEdit(comment)}>
                        Editar
                      </button>
                    )}
                    <button className="boton-texto" onClick={() => handleDeleteComment(comment._id)}>
                      Borrar
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default BuildDetailPage;