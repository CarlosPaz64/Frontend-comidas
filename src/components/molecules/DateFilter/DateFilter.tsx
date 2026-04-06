// src/components/molecules/DateFilter/DateFilter.tsx
import "./DateFilter.css";

interface DateFilterProps {
  value: string;
  onChange: (date: string) => void;
  onHoy: () => void;
}

export const DateFilter = ({ value, onChange, onHoy }: DateFilterProps) => {

  return (
    <div className="date-filter">
      <span className="date-filter__label">📅 Filtrar por fecha</span>
      <input
        className="date-filter__input"
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button className="date-filter__btn" onClick={onHoy}>
        Hoy
      </button>
    </div>
  );
};