// src/components/molecules/StatCard/StatCard.tsx
import { useEffect, useRef } from "react";
import "./StatCard.css";

interface StatCardProps {
  label: string;
  value: number;
  icon: string;
  color: "orange" | "blue" | "green" | "purple";
  sublabel?: string;
}

export const StatCard = ({ label, value, icon, color, sublabel }: StatCardProps) => {
  const numRef = useRef<HTMLSpanElement>(null);

  // Animación de conteo
  useEffect(() => {
    const el = numRef.current;
    if (!el) return;
    let start = 0;
    const end = value;
    const duration = 900;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, end);
      el.textContent = start.toString();
      if (start >= end) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className={`stat-card stat-card--${color}`}>
      <div className="stat-card__icon">{icon}</div>
      <div className="stat-card__body">
        <span className="stat-card__label">{label}</span>
        <span className="stat-card__value" ref={numRef}>0</span>
        {sublabel && <span className="stat-card__sublabel">{sublabel}</span>}
      </div>
    </div>
  );
};