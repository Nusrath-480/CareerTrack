import { CalendarDays } from "lucide-react";
import { useAuth } from "../context/useAuth";

const titles = {
  overview: "Overview",
  applications: "My Applications",
  analytics: "Analytics",
};

const date = new Date().toLocaleDateString("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default function Navbar({ activeTab }) {
  const { user } = useAuth();

  return (
    <header className="dashboard-navbar">
      <div>
        <h2>{titles[activeTab] || "Dashboard"}</h2>

        <div className="navbar-date">
          <CalendarDays size={15} />
          <span>{date}</span>
        </div>
      </div>

      <div className="navbar-profile">
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase() || "U"}
        </div>

        <div className="profile-info">
          <strong>{user?.name}</strong>
          <span>Job Seeker</span>
        </div>
      </div>
    </header>
  );
}