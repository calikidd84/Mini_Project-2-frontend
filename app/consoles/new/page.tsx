"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import GameButton from "../../components/GameButton";

export default function NewConsolePage() {
  const [name, setName] = useState("");
  const [manufacturer, setManufacturer] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("http://localhost:8000/consoles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        manufacturer,
        release_year: releaseYear ? Number(releaseYear) : null,
      }),
    });

    setLoading(false);

    if (!res.ok) {
      setError("Failed to add console");
      return;
    }

    router.push("/consoles");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-[#b57aff] via-[#9b60e6] to-[#b57aff] py-12 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-xl rounded-xl border-4 border-neon-cyan bg-[#23263a] p-8 shadow-neon-cyan">
        <h1 className="mb-6 text-center text-4xl font-extrabold uppercase tracking-widest text-white drop-shadow-neon-cyan">
          New Console
        </h1>
        <div className="mb-4 flex flex-col gap-2">
          <label htmlFor="console-name" className="font-bold text-white">
            Name
          </label>
          <input
            id="console-name"
            className="rounded bg-[#181a20] px-3 py-2 text-white border border-neon-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="mb-4 flex flex-col gap-2">
          <label htmlFor="console-manufacturer" className="font-bold text-white">
            Manufacturer
          </label>
          <input
            id="console-manufacturer"
            className="rounded bg-[#181a20] px-3 py-2 text-white border border-neon-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan"
            value={manufacturer}
            onChange={(e) => setManufacturer(e.target.value)}
            required
          />
        </div>
        <div className="mb-6 flex flex-col gap-2">
          <label htmlFor="console-release-year" className="font-bold text-white">
            Release Year
          </label>
          <input
            id="console-release-year"
            type="number"
            className="rounded bg-[#181a20] px-3 py-2 text-white border border-neon-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan"
            value={releaseYear}
            onChange={(e) => setReleaseYear(e.target.value)}
          />
        </div>
        {error && <p className="mb-4 text-center font-semibold text-white">{error}</p>}
        <div className="flex justify-center gap-4">
          <GameButton type="submit" accent="cyan" disabled={loading}>
            {loading ? "Adding..." : "Add Console"}
          </GameButton>
          <Link href="/consoles" className="rounded-full border-2 border-neon-cyan px-6 py-2 text-lg font-bold text-white transition-all hover:bg-[#1f4b55]">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
