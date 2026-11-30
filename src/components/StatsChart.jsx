import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

function StatsChart(props) {
  const { original, build } = props;

  const data = [
    { name: "Potencia (CV)", Original: original.power, Build: build.power },
    { name: "Velocidad punta (km/h)", Original: original.topSpeed, Build: build.topSpeed },
  ];

  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="Original" fill="#8a8a8a" />
          <Bar dataKey="Build" fill="#b3202a" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default StatsChart;