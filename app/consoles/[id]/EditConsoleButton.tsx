"use client";
import GameButton from "../../components/GameButton";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface EditConsoleButtonProps {
  id: string;
  initialName: string;
  initialManufacturer: string;
  initialReleaseYear: string;
}

export default function EditConsoleButton({ id, initialName, initialManufacturer, initialReleaseYear }: EditConsoleButtonProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(initialName);
  const [manufacturer, setManufacturer] = useState(initialManufacturer);
  const [releaseYear, setReleaseYear] = useState(initialReleaseYear);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch(`http://localhost:8000/consoles/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        manufacturer,
        release_year: releaseYear ? Number(releaseYear) : null,
      }),
    });
    setLoading(false);
    setEditing(false);
    router.refresh();
  };

  return editing ? (
    <form onSubmit={handleEdit} className="flex flex-col gap-2 bg-[#181a20] p-4 rounded-xl border-2 border-neon-cyan">
      <input
        className="px-2 py-1 rounded bg-[#23263a] text-white border border-neon-cyan"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <input
        className="px-2 py-1 rounded bg-[#23263a] text-white border border-neon-cyan"
        placeholder="Manufacturer"
        value={manufacturer}
        onChange={e => setManufacturer(e.target.value)}
        required
      />
      <input
        className="px-2 py-1 rounded bg-[#23263a] text-white border border-neon-cyan"
        placeholder="Release Year"
        type="number"
        value={releaseYear}
        onChange={e => setReleaseYear(e.target.value)}
      />
      <div className="flex gap-2 mt-2">
        <GameButton type="submit" accent="cyan" disabled={loading}>Save</GameButton>
        <GameButton type="button" accent="pink" onClick={() => setEditing(false)} disabled={loading}>Cancel</GameButton>
      </div>
    </form>
  ) : (
    <GameButton accent="cyan" onClick={() => setEditing(true)}>
      Edit
    </GameButton>
  );
}
