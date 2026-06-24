import { PieChart, Pie, Cell } from "recharts";

const data = [
  { v: 60 },
  { v: 25 },
  { v: 15 },
];

const colors = ["#6366f1", "#22c55e", "#f97316"];

export default function PieChartWidget() {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3>Skill Distribution</h3>
      <PieChart width={200} height={150}>
        <Pie data={data} dataKey="v">
          {data.map((_, i) => (
            <Cell key={i} fill={colors[i]} />
          ))}
        </Pie>
      </PieChart>
    </div>
  );
}