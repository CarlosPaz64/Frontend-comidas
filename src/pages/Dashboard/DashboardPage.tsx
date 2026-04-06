// src/pages/Dashboard/DashboardPage.tsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { DashboardTemplate } from "../../components/templates/DashboardTemplate";
import { PedidoList } from "../../components/organisms/PedidoList/PedidoList";
import { SolicitudesPanel } from "../../components/organisms/SolicitudesPanel/SolicitudesPanel";
import { usePedidoStore } from "../../store/pedidoStore";
import { useAuthStore } from "../../store/authStore";
import { useAppStatusStore } from "../../store/appStatusStore";
import { Button } from "../../components/atoms/Button/Button";
import { PedidoRepository } from "../../infrastructure/repositories/PedidoRepository";
import "./DashboardPage.css";

const repo = new PedidoRepository();

export const DashboardPage = () => {
  const { cargarPedidos, fechaActual } = usePedidoStore();
  const { logout } = useAuthStore();
  const { bloqueado, cargando, fetchEstado, bloquear, desbloquear } = useAppStatusStore();
  const navigate = useNavigate();

  useEffect(() => {
    cargarPedidos();
    fetchEstado();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleToggleBloqueo = async () => {
    if (bloqueado) {
      await desbloquear();
      toast.success("✅ Aplicación desbloqueada", {
        position: "top-right",
        autoClose: 3000,
      });
    } else {
      await bloquear();
      toast.warning("🔒 Aplicación bloqueada", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  return (
    <DashboardTemplate>
      {/* Toastify container — solo uno por página */}
      <ToastContainer />

      {/* ── Navbar ── */}
      <nav className="dash-nav">
        <span className="dash-nav__brand">🍴 FoodAdmin</span>

        <div className="dash-nav__links">
          <button className="dash-nav__link dash-nav__link--active">
            Dashboard
          </button>
          <button className="dash-nav__link" onClick={() => navigate("/menu")}>
            Menú semanal
          </button>
          <button className="dash-nav__link" onClick={() => navigate("/settings")}>
            Cambiar PIN
          </button>
        </div>

        {/* ── Botón bloqueo dinámico ── */}
        <button
          className={`dash-nav__lock ${bloqueado ? "dash-nav__lock--locked" : ""}`}
          onClick={handleToggleBloqueo}
          disabled={cargando}
        >
          {cargando
            ? "⏳ Procesando…"
            : bloqueado
              ? "🔓 Desbloquear app"
              : "🔒 Bloquear app"}
        </button>

        <button className="dash-nav__logout" onClick={handleLogout}>
          Cerrar sesión →
        </button>
      </nav>

      {/* ── Banner de estado ── */}
      {bloqueado && (
        <div className="dash-banner dash-banner--locked">
          🔒 La aplicación está bloqueada — los colaboradores no pueden enviar pedidos
        </div>
      )}

      {/* ── Acciones de exportación ── */}
      <div className="dash-actions">
        <Button label="📊 Exportar Excel" onClick={() => repo.descargarExcel(fechaActual)} />
        <Button label="📄 Exportar PDF" onClick={() => repo.descargarPDF(fechaActual)} />
      </div>

      <PedidoList />
      <SolicitudesPanel />
    </DashboardTemplate>
  );
};