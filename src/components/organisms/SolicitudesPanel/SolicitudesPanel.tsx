// src/components/organisms/SolicitudesPanel/SolicitudesPanel.tsx
import { useEffect } from 'react';
import { useSolicitudStore } from '../../../store/solicitudStore';
import { toast } from 'react-toastify';
import './SolicitudesPanel.css';

export const SolicitudesPanel = () => {
  const { solicitudes, cargando, fetchSolicitudes, aprobar, rechazar } =
    useSolicitudStore();

  useEffect(() => {
    fetchSolicitudes();
    const id = setInterval(fetchSolicitudes, 10_000);
    return () => clearInterval(id);
  }, []);

  const handleAprobar = async (id: number) => {
    await aprobar(id);
    toast.success('✅ Solicitud aprobada');
  };

  const handleRechazar = async (id: number) => {
    await rechazar(id);
    toast.error('❌ Solicitud rechazada');
  };

  return (
    <div className="sp">
      <div className="sp__header">
        <div className="sp__title-row">
          <h2 className="sp__title">Solicitudes de cambio</h2>
          {solicitudes.length > 0 && (
            <span className="sp__badge">{solicitudes.length}</span>
          )}
        </div>
        <p className="sp__subtitle">Revisa y aprueba los cambios solicitados por las áreas</p>
      </div>

      {cargando && solicitudes.length === 0 ? (
        <div className="sp__empty">⏳ Cargando…</div>
      ) : solicitudes.length === 0 ? (
        <div className="sp__empty">
          <span>✅</span>
          <p>Sin solicitudes pendientes</p>
        </div>
      ) : (
        <div className="sp__list">
          {solicitudes.map((s, i) => (
            <div
              key={s.id}
              className="sp__card"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="sp__card-top">
                <span className="sp__area">📍 {s.area}</span>
                <span className="sp__fecha">
                  {new Date(s.fecha).toLocaleDateString('es-MX', {
                    day: '2-digit', month: 'short', year: 'numeric'
                  })}
                </span>
              </div>

              <div className="sp__comparison">
                {/* Antes */}
                <div className="sp__col sp__col--before">
                  <p className="sp__col-label">Actual</p>
                  <div className="sp__val">
                    <span>☀️ {s.desayunosActuales}</span>
                    <span>🍽️ {s.comidasActuales}</span>
                  </div>
                </div>

                <div className="sp__arrow">→</div>

                {/* Después */}
                <div className="sp__col sp__col--after">
                  <p className="sp__col-label">Solicita</p>
                  <div className="sp__val sp__val--new">
                    <span>☀️ {s.nuevosDesayunos}</span>
                    <span>🍽️ {s.nuevasComidas}</span>
                  </div>
                </div>
              </div>

              <div className="sp__actions">
                <button
                  className="sp__btn sp__btn--rechazar"
                  onClick={() => handleRechazar(s.id)}
                >
                  ✕ Rechazar
                </button>
                <button
                  className="sp__btn sp__btn--aprobar"
                  onClick={() => handleAprobar(s.id)}
                >
                  ✓ Aprobar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};