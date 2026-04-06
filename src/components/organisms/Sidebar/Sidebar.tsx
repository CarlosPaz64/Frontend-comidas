// src/components/organisms/Sidebar/Sidebar.tsx
import { NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../store/authStore";
import { useAppStatusStore } from "../../../store/appStatusStore";
import "./Sidebar.css";

const NAV = [
  { to: "/dashboard",  label: "Dashboard",  icon: "📊" },
  { to: "/menu",       label: "Menú",        icon: "🍽️"  },
  { to: "/settings",   label: "Ajustes",     icon: "⚙️"  },
];

export const Sidebar = () => {
  const { logout, token } = useAuthStore();
  const { bloqueado, bloquear, desbloquear, cargando } = useAppStatusStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const toggleBloqueo = () => {
    if (!token) return;
    bloqueado ? desbloquear(token) : bloquear(token);
  };

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__logo">🍴</span>
        <span className="sidebar__title">FoodAdmin</span>
      </div>

      <nav className="sidebar__nav">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? "sidebar__link--active" : ""}`
            }
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__footer">
        <button
          className={`sidebar__toggle ${bloqueado ? "sidebar__toggle--locked" : ""}`}
          onClick={toggleBloqueo}
          disabled={cargando}
        >
          {cargando ? "..." : bloqueado ? "🔒 Desbloquear" : "🔓 Bloquear App"}
        </button>

        <button className="sidebar__logout" onClick={handleLogout}>
          ↩ Cerrar sesión
        </button>
      </div>
    </aside>
  );
};