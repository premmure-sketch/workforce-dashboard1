import { createBrowserRouter } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Dashboard from "../pages/Dashboard";
import Workforce from "../pages/Workforce";
import Skills from "../pages/Skills";
import Reports from "../pages/Reports";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      { path: "/", element: <Dashboard /> },
      { path: "/workforce", element: <Workforce /> },
      { path: "/skills", element: <Skills /> },
      { path: "/reports", element: <Reports /> },
    ],
  },
]);