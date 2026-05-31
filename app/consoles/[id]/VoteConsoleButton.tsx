"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function VoteConsoleButton({ id, currentRating }: { id: string; currentRating: number | null }) {
  const [vote, setVote] = useState<number | null>(currentRating);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleVote = async (v: number) => {
    setLoading(true);
    await fetch(`http://localhost:8000/consoles/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fan_rating: v }),
    });
    setVote(v);
    setLoading(false);
    router.refresh();
  };

  return (
    <div className="flex flex-col items-center">
      <div className="text-white mb-2">Fan Vote</div>
      <div className="flex gap-1">
        {[...Array(10)].map((_, i) => (
          <button
            key={i}
            className={`w-8 h-8 rounded-full border-2 border-neon-yellow text-white font-bold text-lg flex items-center justify-center ${vote === i + 1 ? "bg-neon-yellow" : "bg-[#23263a] text-white *:**:hover:bg-neon-yellow"} ${loading ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
            onClick={() => handleVote(i + 1)}
            disabled={loading}
            aria-label={`Vote ${i + 1}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
