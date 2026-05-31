import ErrorView from "../../components/Error";
import { notFound } from "next/navigation";
import EditGameButton from "./EditGameButton";
import DeleteGameButton from "./DeleteGameButton";
import VoteGameButton from "./VoteGameButton";

interface Publisher {
  id: number;
  name: string;
}

interface ConsoleData {
  id: number;
  name: string;
}

interface Game {
  id: number;
  title: string;
  genre?: string | null;
  release_year?: number | null;
  publisher_id: number;
  fan_rating?: number | null;
  publisher?: Publisher | null;
  consoles?: ConsoleData[];
}

interface TopGameStats {
  top_game?: {
    id: number;
  } | null;
}

// Server Component: Fetch game details and top stats
async function getGame(id: string): Promise<Game | null> {
  const res = await fetch(`http://localhost:8000/games/${id}?include=id,title,genre,release_year,publisher_id,fan_rating,publisher,consoles`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to fetch game");
  return res.json();
}
async function getTopGames(): Promise<TopGameStats> {
  const res = await fetch("http://localhost:8000/stats?include=top_game", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch top games");
  return res.json();
}

export default async function GameDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let game: Game;
  let topGames: TopGameStats;
  try {
    const [gameResult, topGamesResult] = await Promise.all([
      getGame(id),
      getTopGames(),
    ]);
    if (!gameResult) return notFound();
    game = gameResult;
    topGames = topGamesResult;
  } catch (e: unknown) {
    return <ErrorView message={e instanceof Error ? e.message : "Failed to load game"} />;
  }

  const isTopGame = topGames?.top_game?.id === game.id;
  const consoleNames = game.consoles?.map((consoleData) => consoleData.name) ?? [];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-[#b57aff] via-[#9b60e6] to-[#b57aff] py-12 px-4">
      <div className="bg-[#23263a] rounded-xl border-4 border-neon-yellow shadow-neon-yellow p-8 w-full max-w-xl flex flex-col items-center">
        <div className="flex items-center gap-2 mb-2">
          <h1 className="text-4xl font-extrabold text-white drop-shadow-neon-yellow uppercase tracking-widest">
            {game.title}
          </h1>
          {isTopGame && <span title="Top Game" className="text-neon-yellow text-sm font-bold uppercase">Top</span>}
        </div>
        <div className="text-white font-semibold mb-2">{game.genre}</div>
        <div className="text-white mb-4">{game.release_year}</div>
        {game.fan_rating != null && (
          <div className="text-white font-semibold mb-2">Fan Rating: {game.fan_rating}</div>
        )}
        {game.publisher?.name && (
          <div className="text-white font-semibold mb-2">Publisher: {game.publisher.name}</div>
        )}
        {consoleNames.length > 0 && (
          <div className="text-center text-white mb-4">
            {consoleNames.join(", ")}
          </div>
        )}
        <div className="flex gap-4 mt-6">
          <EditGameButton
            id={String(game.id)}
            initialTitle={game.title}
            initialGenre={game.genre ?? ""}
            initialReleaseYear={game.release_year?.toString() ?? ""}
            initialPublisherId={String(game.publisher_id)}
            initialConsoleIds={game.consoles?.map((consoleData) => String(consoleData.id)) ?? []}
          />
          <DeleteGameButton id={String(game.id)} />
          <VoteGameButton id={String(game.id)} currentRating={game.fan_rating ?? null} />
        </div>
      </div>
    </div>
  );
}
