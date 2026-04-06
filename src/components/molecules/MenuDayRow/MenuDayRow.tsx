// src/components/molecules/MenuDayRow/MenuDayRow.tsx
import "./MenuDayRow.css";

interface MenuDayRowProps {
  dia: string;
  desayuno?: string;
  comida: string;
  onChangeDesayuno?: (v: string) => void;
  onChangeComida: (v: string) => void;
  editando: boolean;
  tieneDesayuno?: boolean;
}

export const MenuDayRow = ({
  dia, desayuno, comida,
  onChangeDesayuno, onChangeComida,
  editando, tieneDesayuno = true,
}: MenuDayRowProps) => (
  <div className="mdr">
    <span className="mdr__dia">{dia}</span>

    <div className="mdr__meals">
      {tieneDesayuno && (
        <div className="mdr__meal">
          <span className="mdr__meal-label">☀️ Desayuno</span>
          {editando ? (
            <input
              className="mdr__input"
              value={desayuno ?? ""}
              onChange={(e) => onChangeDesayuno?.(e.target.value)}
              placeholder="Ej. Huevos al gusto, fruta…"
            />
          ) : (
            <span className="mdr__meal-value">{desayuno || <em>—</em>}</span>
          )}
        </div>
      )}

      <div className="mdr__meal">
        <span className="mdr__meal-label">🍽️ Comida</span>
        {editando ? (
          <input
            className="mdr__input"
            value={comida}
            onChange={(e) => onChangeComida(e.target.value)}
            placeholder="Ej. Arroz, frijoles, pollo…"
          />
        ) : (
          <span className="mdr__meal-value">{comida || <em>—</em>}</span>
        )}
      </div>
    </div>
  </div>
);