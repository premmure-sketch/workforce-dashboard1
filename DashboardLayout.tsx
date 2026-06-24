import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar/Sidebar";

export default function DashboardLayout() {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <main className="flex-1 bg-gray-100 p-4 overflow-auto">
        <h1 className="text-2xl font-bold mb-4">
          Workforce Analytics Dashboard
        </h1>
        <Outlet />
      </main>
    </div>
  );
}