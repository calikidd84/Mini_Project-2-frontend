import React from "react";

interface HeroProps {
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}

export default function Hero({ title, subtitle, children }: HeroProps) {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[40vh] py-16 px-4 text-center bg-linear-to-br from-[#b57aff] via-[#9b60e6] to-[#b57aff] shadow-2xl border-b-4 border-neon-pink">
      <div className="z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-neon-pink mb-4 uppercase tracking-widest">
          {title}
        </h1>
        <p className="text-xl md:text-2xl text-neon-cyan font-semibold mb-6 drop-shadow-neon-cyan">
          {subtitle}
        </p>
        {children}
      </div>
      <div className="absolute inset-0 bg-arena-lighting opacity-60 pointer-events-none" />
    </section>
  );
}
