// src/pages/Settings/SettingsPage.tsx
import { useState } from "react";
import { DashboardTemplate } from "../../components/templates/DashboardTemplate";
import { Input } from "../../components/atoms/Input/Input";
import { Button } from "../../components/atoms/Button/Button";
import { AdminRepository } from "../../infrastructure/repositories/AdminRepository";
import { useNavigate } from "react-router-dom";
import "./SettingsPage.css";

const adminRepo = new AdminRepository();

export const SettingsPage = () => {
  const navigate  = useNavigate();
  const [pinNuevo,   setPinNuevo]   = useState("");
  const [pinConfirm, setPinConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);

  const handleCambiar = async () => {
    if (!pinNuevo.trim()) {
      setMsg({ text: "Ingresa el nuevo PIN", ok: false });
      return;
    }
    if (pinNuevo !== pinConfirm) {
      setMsg({ text: "Los PINs no coinciden", ok: false });
      return;
    }
    setLoading(true);
    try {
      await adminRepo.actualizarPin(pinNuevo);
      setMsg({ text: "✅ PIN actualizado correctamente", ok: true });
      setPinNuevo(""); setPinConfirm("");
    } catch {
      setMsg({ text: "❌ No se pudo actualizar el PIN", ok: false });
    } finally {
      setLoading(false);
      setTimeout(() => setMsg(null), 4000);
    }
  };

  const handleGenerar = async () => {
    setLoading(true);
    try {
      await adminRepo.generarPinPrueba();
      setMsg({ text: "🔑 PIN de prueba establecido: prueba123", ok: true });
    } catch {
      setMsg({ text: "❌ Error al generar PIN", ok: false });
    } finally {
      setLoading(false);
      setTimeout(() => setMsg(null), 5000);
    }
  };

  return (
    <DashboardTemplate>
      <div className="settings">
        <h1 className="settings__title">Ajustes</h1>
        <button className="dash-nav__link" onClick={() => navigate("/dashboard")}>
          Volver al inicio
        </button>

        <div className="settings-card">
          <h2 className="settings-card__title">🔑 Cambiar PIN de acceso</h2>
          <p className="settings-card__desc">
            Establece un nuevo PIN de administrador.
          </p>

          {msg && (
            <div className={`settings-msg ${msg.ok ? "settings-msg--ok" : "settings-msg--err"}`}>
              {msg.text}
            </div>
          )}

          <div className="settings-form">
            <Input
              type="password"
              placeholder="Nuevo PIN"
              value={pinNuevo}
              onChange={(e) => setPinNuevo(e.target.value)}
            />
            <Input
              type="password"
              placeholder="Confirmar nuevo PIN"
              value={pinConfirm}
              onChange={(e) => setPinConfirm(e.target.value)}
            />

            <div className="settings-actions">
              <Button
                label={loading ? "Guardando..." : "Actualizar PIN"}
                onClick={handleCambiar}
                disabled={loading}
              />
              <Button
                label="Restablecer PIN de prueba"
                onClick={handleGenerar}
                disabled={loading}
              />
            </div>
          </div>
        </div>
      </div>
    </DashboardTemplate>
  );
};