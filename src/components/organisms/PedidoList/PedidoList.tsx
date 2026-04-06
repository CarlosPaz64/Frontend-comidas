// src/components/organisms/PedidoList/PedidoList.tsx
import { usePedidoStore } from "../../../store/pedidoStore";
import { PedidoItem } from "../../molecules/PedidoItem/PedidoItem";
import { StatCard } from "../../molecules/StatCard/StatCard";
import { DateFilter } from "../../molecules/DateFilter/DateFilter";
import { useState, useMemo, useEffect, useRef } from "react";
import "./PedidoList.css";

const POLLING_MS = 10_000; // refresca cada 10 segundos

export const PedidoList = () => {
  const { pedidos, cargando, cargarPedidosPorFecha } = usePedidoStore();
  const [fecha, setFecha] = useState(new Date().toISOString().split("T")[0]);

  // Ref para siempre tener la fecha más reciente dentro del intervalo
  const fechaRef = useRef(fecha);
  fechaRef.current = fecha;

  // Carga inicial + polling
  useEffect(() => {
    cargarPedidosPorFecha(fechaRef.current);

    const id = setInterval(() => {
      cargarPedidosPorFecha(fechaRef.current); // usa la fecha actual del filtro
    }, POLLING_MS);

    return () => clearInterval(id); // limpia al desmontar
  }, []);

  const handleFecha = (d: string) => {
    setFecha(d);
    cargarPedidosPorFecha(d);
  };

  const handleHoy = () => {
    const hoy = new Date().toISOString().split("T")[0];
    setFecha(hoy);
    cargarPedidosPorFecha(hoy);
  };

  const totalDesayunos = useMemo(
    () => pedidos.reduce((acc, p) => acc + Number(p.desayunos), 0),
    [pedidos]
  );

  const totalComidas = useMemo(
    () => pedidos.reduce((acc, p) => acc + Number(p.comidas), 0),
    [pedidos]
  );

  const statsPorArea = useMemo(() => {
    const areas: Record<string, { desayunos: number; comidas: number }> = {};
    pedidos.forEach((p) => {
      if (!areas[p.area]) areas[p.area] = { desayunos: 0, comidas: 0 };
      areas[p.area].desayunos += Number(p.desayunos);
      areas[p.area].comidas += Number(p.comidas);
    });
    return areas;
  }, [pedidos]);

  return (
    <div className="pedido-list">

      {/* Indicador de actualización en vivo */}
      <div className="pedido-live">
        <span className="pedido-live__dot" />
        Actualizando en tiempo real
      </div>

      {/* Stats globales */}
      <div className="pedido-stats">
        <StatCard label="Total Áreas" value={Object.keys(statsPorArea).length} icon="🏢" color="blue" />
        <StatCard label="Desayunos" value={totalDesayunos} icon="☀️" color="orange" />
        <StatCard label="Comidas" value={totalComidas} icon="🍽️" color="green" />
      </div>

      {/* Filtro de fecha */}
      <div className="pedido-controls">
        <DateFilter value={fecha} onChange={handleFecha} onHoy={handleHoy} />
      </div>

      {/* Stats por área */}
      <div className="pedido-areas-grid">
        {Object.entries(statsPorArea).map(([area, s], i) => (
          <div
            key={area}
            className="pedido-area-card"
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            {/* Acento superior de color */}
            <div className="pedido-area-card__bar" />

            <div className="pedido-area-card__top">
              <span className="pedido-area-card__name">{area}</span>
              <span className="pedido-area-card__total">
                {s.desayunos + s.comidas}
              </span>
            </div>

            <div className="pedido-area-card__chips">
              <div className="pedido-area-chip pedido-area-chip--desayuno">
                <span className="pedido-area-chip__icon">☀️</span>
                <div>
                  <p className="pedido-area-chip__label">Desayunos</p>
                  <p className="pedido-area-chip__value">{s.desayunos}</p>
                </div>
              </div>
              <div className="pedido-area-chip pedido-area-chip--comida">
                <span className="pedido-area-chip__icon">🍽️</span>
                <div>
                  <p className="pedido-area-chip__label">Comidas</p>
                  <p className="pedido-area-chip__value">{s.comidas}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabla */}
      <div className="pedido-table">
        <table className="pedido-table__inner">
          <thead>
            <tr>
              <th>Área</th>
              <th>Desayunos</th>
              <th>Comidas</th>
              <th>Estado</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {cargando ? (
              <tr>
                <td colSpan={5} className="pedido-empty">
                  <span>⏳</span>
                  <p>Cargando pedidos…</p>
                </td>
              </tr>
            ) : pedidos.length === 0 ? (
              <tr>
                <td colSpan={5} className="pedido-empty">
                  <span>🍽️</span>
                  <p>No hay pedidos para esta fecha</p>
                </td>
              </tr>
            ) : (
              pedidos.map((pedido, i) => (
                <PedidoItem
                  key={pedido.id}
                  pedido={pedido}
                  index={i}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};