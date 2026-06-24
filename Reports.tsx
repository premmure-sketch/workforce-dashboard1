import LineChartWidget from "../components/charts/LineChartWidget";
import AreaChartWidget from "../components/charts/AreaChartWidget";

export default function Reports() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <LineChartWidget />
      <AreaChartWidget />
    </div>
  );
}