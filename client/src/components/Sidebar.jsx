import {
  BriefcaseBusiness,
  LayoutDashboard,
  ClipboardList,
  LogOut,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";

export default function Sidebar({ activeTab, setActiveTab }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Overview",
      icon: LayoutDashboard,
      id: "overview",
    },
    {
      name: "Applications",
      icon: ClipboardList,
      id: "applications",
    },
    {
      name: "Analytics",
      icon: TrendingUp,
      id: "analytics",
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <BriefcaseBusiness size={24} />
        </div>

        <div>
          <h2>CareerTrack</h2>
          <span>Your career companion</span>
        </div>
      </div>

      <div className="sidebar-label">WORKSPACE</div>

      <nav className="sidebar-nav">
        {menuItems.map(({ name, icon: Icon, id }) => (
          <button
            key={id}
            className={`sidebar-link ${
              activeTab === id ? "active" : ""
            }`}
            onClick={() => setActiveTab(id)}
          >
            <Icon size={20} />
            <span>{name}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-tip">
          <TrendingUp size={22} />
          <h4>Keep moving forward!</h4>
          <p>Every application brings you closer to your next opportunity.</p>
        </div>

        <button
          className="sidebar-link logout-link"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}