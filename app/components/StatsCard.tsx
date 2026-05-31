import React from "react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  accent?: "pink" | "cyan" | "yellow";
  valueLabel?: "Games" | "Fans Rating";
}

export default function StatsCard({
  title,
  value,
  icon,
  accent = "pink",
  valueLabel = "Games",
}: StatsCardProps) {
  const accentClass =
    accent === "pink"
      ? "border-neon-pink shadow-neon-pink"
      : accent === "cyan"
      ? "border-neon-cyan shadow-neon-cyan"
      : "border-neon-yellow shadow-neon-yellow";

  return (
    <div
      className={`flex flex-col items-center justify-center bg-[#181a20] rounded-xl border-4 ${accentClass} p-6 m-2 min-w-[160px] min-h-[120px] transition-transform hover:scale-105`}
    >
      {icon && <div className="mb-2 text-3xl">{icon}</div>}
      <div className="text-3xl font-bold text-white mb-1">
        {value} {valueLabel}
      </div>
      <div className="text-lg font-semibold text-white uppercase tracking-wide">
        {title}
      </div>
    </div>
  );
}