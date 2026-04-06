// src/components/organisms/WeeklyMenu/WeeklyMenu.tsx
import { useEffect } from "react";
import { useMenuStore } from "../../../store/menuStore";
import "./WeeklyMenu.css";

export const WeeklyMenu = () => {
  const { menu, cargando, fetchMenu } = useMenuStore();

  useEffect(() => {
     fetchMenu();
  }, []);

  if (cargando) return <p>Cargando menú...</p>;
  if (!menu)    return <p>No hay menú esta semana.</p>;

return (
  <div className="weekly-menu">
    <h2>Menú semanal</h2>
    <div className="menu-grid">
      <div><h4>Lunes</h4>     <p>{menu.lunesDesayuno}</p>     <p>{menu.lunesComida}</p></div>
      <div><h4>Martes</h4>    <p>{menu.martesDesayuno}</p>    <p>{menu.martesComida}</p></div>
      <div><h4>Miércoles</h4> <p>{menu.miercolesDesayuno}</p> <p>{menu.miercolesComida}</p></div>
      <div><h4>Jueves</h4>    <p>{menu.juevesDesayuno}</p>    <p>{menu.juevesComida}</p></div>
      <div><h4>Viernes</h4>   <p>{menu.viernesDesayuno}</p>   <p>{menu.viernesComida}</p></div>
    </div>
    <div className="weekly-menu__legend">
      <span className="weekly-menu__legend-item">
        <span className="weekly-menu__legend-dot weekly-menu__legend-dot--desayuno" />
        Desayuno
      </span>
      <span className="weekly-menu__legend-item">
        <span className="weekly-menu__legend-dot weekly-menu__legend-dot--comida" />
        Comida
      </span>
    </div>
  </div>
);
};