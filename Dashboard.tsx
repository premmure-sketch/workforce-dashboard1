import KPICard from "../components/kpi/KPICard";
import LineChartWidget from "../components/charts/LineChartWidget";
import AreaChartWidget from "../components/charts/AreaChartWidget";
import PieChartWidget from "../components/charts/PieChartWidget";
import DonutChartWidget from "../components/charts/DonutChartWidget";

export default function Dashboard() {
  return (
    <div className="space-y-6">

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KPICard title="Employees" value="1250" />
        <KPICard title="Attrition" value="12%" />
        <KPICard title="Hiring Rate" value="8%" />
        <KPICard title="Skill Coverage" value="91%" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <LineChartWidget />
        <AreaChartWidget />
        <PieChartWidget />
        <DonutChartWidget />
      </div>

    </div>
  );
}