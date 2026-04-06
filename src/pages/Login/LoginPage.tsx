// src/pages/Login/LoginPage.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { Input } from "../../components/atoms/Input/Input";
import { Button } from "../../components/atoms/Button/Button";
import "./LoginPage.css";

export const LoginPage = () => {
  const [pin, setPin]         = useState("");
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);
  const { login }  = useAuthStore();
  const navigate   = useNavigate();

  const handleLogin = async () => {
    if (!pin.trim()) { setError("Ingresa tu PIN"); return; }
    setLoading(true);
    setError("");
    const ok = await login(pin);
    setLoading(false);
    if (ok) navigate("/dashboard");
    else setError("PIN incorrecto. Inténtalo de nuevo.");
  };

  return (
    <div className="login-layout">
      <div className="login-card">

        <div className="login-brand">
          <div className="login-brand__icon">🍴</div>
          <h1 className="login-brand__title">FoodAdmin</h1>
          <p className="login-brand__subtitle">Panel de administración · CEDIS</p>
        </div>

        <div className="login-divider" />

        <div className="login-form">
          {/* Input usa props nativas — type, placeholder, value, onChange */}
          <Input
            type="password"
            placeholder="Ingresa tu PIN"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            disabled={loading}
          />
          {error && <p className="login-error">{error}</p>}
          <Button
            label={loading ? "Verificando..." : "Ingresar"}
            onClick={handleLogin}
            disabled={loading}
          />
        </div>

        <p className="login-hint">Contacta a sistemas si olvidaste tu PIN</p>

      </div>
    </div>
  );
};