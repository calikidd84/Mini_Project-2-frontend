import React from "react";

interface GameButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  accent?: "pink" | "cyan" | "yellow";
  className?: string;
  disabled?: boolean;
}

export default function GameButton({ children, onClick, type = "button", accent = "pink", className = "", disabled = false }: GameButtonProps) {
  const accentClass =
    accent === "pink"
      ? "bg-neon-pink hover:bg-pink-600 focus:ring-neon-pink"
      : accent === "cyan"
      ? "bg-neon-cyan hover:bg-cyan-600 focus:ring-neon-cyan"
      : "bg-neon-yellow hover:bg-yellow-400 focus:ring-neon-yellow";
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-6 py-2 rounded-full font-bold text-lg text-white shadow-lg focus:outline-none focus:ring-4 transition-all duration-200 ${accentClass} ${className}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
