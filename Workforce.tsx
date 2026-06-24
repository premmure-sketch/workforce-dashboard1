import KPICard from "../components/kpi/KPICard";

export default function Workforce() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <KPICard title="Total Employees" value="1250" />
      <KPICard title="Active" value="1100" />
      <KPICard title="Inactive" value="150" />
    </div>
  );
}