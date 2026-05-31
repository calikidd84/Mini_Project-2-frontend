"use client";
import GameButton from "../../components/GameButton";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface EditPublisherButtonProps {
  id: string;
  initialName: string;
  initialCountry: string;
  initialFoundedYear: string;
}

export default function EditPublisherButton({ id, initialName, initialCountry, initialFoundedYear }: EditPublisherButtonProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(initialName);
  const [country, setCountry] = useState(initialCountry);
  const [foundedYear, setFoundedYear] = useState(initialFoundedYear);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch(`http://localhost:8000/publishers/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        country,
        founded_year: foundedYear ? Number(foundedYear) : null,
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
        placeholder="Country"
        value={country}
        onChange={e => setCountry(e.target.value)}
        required
      />
      <input
        className="px-2 py-1 rounded bg-[#23263a] text-white border border-neon-cyan"
        placeholder="Founded Year"
        type="number"
        value={foundedYear}
        onChange={e => setFoundedYear(e.target.value)}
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
