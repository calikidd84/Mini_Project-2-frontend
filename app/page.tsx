import Hero from "./components/Hero";
import GameButton from "./components/GameButton";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-[#b57aff] via-[#302b63] to-[#7f53ac] relative overflow-hidden">
      <Hero
        title="Video Game Database Arena"
        subtitle="Explore the world of games, publishers, and consoles in one place"
      >
        <div className="flex flex-col md:flex-row gap-8 mt-10 justify-center items-center">
          <Link href="/publishers">
            <GameButton accent="pink" className="w-64 h-24 text-3xl uppercase shadow-neon-pink border-4 border-neon-pink">
              Publishers
            </GameButton>
          </Link>
          <Link href="/consoles">
            <GameButton accent="cyan" className="w-64 h-24 text-3xl uppercase shadow-neon-cyan border-4 border-neon-cyan">
              Consoles
            </GameButton>
          </Link>
          <Link href="/games">
            <GameButton accent="yellow" className="w-64 h-24 text-3xl uppercase shadow-neon-yellow border-4 border-neon-yellow">
              Games
            </GameButton>
          </Link>
        </div>
      </Hero>
      <div className="absolute inset-0 pointer-events-none bg-arena-lighting opacity-70" />
    </main>
  );
}
