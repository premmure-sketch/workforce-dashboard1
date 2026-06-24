import { AreaChart, Area, ResponsiveContainer } from "recharts";

const data = [{ v: 20 }, { v: 40 }, { v: 30 }];

export default function AreaChartWidget() {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3>Attrition Trend</h3>
      <ResponsiveContainer width="100%" height={120}>
        <AreaChart data={data}>
          <Area dataKey="v" fill="#f87171" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}