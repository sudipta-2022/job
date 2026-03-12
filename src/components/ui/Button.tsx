import React from "react";

interface ButtonProps {
  text: string;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  text,
  type = "button",
  onClick,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full py-3 px-6 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;