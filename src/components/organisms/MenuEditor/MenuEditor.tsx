// src/components/organisms/MenuEditor/MenuEditor.tsx
import { useState, useEffect } from "react";
import { MenuDayRow } from "../../molecules/MenuDayRow/MenuDayRow";
import { Spinner } from "../../atoms/Spinner/Spinner";
import type { MenuSemanal } from "../../../infrastructure/repositories/MenuRepository";
import "./MenuEditor.css";

const EMPTY: Omit<MenuSemanal, "id" | "fechaInicio"> = {
  lunesDesayuno: "",    lunesComida: "",
  martesDesayuno: "",   martesComida: "",
  miercolesDesayuno: "", miercolesComida: "",
  juevesDesayuno: "",   juevesComida: "",
  viernesDesayuno: "",  viernesComida: "",
  sabadoComida: "",
  domingoComida: "",
};

interface MenuEditorProps {
  menu: MenuSemanal | null;
  cargando: boolean;
  guardando: boolean;
  error: string | null;
  onGuardar: (menu: MenuSemanal) => void;
  onEliminar: () => void;
}

export const MenuEditor = ({
  menu, cargando, guardando, error, onGuardar, onEliminar,
}: MenuEditorProps) => {
  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState<MenuSemanal>({
    fechaInicio: new Date().toISOString().split("T")[0],
    ...EMPTY,
  });

  // Sincronizar cuando llega el menú del servidor
  useEffect(() => {
    if (menu) {
      setForm(menu);
      setEditando(false);
    } else {
      setForm({ fechaInicio: new Date().toISOString().split("T")[0], ...EMPTY });
      setEditando(true); // Si no hay menú, abre en modo edición automáticamente
    }
  }, [menu]);

  const set = (field: keyof MenuSemanal) => (value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleGuardar = () => {
    onGuardar(form);
    setEditando(false);
  };

  const handleCancelar = () => {
    if (menu) { setForm(menu); setEditando(false); }
  };

  if (cargando) {
    return (
      <div className="me-loading">
        <Spinner size={32} />
        <p>Cargando menú…</p>
      </div>
    );
  }

  return (
    <div className="me">
      {/* Cabecera */}
      <div className="me__header">
        <div className="me__meta">
          <span className="me__status-dot" data-activo={!!menu} />
          <span className="me__status-label">
            {menu ? "Menú activo" : "Sin menú esta semana"}
          </span>
        </div>

        <div className="me__header-actions">
          {!editando && menu && (
            <>
              <button className="me__btn me__btn--ghost" onClick={() => setEditando(true)}>
                ✏️ Editar
              </button>
              <button className="me__btn me__btn--danger" onClick={onEliminar}>
                🗑 Eliminar
              </button>
            </>
          )}
          {editando && (
            <>
              <button
                className="me__btn me__btn--primary"
                onClick={handleGuardar}
                disabled={guardando}
              >
                {guardando ? <Spinner size={14} /> : null}
                {guardando ? "Guardando…" : "💾 Guardar menú"}
              </button>
              {menu && (
                <button className="me__btn me__btn--ghost" onClick={handleCancelar}>
                  Cancelar
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {error && <div className="me__error">{error}</div>}

      {/* Semana selector */}
      {editando && (
        <div className="me__week-select">
          <label className="me__week-label">Semana del</label>
          <input
            className="me__week-input"
            type="date"
            value={form.fechaInicio}
            onChange={(e) => set("fechaInicio")(e.target.value)}
          />
        </div>
      )}

      {!editando && menu && (
        <div className="me__week-badge">
          📅 Semana del{" "}
          {new Date(menu.fechaInicio).toLocaleDateString("es-MX", {
            day: "numeric", month: "long", year: "numeric",
          })}
        </div>
      )}

      {/* Tabla de días */}
      <div className="me__table">
        <MenuDayRow
          dia="Lunes"
          desayuno={form.lunesDesayuno}   comida={form.lunesComida}
          onChangeDesayuno={set("lunesDesayuno")} onChangeComida={set("lunesComida")}
          editando={editando}
        />
        <MenuDayRow
          dia="Martes"
          desayuno={form.martesDesayuno}  comida={form.martesComida}
          onChangeDesayuno={set("martesDesayuno")} onChangeComida={set("martesComida")}
          editando={editando}
        />
        <MenuDayRow
          dia="Miércoles"
          desayuno={form.miercolesDesayuno} comida={form.miercolesComida}
          onChangeDesayuno={set("miercolesDesayuno")} onChangeComida={set("miercolesComida")}
          editando={editando}
        />
        <MenuDayRow
          dia="Jueves"
          desayuno={form.juevesDesayuno}  comida={form.juevesComida}
          onChangeDesayuno={set("juevesDesayuno")} onChangeComida={set("juevesComida")}
          editando={editando}
        />
        <MenuDayRow
          dia="Viernes"
          desayuno={form.viernesDesayuno} comida={form.viernesComida}
          onChangeDesayuno={set("viernesDesayuno")} onChangeComida={set("viernesComida")}
          editando={editando}
        />
        <MenuDayRow
          dia="Sábado"
          comida={form.sabadoComida}
          onChangeComida={set("sabadoComida")}
          editando={editando}
          tieneDesayuno={false}
        />
        <MenuDayRow
          dia="Domingo"
          comida={form.domingoComida}
          onChangeComida={set("domingoComida")}
          editando={editando}
          tieneDesayuno={false}
        />
      </div>
    </div>
  );
};