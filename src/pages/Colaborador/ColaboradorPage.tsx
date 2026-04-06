// src/pages/Colaborador/ColaboradorPage.tsx
import { useState, useCallback } from "react";
import { ColaboradorTemplate } from "../../components/templates/ColaboradorTemplate";
import { SolicitudCambioForm } from "../../components/organisms/SolicitudCambioForm/SolicitudCambioForm";
import { WeeklyMenu } from "../../components/organisms/WeeklyMenu/WeeklyMenu";
import { PedidoForm } from "../../components/organisms/PedidoForm/PedidoForm";
import { Header } from "../../components/organisms/Header/Header";
import { useAppStatus } from "../../hooks/useAppStatus";
import { useAppStatusPolling } from "../../hooks/useAppStatusPolling";
import { usePedidoActivo } from "../../hooks/usePedidoActivo";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./ColaboradorPage.css";

interface PedidoCreado {
  id: number;
  desayunos: number;
  comidas: number;
}

export const ColaboradorPage = () => {
  const [bloqueado, setBloqueado] = useState(false);
  const [mostrarSolicitud, setMostrarSolicitud] = useState(false);
  const [idUsuarioActivo, setIdUsuarioActivo] = useState<number | null>(null);
  const [fechaActiva, setFechaActiva] = useState<string | null>(null);


  useAppStatusPolling();
  const handleStatusChange = useCallback((b: boolean) => setBloqueado(b), []);
  useAppStatus(handleStatusChange);

  // Polling: consulta si el área ya tiene pedido hoy
  const { pedido: pedidoActivo, setPedido: setPedidoActivo } = usePedidoActivo(idUsuarioActivo, fechaActiva);

  // Cuando el form envía un pedido exitosamente
  const handlePedidoCreado = useCallback((p: PedidoCreado) => {
    setPedidoActivo({ ...p, estado: 'ACTIVO' }); // actualiza inmediatamente sin esperar polling
    setMostrarSolicitud(false);
  }, [setPedidoActivo]);

  const handleCerrarSolicitud = useCallback(() => {
    setMostrarSolicitud(false);
  }, []);

  if (bloqueado) {
    return (
      <div className="col-blocked">
        <span className="col-blocked__icon">🔒</span>
        <h2 className="col-blocked__title">App no disponible</h2>
        <p className="col-blocked__msg">
          El sistema de pedidos está temporalmente desactivado.
          Contacta a tu administrador.
        </p>
      </div>
    );
  }

  return (
    <ColaboradorTemplate>
      <ToastContainer />
      <Header />
      <WeeklyMenu />

      <PedidoForm
        onPedidoCreado={handlePedidoCreado}
        onAreaChange={setIdUsuarioActivo} // ← nuevo: notifica qué área seleccionó
        onFechaChange={setFechaActiva}
      />

      {/* Aparece si el área ya tiene pedido hoy Y no está en PENDIENTE_CAMBIO */}
      {idUsuarioActivo && fechaActiva && pedidoActivo?.estado === 'ACTIVO' && !mostrarSolicitud && (
        <button
          className="col-change-btn"
          onClick={() => setMostrarSolicitud(true)}
        >
          ✏️ ¿Te equivocaste? Solicitar cambio al pedido de hoy
        </button>
      )}

      {idUsuarioActivo && fechaActiva && pedidoActivo?.estado === 'PENDIENTE_CAMBIO' && (
        <div className="col-pending-msg">
          ⏳ Tu solicitud de cambio está pendiente de aprobación
        </div>
      )}

      {mostrarSolicitud && pedidoActivo && (
        <SolicitudCambioForm
          idPedido={pedidoActivo.id}
          desayunosActuales={pedidoActivo.desayunos}
          comidasActuales={pedidoActivo.comidas}
          onClose={handleCerrarSolicitud}
        />
      )}
    </ColaboradorTemplate>
  );
};