"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import GameButton from "../../components/GameButton";

export default function NewPublisherPage() {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [foundedYear, setFoundedYear] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("http://localhost:8000/publishers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        country,
        founded_year: foundedYear ? Number(foundedYear) : null,
      }),
    });

    setLoading(false);

    if (!res.ok) {
      setError("Failed to add publisher");
      return;
    }

    router.push("/publishers");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-[#b57aff] via-[#9b60e6] to-[#b57aff] py-12 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-xl rounded-xl border-4 border-neon-pink bg-[#23263a] p-8 shadow-neon-pink">
        <h1 className="mb-6 text-center text-4xl font-extrabold uppercase tracking-widest text-white drop-shadow-neon-pink">
          New Publisher
        </h1>
        <div className="mb-4 flex flex-col gap-2">
          <label htmlFor="publisher-name" className="font-bold text-white">
            Name
          </label>
          <input
            id="publisher-name"
            className="rounded bg-[#181a20] px-3 py-2 text-white border border-neon-pink focus:outline-none focus:ring-2 focus:ring-neon-pink"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="mb-4 flex flex-col gap-2">
          <label htmlFor="publisher-country" className="font-bold text-white">
            Country
          </label>
          <input
            id="publisher-country"
            className="rounded bg-[#181a20] px-3 py-2 text-white border border-neon-pink focus:outline-none focus:ring-2 focus:ring-neon-pink"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
          />
        </div>
        <div className="mb-6 flex flex-col gap-2">
          <label htmlFor="publisher-founded-year" className="font-bold text-white">
            Founded Year
          </label>
          <input
            id="publisher-founded-year"
            type="number"
            className="rounded bg-[#181a20] px-3 py-2 text-white border border-neon-pink focus:outline-none focus:ring-2 focus:ring-neon-pink"
            value={foundedYear}
            onChange={(e) => setFoundedYear(e.target.value)}
          />
        </div>
        {error && <p className="mb-4 text-center font-semibold text-white">{error}</p>}
        <div className="flex justify-center gap-4">
          <GameButton type="submit" accent="pink" disabled={loading}>
            {loading ? "Adding..." : "Add Publisher"}
          </GameButton>
          <Link href="/publishers" className="rounded-full border-2 border-neon-pink px-6 py-2 text-lg font-bold text-white transition-all hover:bg-[#4a2450]">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
