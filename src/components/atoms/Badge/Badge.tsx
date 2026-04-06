// src/components/atoms/Badge/Badge.tsx
import "./Badge.css";

interface BadgeProps {
  label: string;
  variant?: "success" | "danger" | "warning" | "neutral";
}

export const Badge = ({ label, variant = "neutral" }: BadgeProps) => (
  <span className={`badge badge--${variant}`}>{label}</span>
);