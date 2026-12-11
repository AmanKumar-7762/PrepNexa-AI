import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  ScanSearch,
  BarChart3,
  User,
  Settings,
  LogOut,
} from "lucide-react";
import "./Sidebar.css";

const mainLinks = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "My Interviews", path: "/interviews", icon: FileText },
  { name: "Start Interview", path: "/interview-setup", icon: PlusCircle },
  { name: "Resume Analysis", path: "/resume-analysis", icon: ScanSearch },
  { name: "Performance", path: "/performance", icon: BarChart3 },
];

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  const handleNavigation = () => {
    if (window.innerWidth <= 900) {
      setOpen(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      <button
        className="common-hamburger"
        onClick={() => setOpen(!open)}
        aria-label="Toggle sidebar"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {open && (
        <div
          className="common-sidebar-overlay"
          onClick={() => setOpen(false)}
        ></div>
      )}

      <aside className={`common-sidebar ${open ? "open" : ""}`}>
        <div className="common-sidebar-brand">
          <h2>
            PrepNexa <span>AI</span>
          </h2>
        </div>

        <div className="common-sidebar-menu">
          <p className="common-sidebar-heading">MENU</p>

          {mainLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={handleNavigation}
                className={({ isActive }) =>
                  `common-sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <span className="common-sidebar-icon">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <span>{link.name}</span>
              </NavLink>
            );
          })}
        </div>

        <div className="common-sidebar-bottom">
          <p className="common-sidebar-heading">ACCOUNT</p>

          <NavLink
            to="/profile"
            onClick={handleNavigation}
            className={({ isActive }) =>
              `common-sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span className="common-sidebar-icon">
              <User size={20} strokeWidth={1.8} />
            </span>
            <span>Profile</span>
          </NavLink>

          <NavLink
            to="/settings"
            onClick={handleNavigation}
            className={({ isActive }) =>
              `common-sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span className="common-sidebar-icon">
              <Settings size={20} strokeWidth={1.8} />
            </span>
            <span>Settings</span>
          </NavLink>

          <button
            className="common-sidebar-link common-logout"
            onClick={handleLogout}
          >
            <span className="common-sidebar-icon">
              <LogOut size={20} strokeWidth={1.8} />
            </span>
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}