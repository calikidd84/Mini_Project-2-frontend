import ErrorView from "../../components/Error";
import { notFound } from "next/navigation";
import EditPublisherButton from "./EditPublisherButton";
import DeletePublisherButton from "./DeletePublisherButton";

interface Publisher {
  id: number;
  name: string;
  country?: string | null;
  founded_year?: number | null;
}

// Server Component: Fetch publisher details
async function getPublisher(id: string): Promise<Publisher | null> {
  const res = await fetch(`http://localhost:8000/publishers/${id}?include=id,name,country,founded_year`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to fetch publisher");
  return res.json();
}

export default async function PublisherDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let publisher: Publisher;
  try {
    const result = await getPublisher(id);
    if (!result) return notFound();
    publisher = result;
  } catch (e: unknown) {
    return <ErrorView message={e instanceof Error ? e.message : "Failed to load publisher"} />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-[#b57aff] via-[#9b60e6] to-[#b57aff] py-12 px-4">
      <div className="bg-[#23263a] rounded-xl border-4 border-neon-pink shadow-neon-pink p-8 w-full max-w-xl flex flex-col items-center">
        <h1 className="text-4xl font-extrabold text-white drop-shadow-neon-pink mb-2 uppercase tracking-widest">
          {publisher.name}
        </h1>
        <div className="text-white font-semibold mb-4">{publisher.country}</div>
        {publisher.founded_year != null && (
          <div className="text-white font-semibold mb-4">Founded: {publisher.founded_year}</div>
        )}
        <div className="flex gap-4 mt-6">
          <EditPublisherButton
            id={String(publisher.id)}
            initialName={publisher.name}
            initialCountry={publisher.country ?? ""}
            initialFoundedYear={publisher.founded_year?.toString() ?? ""}
          />
          <DeletePublisherButton id={String(publisher.id)} />
        </div>
      </div>
    </div>
  );
}
