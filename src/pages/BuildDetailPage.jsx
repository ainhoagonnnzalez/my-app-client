import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import service from "../services/index.services";
import { AuthContext } from "../context/auth.context";
import StatsChart from "../components/StatsChart";

function BuildDetailPage() {
  const [build, setBuild] = useState(null);
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [newCommentText, setNewCommentText] = useState("");
  const [commentError, setCommentError] = useState(null);
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const { buildId } = useParams();
  const navigate = useNavigate();
  const { loggedUser } = useContext(AuthContext);

  useEffect(() => {
    getBuild();
    getComments();
  }, [buildId]);

  // Build 

  const getBuild = async () => {
    try {
      const response = await service.get(`/builds/${buildId}`);
      setBuild(response.data);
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

  const handleDeleteBuild = async () => {
    try {
      await service.delete(`/builds/${buildId}`);
      navigate("/my-builds");
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  // Comentarios 

  const getComments = async () => {
    try {
      const response = await service.get(`/comments?build=${buildId}`);
      setComments(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleCreateComment = async (event) => {
    event.preventDefault();

    try {
      await service.post("/comments", { text: newCommentText, build: buildId });
      setNewCommentText("");
      setCommentError(null);
      getComments();
    } catch (error) {
      console.log(error);
      if (error.response && error.response.status === 400) {
        setCommentError(error.response.data.message);
      } else {
        navigate("/error");
      }
    }
  };

  const handleStartEdit = (comment) => {
    setEditingCommentId(comment._id);
    setEditingText(comment.text);
  };

  const handleCancelEdit = () => {
    setEditingCommentId(null);
    setEditingText("");
  };

  const handleUpdateComment = async (commentId) => {
    try {
      await service.put(`/comments/${commentId}`, { text: editingText });
      handleCancelEdit();
      getComments();
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await service.delete(`/comments/${commentId}`);
      getComments();
    } catch (error) {
      console.log(error);
      navigate("/error");
    }
  };

  if (isLoading) {
    return <h2>Cargando...</h2>;
  }

  const isOwner = loggedUser && loggedUser._id === build.owner._id;
  const isAdmin = loggedUser && loggedUser.role === "admin";

  return (
    <div>
      <h1>{build.name}</h1>
      <h2>
        {build.car.brand} {build.car.model} ({build.car.year})
      </h2>
      <p>Creada por: {build.owner.username}</p>
      <p>Tipo: {build.type === "purist" ? "Purista" : "Restomod"}</p>

      {isOwner && (
        <div>
          <Link to={`/builds/${build._id}/edit`}>Editar</Link>
          <button onClick={handleDeleteBuild}>Borrar</button>
        </div>
      )}

      <h3>Piezas</h3>
      <ul>
        {build.parts.map((part) => {
          return (
            <li key={part._id}>
              {part.name} · {part.price} €
            </li>
          );
        })}
      </ul>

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
        </tbody>
      </table>
      <StatsChart original={build.car.baseStats} build={build.stats} />

      <p>Precio de las piezas: {build.totalPrice} €</p>
      <p>Originalidad: {build.originality} / 100</p>
      <p>Valor estimado: {build.estimatedValue} €</p>

      
      <h3>Comentarios ({comments.length})</h3>

      {comments.length === 0 && <p>Todavía no hay comentarios.</p>}

      {comments.map((comment) => {
        const isAuthor = loggedUser && loggedUser._id === comment.author._id;
        const isEditing = editingCommentId === comment._id;

        return (
          <div key={comment._id}>
            <strong>{comment.author.username}</strong>

            {isEditing ? (
              <div>
                <input
                  type="text"
                  value={editingText}
                  onChange={(event) => setEditingText(event.target.value)}
                />
                <button onClick={() => handleUpdateComment(comment._id)}>Guardar</button>
                <button onClick={handleCancelEdit}>Cancelar</button>
              </div>
            ) : (
              <p>{comment.text}</p>
            )}

            {isAuthor && !isEditing && (
              <button onClick={() => handleStartEdit(comment)}>Editar</button>
            )}

            {(isAuthor || isAdmin) && (
              <button onClick={() => handleDeleteComment(comment._id)}>Borrar</button>
            )}
          </div>
        );
      })}

      {loggedUser ? (
        <form onSubmit={handleCreateComment}>
          <input
            type="text"
            placeholder="Escribe un comentario..."
            value={newCommentText}
            onChange={(event) => setNewCommentText(event.target.value)}
          />
          {commentError && <p>{commentError}</p>}
          <button type="submit">Comentar</button>
        </form>
      ) : (
        <p>
          <Link to="/login">Inicia sesión</Link> para comentar.
        </p>
      )}
    </div>
  );
}

export default BuildDetailPage;