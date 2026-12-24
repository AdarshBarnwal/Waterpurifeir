import { useState } from "react";
import "./Dashboard.css";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Category from "./Category";
import Addbanner from "./Addbanner";
import Services from "./Services";
const sidebar = [
  { name: "🖼️  Banner", link: "/admin/banner" },
  { name: "🖼️  Banner 2", link: "/admin/banner2" },
  { name: "🖼️  Banner 3", link: "/admin/banner3" },
  { name: "📂  Categories", link: "/admin/category" },
  { name: "🃏  Services Card", link: "/admin/services-card" }
];

function Dashboard() {
  const nav = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (link) => {
    nav(link);
    setMenuOpen(false);
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-logo">
          <div>
            <h2>⚙️ Admin</h2>
            <span>Management Panel</span>
          </div>
          {/* Hamburger — visible only on mobile via CSS */}
          <button
            className="sidebar-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <div className={`sidebar-nav ${menuOpen ? "open" : ""}`}>
          {sidebar.map((item, index) => (
            <button
              key={index}
              onClick={() => handleNav(item.link)}
              className={location.pathname === item.link ? "active" : ""}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="admin-content">
        <Routes>
          <Route index element={<Navigate to="banner" replace />} />
          <Route path="/banner" element={<Addbanner key="banner" title="Banner" endpoint="add-banner" />} />
          <Route path="/banner2" element={<Addbanner key="banner2" title="Banner 2" endpoint="add-banner2" />} />
          <Route path="/banner3" element={<Addbanner key="banner3" title="Banner 3" endpoint="add-banner3" />} />
          <Route path="/category" element={<Category key="banner3" title="Banner 3" endpoint="add-banner3" />} />
          <Route path="services-card" element={<Services key="Service" title="Services" endpoint="add-services-card" />} />
        </Routes>
      </div>
    </div>
  );
}

export default Dashboard;
  