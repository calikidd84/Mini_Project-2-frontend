import React from "react";

interface EntityCardProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  hoverAccent?: "pink" | "cyan" | "yellow";
}

export default function EntityCard({
  title,
  subtitle,
  imageUrl,
  children,
  onClick,
  hoverAccent = "cyan",
}: EntityCardProps) {
  const hoverClass =
    hoverAccent === "pink"
      ? "hover:bg-[#4a2450]"
      : hoverAccent === "yellow"
      ? "hover:bg-[#4f4820]"
      : "hover:bg-[#1f4b55]";

  return (
    <div
      className={`relative bg-[#23263a] rounded-xl border-4 border-neon-cyan shadow-neon-cyan p-4 m-2 flex flex-col items-center cursor-pointer hover:scale-105 ${hoverClass} transition-all min-w-[220px] max-w-xs`}
      onClick={onClick}
      tabIndex={0}
      role="button"
      aria-label={title}
    >
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className="w-24 h-24 object-contain mb-2 drop-shadow-neon-cyan"
        />
      )}
      <h2 className="text-2xl font-bold text-white mb-1 uppercase tracking-wide">{title}</h2>
      {subtitle && <p className="text-white font-semibold mb-2">{subtitle}</p>}
      {children}
    </div>
  );
}
