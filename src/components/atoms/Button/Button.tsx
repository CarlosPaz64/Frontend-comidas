import "./Button.css";

interface Props {
  label: string;
  onClick?: () => void;
}

export const Button = ({ label, type = "button", onClick, disabled = false }: Props & { type?: "button" | "submit" | "reset"; disabled?: boolean }) => {
  return (
    <button className="btn" type={type} onClick={onClick}>
      {label}
    </button>
  );
};