// src/components/atoms/Spinner/Spinner.tsx
import "./Spinner.css";
export const Spinner = ({ size = 24 }: { size?: number }) => (
  <div className="spinner" style={{ width: size, height: size }} />
);