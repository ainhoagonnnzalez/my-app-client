import { Link } from "react-router-dom";

function BuildCard(props) {
  const { build } = props;

  return (
    <div>
      <h3>{build.name}</h3>
      <p>
        {build.car.brand} {build.car.model} ({build.car.year})
      </p>
      <p>
        {build.type === "purist" ? "Purista" : "Restomod"} · Originalidad{" "}
        {build.originality} · {build.stats.power} CV
      </p>
      {build.owner.username && <p>Por {build.owner.username}</p>}
      <Link to={`/builds/${build._id}`}>Ver build</Link>
    </div>
  );
}

export default BuildCard;