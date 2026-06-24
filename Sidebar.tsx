import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow p-4">
      <nav className="flex flex-col gap-3">
        <Link to="/">Dashboard  </Link>
        <Link to="/workforce">Workforce  </Link>
        <Link to="/skills">Skills  </Link>
        <Link to="/reports">Reports</Link>
      </nav>
    </aside>
  );
}