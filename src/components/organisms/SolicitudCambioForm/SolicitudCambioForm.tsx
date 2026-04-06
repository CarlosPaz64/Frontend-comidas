// src/components/organisms/SolicitudCambioForm/SolicitudCambioForm.tsx
import { useState } from 'react';
import { SolicitudRepository } from '../../../infrastructure/repositories/SolicitudRepository';
import { toast } from 'react-toastify';
import './SolicitudCambioForm.css';

const repo = new SolicitudRepository();

interface Props {
  idPedido: number;
  desayunosActuales: string | number;
  comidasActuales: string | number;
  onClose: () => void;
}

export const SolicitudCambioForm = ({
  idPedido, desayunosActuales, comidasActuales, onClose
}: Props) => {
  const [desayunos, setDesayunos] = useState(desayunosActuales);
  const [comidas,   setComidas]   = useState(comidasActuales);
  const [loading,   setLoading]   = useState(false);

const handleEnviar = async () => {
  const numDesayunos = Number(desayunos);
  const numComidas   = Number(comidas);

  if (numDesayunos === desayunosActuales && numComidas === comidasActuales) {
    toast.warning('No cambiaste ningún valor');
    return;
  }
  setLoading(true);
  try {
    await repo.crear({
      idPedido,
      nuevosDesayunos: numDesayunos,
      nuevasComidas:   numComidas,
    });
    toast.success('✅ Solicitud enviada. El admin la revisará pronto.');
    onClose();
  } catch {
    toast.error('❌ Error al enviar la solicitud'); 
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="scf-overlay">
      <div className="scf">
        <div className="scf__header">
          <h3 className="scf__title">Solicitar cambio de pedido</h3>
          <button className="scf__close" onClick={onClose}>✕</button>
        </div>

        <div className="scf__current">
          <p className="scf__current-label">Pedido actual</p>
          <div className="scf__current-vals">
            <span>☀️ {desayunosActuales} desayunos</span>
            <span>🍽️ {comidasActuales} comidas</span>
          </div>
        </div>

        <div className="scf__arrow">↓ Nuevos valores</div>

        <div className="scf__fields">
          <div className="scf__field">
            <label>Desayunos</label>
            <input
              type="number" min="0" max="300"
              value={desayunos}
              onChange={e => setDesayunos(e.target.value)}
            />
          </div>
          <div className="scf__field">
            <label>Comidas</label>
            <input
              type="number" min="0" max="300"
              value={comidas}
              onChange={e => setComidas(e.target.value)}
            />
          </div>
        </div>

        <button
          className="scf__btn"
          onClick={handleEnviar}
          disabled={loading}
        >
          {loading ? 'Enviando…' : 'Enviar solicitud'}
        </button>
      </div>
    </div>
  );
};