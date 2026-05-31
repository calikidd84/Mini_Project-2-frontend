import StatsCard from "../components/StatsCard";
import EntityCard from "../components/EntityCard";
import ErrorView from "../components/Error";
import Link from "next/link";

interface ConsoleData {
  id: number;
  name: string;
  manufacturer: string;
  release_year?: number | null;
  fan_rating?: number | null;
}

// Server Component: Fetch consoles
async function getConsoles(): Promise<ConsoleData[]> {
  const res = await fetch(
    "http://localhost:8000/consoles?include=id,name,manufacturer,release_year,fan_rating",
    { cache: "no-store" },
  );
  if (!res.ok) throw new Error("Failed to fetch consoles");
  return res.json();
}

export default async function ConsolesPage() {
  let consoles: ConsoleData[];
  try {
    consoles = await getConsoles();
  } catch (e: unknown) {
    return (
      <ErrorView
        message={e instanceof Error ? e.message : "Failed to load consoles"}
      />
    );
  }

  const topConsoles = [...(consoles ?? [])]
    .filter(
      (c): c is ConsoleData & { fan_rating: number } => c.fan_rating != null,
    )
    .sort((a, b) => b.fan_rating - a.fan_rating)
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-linear-to-br from-[#b57aff] via-[#9b60e6] to-[#b57aff] py-12 px-4">
      <div className="relative mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-neon-pink text-center uppercase tracking-widest md:pr-56">
          Top Consoles
        </h1>
        <div className="mt-4 flex justify-center md:absolute md:top-0 md:right-0 md:mt-0">
          <Link
            href="/consoles/new"
            className="rounded-full bg-neon-cyan px-6 py-3 text-lg font-bold text-white shadow-neon-cyan transition-all hover:bg-cyan-600 focus:outline-none focus:ring-4 focus:ring-neon-cyan"
          >
            New Console
          </Link>
        </div>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {topConsoles.map((consoleData, i) => (
            <StatsCard
              key={consoleData.id || i}
              title={consoleData.name}
              value={consoleData.fan_rating}
              valueLabel="Fans Rating"
              accent={i % 3 === 0 ? "cyan" : i % 3 === 1 ? "pink" : "yellow"}
            />
          ))}
        </div>
        <h2 className="text-2xl font-bold text-white mb-4 text-center uppercase">
          All Consoles
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {consoles?.map((c) => (
            <Link key={c.id} href={`/consoles/${c.id}`}>
              <EntityCard
                title={c.name}
                subtitle={`${c.manufacturer}${c.release_year ? ` - ${c.release_year}` : ""}${c.fan_rating != null ? ` - ${c.fan_rating}` : ""}`}
                hoverAccent="cyan"
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
