"use client";
import GameButton from "../../components/GameButton";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeletePublisherButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this publisher?")) return;
    setLoading(true);
    await fetch(`http://localhost:8000/publishers/${id}`, {
      method: "DELETE",
    });
    setLoading(false);
    router.push("/publishers");
    router.refresh();
  };

  return (
    <GameButton accent="pink" onClick={handleDelete} disabled={loading}>
      Delete
    </GameButton>
  );
}
