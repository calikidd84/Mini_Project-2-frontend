"use client";
import GameButton from "../../components/GameButton";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteConsoleButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this console?")) return;
    setLoading(true);
    await fetch(`http://localhost:8000/consoles/${id}`, {
      method: "DELETE",
    });
    setLoading(false);
    router.push("/consoles");
    router.refresh();
  };

  return (
    <GameButton accent="pink" onClick={handleDelete} disabled={loading}>
      Delete
    </GameButton>
  );
}
