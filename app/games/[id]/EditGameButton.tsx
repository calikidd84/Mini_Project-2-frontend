"use client";
import GameButton from "../../components/GameButton";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Publisher {
  id: number;
  name: string;
}

interface ConsoleData {
  id: number;
  name: string;
}

interface EditGameButtonProps {
  id: string;
  initialTitle: string;
  initialGenre: string;
  initialReleaseYear: string;
  initialPublisherId: string;
  initialConsoleIds: string[];
}

export default function EditGameButton({
  id,
  initialTitle,
  initialGenre,
  initialReleaseYear,
  initialPublisherId,
  initialConsoleIds,
}: EditGameButtonProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(initialTitle);
  const [genre, setGenre] = useState(initialGenre);
  const [releaseYear, setReleaseYear] = useState(initialReleaseYear);
  const [publisherId, setPublisherId] = useState(initialPublisherId);
  const [selectedConsoleIds, setSelectedConsoleIds] = useState(initialConsoleIds);
  const [publishers, setPublishers] = useState<Publisher[]>([]);
  const [consoles, setConsoles] = useState<ConsoleData[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!editing || (publishers.length > 0 && consoles.length > 0)) return;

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
  }, [editing, publishers.length, consoles.length]);

  const toggleConsole = (consoleId: string) => {
    setSelectedConsoleIds((current) =>
      current.includes(consoleId)
        ? current.filter((id) => id !== consoleId)
        : [...current, consoleId],
    );
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    await fetch(`http://localhost:8000/games/${id}`, {
      method: "PUT",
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
    setEditing(false);
    router.refresh();
  };

  return editing ? (
    <form onSubmit={handleEdit} className="flex flex-col gap-2 bg-[#181a20] p-4 rounded-xl border-2 border-neon-yellow">
      <input
        className="px-2 py-1 rounded bg-[#23263a] text-white border border-neon-yellow"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      <input
        className="px-2 py-1 rounded bg-[#23263a] text-white border border-neon-yellow"
        placeholder="Genre"
        value={genre}
        onChange={e => setGenre(e.target.value)}
        required
      />
      <input
        className="px-2 py-1 rounded bg-[#23263a] text-white border border-neon-yellow"
        placeholder="Release Year"
        type="number"
        value={releaseYear}
        onChange={e => setReleaseYear(e.target.value)}
        required
      />
      <select
        className="px-2 py-1 rounded bg-[#23263a] text-white border border-neon-yellow"
        value={publisherId}
        onChange={e => setPublisherId(e.target.value)}
        required
      >
        <option value="">Select publisher</option>
        {publishers.map((publisher) => (
          <option key={publisher.id} value={publisher.id}>
            {publisher.name}
          </option>
        ))}
      </select>
      <fieldset className="flex flex-col gap-2">
        <legend className="font-semibold text-white">Consoles</legend>
        <div className="grid max-h-40 gap-2 overflow-y-auto rounded bg-[#23263a] p-2 border border-neon-yellow">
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
      {error && <p className="text-white font-semibold">{error}</p>}
      <div className="flex gap-2 mt-2">
        <GameButton type="submit" accent="yellow" disabled={loading}>Save</GameButton>
        <GameButton type="button" accent="pink" onClick={() => setEditing(false)} disabled={loading}>Cancel</GameButton>
      </div>
    </form>
  ) : (
    <GameButton accent="yellow" onClick={() => setEditing(true)}>
      Edit
    </GameButton>
  );
}
