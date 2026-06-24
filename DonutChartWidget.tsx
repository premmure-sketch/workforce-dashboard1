import { PieChart, Pie } from "recharts";

const data = [
  { v: 91 },
  { v: 9 },
];

export default function DonutChartWidget() {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3>Skill Coverage</h3>
      <PieChart width={200} height={150}>
        <Pie data={data} dataKey="v" innerRadius={40} outerRadius={60} />
      </PieChart>
    </div>
  );
}