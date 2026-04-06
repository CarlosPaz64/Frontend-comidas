// src/components/molecules/PedidoItem/PedidoItem.tsx
import type { Pedido } from "../../../domain/entities/Pedido";
import "./PedidoItem.css";

interface Props {
  pedido: Pedido;
  index: number;
}

const ESTADO_CONFIG: Record<string, { label: string; cls: string }> = {
  ACTIVO:           { label: "Activo",    cls: "badge--activo"    },
  PENDIENTE_CAMBIO: { label: "Pendiente", cls: "badge--pendiente" },
  CANCELADO:        { label: "Cancelado", cls: "badge--cancelado" },
};

export const PedidoItem = ({ pedido, index }: Props) => {
  const estado = ESTADO_CONFIG[pedido.estado] ?? { label: pedido.estado, cls: "" };

  const fecha = new Date(pedido.fecha).toLocaleDateString("es-MX", {
    day:   "2-digit",
    month: "short",
    year:  "numeric",
  });

  return (
    <tr
      className="pedido-item"
      style={{ animationDelay: `${index * 0.04}s` }}
    >
      <td className="pedido-item__area">{pedido.area}</td>
      <td className="pedido-item__num pedido-item__num--desayuno">
        <span className="pedido-item__pill pedido-item__pill--desayuno">
          ☀️ {pedido.desayunos}
        </span>
      </td>
      <td className="pedido-item__num pedido-item__num--comida">
        <span className="pedido-item__pill pedido-item__pill--comida">
          🍽️ {pedido.comidas}
        </span>
      </td>
      <td>
        <span className={`pedido-item__badge ${estado.cls}`}>
          {estado.label}
        </span>
      </td>
      <td className="pedido-item__fecha">{fecha}</td>
    </tr>
  );
};