import StatsCard from "../components/StatsCard";
import EntityCard from "../components/EntityCard";
import ErrorView from "../components/Error";
import Link from "next/link";

interface Game {
  id: number;
  title: string;
  genre?: string | null;
  release_year?: number | null;
  fan_rating?: number | null;
}

// Server Component: Fetch games
async function getGames(): Promise<Game[]> {
  const res = await fetch("http://localhost:8000/games?include=id,title,genre,release_year,fan_rating", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch games");
  return res.json();
}

export default async function GamesPage() {
  let games: Game[];
  try {
    games = await getGames();
  } catch (e: unknown) {
    return <ErrorView message={e instanceof Error ? e.message : "Failed to load games"} />;
  }

  const topGames = [...(games ?? [])]
    .filter((g): g is Game & { fan_rating: number } => g.fan_rating != null)
    .sort((a, b) => b.fan_rating - a.fan_rating)
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-linear-to-br from-[#b57aff] via-[#9b60e6] to-[#b57aff] py-12 px-4">
      <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-neon-pink text-center uppercase tracking-widest md:pr-56">
          Top Games
        </h1>
        <div className="mt-4 flex justify-center md:absolute md:top-30 md:right-0 md:mt-0">
          <Link
            href="/games/new"
            className="rounded-full bg-neon-cyan px-6 py-3 text-lg font-bold text-white shadow-neon-cyan transition-all hover:bg-cyan-600 focus:outline-none focus:ring-4 focus:ring-neon-cyan"
          >
            New Game
          </Link>
        </div>
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {topGames.map((game, i) => (
          <StatsCard
            key={game.id || i}
            title={game.title}
            value={game.fan_rating}
            valueLabel="Fans Rating"
            accent={i % 3 === 0 ? "yellow" : i % 3 === 1 ? "cyan" : "pink"}
          />
        ))}
      </div>
      <h2 className="text-2xl font-bold text-white mb-4 text-center uppercase">All Games</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {games?.map((g) => (
          <Link key={g.id} href={`/games/${g.id}`}>
            <EntityCard title={g.title} subtitle={`${g.genre}${g.release_year ? ` - ${g.release_year}` : ""}`} hoverAccent="yellow" />
          </Link>
        ))}
      </div>
    </div>
  );
}
