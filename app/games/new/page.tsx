"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import GameButton from "../../components/GameButton";

interface Publisher {
  id: number;
  name: string;
}

interface ConsoleData {
  id: number;
  name: string;
}

export default function NewGamePage() {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [publisherId, setPublisherId] = useState("");
  const [selectedConsoleIds, setSelectedConsoleIds] = useState<string[]>([]);
  const [publishers, setPublishers] = useState<Publisher[]>([]);
  const [consoles, setConsoles] = useState<ConsoleData[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const [publisherRes, consoleRes] = await Promise.all([
          fetch("http://localhost:8000/publishers?include=id,name"),
          fetch("http://localhost:8000/consoles?include=id,name"),
        ]);

        if (!publisherRes.ok || !consoleRes.ok) {
          throw new Error("Failed to load form options");
        }

        const [publisherData, consoleData] = await Promise.all([
          publisherRes.json(),
          consoleRes.json(),
        ]);

        setPublishers(publisherData);
        setConsoles(consoleData);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load form options");
      }
    };

    loadOptions();
  }, []);

  const toggleConsole = (id: string) => {
    setSelectedConsoleIds((current) =>
      current.includes(id)
        ? current.filter((consoleId) => consoleId !== id)
        : [...current, id],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("http://localhost:8000/games", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        genre,
        release_year: releaseYear ? Number(releaseYear) : null,
        publisher_id: Number(publisherId),
        console_ids: selectedConsoleIds.map(Number),
      }),
    });

    setLoading(false);

    if (!res.ok) {
      setError("Failed to add game");
      return;
    }

    router.push("/games");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-[#b57aff] via-[#9b60e6] to-[#b57aff] py-12 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-xl rounded-xl border-4 border-neon-yellow bg-[#23263a] p-8 shadow-neon-yellow">
        <h1 className="mb-6 text-center text-4xl font-extrabold uppercase tracking-widest text-white drop-shadow-neon-yellow">
          New Game
        </h1>
        <div className="mb-4 flex flex-col gap-2">
          <label htmlFor="game-title" className="font-bold text-white">
            Title
          </label>
          <input
            id="game-title"
            className="rounded bg-[#181a20] px-3 py-2 text-white border border-neon-yellow focus:outline-none focus:ring-2 focus:ring-neon-yellow"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="mb-4 flex flex-col gap-2">
          <label htmlFor="game-genre" className="font-bold text-white">
            Genre
          </label>
          <input
            id="game-genre"
            className="rounded bg-[#181a20] px-3 py-2 text-white border border-neon-yellow focus:outline-none focus:ring-2 focus:ring-neon-yellow"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            required
          />
        </div>
        <div className="mb-4 flex flex-col gap-2">
          <label htmlFor="game-release-year" className="font-bold text-white">
            Release Year
          </label>
          <input
            id="game-release-year"
            type="number"
            className="rounded bg-[#181a20] px-3 py-2 text-white border border-neon-yellow focus:outline-none focus:ring-2 focus:ring-neon-yellow"
            value={releaseYear}
            onChange={(e) => setReleaseYear(e.target.value)}
            required
          />
        </div>
        <div className="mb-4 flex flex-col gap-2">
          <label htmlFor="game-publisher" className="font-bold text-white">
            Publisher
          </label>
          <select
            id="game-publisher"
            className="rounded bg-[#181a20] px-3 py-2 text-white border border-neon-yellow focus:outline-none focus:ring-2 focus:ring-neon-yellow"
            value={publisherId}
            onChange={(e) => setPublisherId(e.target.value)}
            required
          >
            <option value="">Select publisher</option>
            {publishers.map((publisher) => (
              <option key={publisher.id} value={publisher.id}>
                {publisher.name}
              </option>
            ))}
          </select>
        </div>
        <fieldset className="mb-6 flex flex-col gap-2">
          <legend className="mb-2 font-bold text-white">Consoles</legend>
          <div className="grid max-h-48 gap-2 overflow-y-auto rounded bg-[#181a20] p-3 border border-neon-yellow">
            {consoles.map((consoleData) => (
              <label key={consoleData.id} className="flex items-center gap-2 text-white">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-neon-yellow"
                  checked={selectedConsoleIds.includes(String(consoleData.id))}
                  onChange={() => toggleConsole(String(consoleData.id))}
                />
                {consoleData.name}
              </label>
            ))}
          </div>
        </fieldset>
        {error && <p className="mb-4 text-center font-semibold text-white">{error}</p>}
        <div className="flex justify-center gap-4">
          <GameButton type="submit" accent="yellow" disabled={loading}>
            {loading ? "Adding..." : "Add Game"}
          </GameButton>
          <Link href="/games" className="rounded-full border-2 border-neon-yellow px-6 py-2 text-lg font-bold text-white transition-all hover:bg-[#4f4820]">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
