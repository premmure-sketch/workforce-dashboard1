import { LineChart, Line, ResponsiveContainer } from "recharts";

const data = [{ v: 10 }, { v: 30 }, { v: 20 }, { v: 50 }];

export default function LineChartWidget() {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3>Hiring Trend</h3>
      <ResponsiveContainer width="100%" height={120}>
        <LineChart data={data}>
          <Line dataKey="v" stroke="#4f46e5" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}