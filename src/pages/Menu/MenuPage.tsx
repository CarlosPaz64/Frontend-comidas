// src/pages/Menu/MenuPage.tsx
import { useEffect } from "react";
import { DashboardTemplate } from "../../components/templates/DashboardTemplate";
import { MenuEditor } from "../../components/organisms/MenuEditor/MenuEditor";
import { useMenuStore } from "../../store/menuStore";
import type { MenuSemanal } from "../../infrastructure/repositories/MenuRepository";
import { useNavigate } from "react-router-dom";
import "./MenuPage.css";

export const MenuPage = () => {
  const { menu, cargando, guardando, error, fetchMenu, guardarMenu, eliminarMenu } =
    useMenuStore();
  const navigate = useNavigate();


  useEffect(() => {
    fetchMenu();
  }, []);

  const handleGuardar = (data: MenuSemanal) => {
   guardarMenu(data);
  };

  const handleEliminar = () => {
    if (menu?.id) eliminarMenu(menu.id);
  };

  return (
    <DashboardTemplate>
      <div className="menu-page">
        <div className="menu-page__header">
          <div>
            <h1 className="menu-page__title">Menú Semanal</h1>
            <p className="menu-page__subtitle">
              Define los platillos de desayuno y comida para cada día de la semana.
            </p>
          </div>
        </div>

        <button className="dashboard__link menu-page__back-btn" onClick={() => navigate("/dashboard")}>
            Volver al inicio
          </button>

        <MenuEditor
          menu={menu}
          cargando={cargando}
          guardando={guardando}
          error={error}
          onGuardar={handleGuardar}
          onEliminar={handleEliminar}
        />
      </div>
    </DashboardTemplate>
  );
};