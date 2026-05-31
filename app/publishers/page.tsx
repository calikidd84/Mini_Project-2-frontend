import StatsCard from "../components/StatsCard";
import EntityCard from "../components/EntityCard";
import ErrorView from "../components/Error";
import Link from "next/link";

interface Publisher {
  id: number;
  name: string;
  country?: string | null;
  founded_year?: number | null;
}

interface PublisherStats {
  publishers_best_5_games?: {
    publisher?: Publisher;
    games?: unknown[];
  }[];
}

async function getPublishers(): Promise<Publisher[]> {
  const res = await fetch(
    "http://localhost:8000/publishers?include=id,name,country,founded_year",
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error("Failed to fetch publishers");
  return res.json();
}

async function getPublisherStats(): Promise<PublisherStats> {
  const res = await fetch(
    "http://localhost:8000/stats?include=publishers_best_5_games",
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error("Failed to fetch publisher stats");
  return res.json();
}

export default async function PublishersPage() {
  let publishers: Publisher[];
  let stats: PublisherStats;

  try {
    [publishers, stats] = await Promise.all([
      getPublishers(),
      getPublisherStats(),
    ]);
  } catch (e: unknown) {
    return (
      <ErrorView
        message={e instanceof Error ? e.message : "Failed to load publishers"}
      />
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-[#b57aff] via-[#9b60e6] to-[#b57aff] py-12 px-4">
      <div className="relative mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-neon-pink text-center uppercase tracking-widest md:pr-56">
          Top Publishers
        </h1>

        <div className="mt-4 flex justify-center md:absolute md:top-0 md:right-0 md:mt-0">
          <Link
            href="/publishers/new"
            className="rounded-full bg-neon-pink px-6 py-3 text-lg font-bold text-white shadow-neon-pink transition-all hover:bg-pink-600 focus:outline-none focus:ring-4 focus:ring-neon-pink"
          >
            New Publisher
          </Link>
        </div>
      </div>

      <div className="mb-12 flex flex-wrap justify-center gap-4">
        {stats?.publishers_best_5_games?.slice(0, 5).map((stat, i) => (
          <StatsCard
            key={stat.publisher?.id || i}
            title={stat.publisher?.name ?? "Unknown Publisher"}
            value={stat.games?.length ?? 0}
            valueLabel="Games"
            accent={i % 3 === 0 ? "pink" : i % 3 === 1 ? "cyan" : "yellow"}
          />
        ))}
      </div>

      <h2 className="mb-4 text-center text-2xl font-bold uppercase text-white">
        All Publishers
      </h2>

      <div className="flex flex-wrap justify-center gap-4">
        {publishers?.map((pub) => (
          <Link key={pub.id} href={`/publishers/${pub.id}`}>
            <div className="contents">
              <EntityCard
                title={pub.name}
                subtitle={`${pub.country ?? ""}${pub.founded_year ? ` - ${pub.founded_year}` : ""}`}
                hoverAccent="pink"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
