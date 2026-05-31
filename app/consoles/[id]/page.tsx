import ErrorView from "../../components/Error";
import { notFound } from "next/navigation";
import EditConsoleButton from "./EditConsoleButton";
import DeleteConsoleButton from "./DeleteConsoleButton";
import VoteConsoleButton from "./VoteConsoleButton";

interface ConsoleData {
  id: number;
  name: string;
  manufacturer: string;
  release_year?: number | null;
  fan_rating?: number | null;
}

// Server Component: Fetch console details
async function getConsole(id: string): Promise<ConsoleData | null> {
  const res = await fetch(`http://localhost:8000/consoles/${id}?include=id,name,manufacturer,release_year,fan_rating`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to fetch console");
  return res.json();
}

export default async function ConsoleDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let consoleData: ConsoleData;
  try {
    const result = await getConsole(id);
    if (!result) return notFound();
    consoleData = result;
  } catch (e: unknown) {
    return <ErrorView message={e instanceof Error ? e.message : "Failed to load console"} />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-[#b57aff] via-[#9b60e6] to-[#b57aff] py-12 px-4">
      <div className="bg-[#23263a] rounded-xl border-4 border-neon-cyan shadow-neon-cyan p-8 w-full max-w-xl flex flex-col items-center">
        <h1 className="text-4xl font-extrabold text-white drop-shadow-neon-cyan mb-2 uppercase tracking-widest">
          {consoleData.name}
        </h1>
        <div className="text-white font-semibold mb-4">{consoleData.manufacturer}</div>
        {consoleData.release_year != null && (
          <div className="text-white font-semibold mb-4">Released: {consoleData.release_year}</div>
        )}
        {consoleData.fan_rating != null && (
          <div className="text-white font-semibold mb-2">Fan Rating: {consoleData.fan_rating}</div>
        )}
        <div className="flex gap-4 mt-6">
          <EditConsoleButton
            id={String(consoleData.id)}
            initialName={consoleData.name}
            initialManufacturer={consoleData.manufacturer}
            initialReleaseYear={consoleData.release_year?.toString() ?? ""}
          />
          <DeleteConsoleButton id={String(consoleData.id)} />
          <VoteConsoleButton id={String(consoleData.id)} currentRating={consoleData.fan_rating ?? null} />
        </div>
      </div>
    </div>
  );
}
