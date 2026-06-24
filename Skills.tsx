import PieChartWidget from "../components/charts/PieChartWidget";
import DonutChartWidget from "../components/charts/DonutChartWidget";

export default function Skills() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <PieChartWidget />
      <DonutChartWidget />
    </div>
  );
}