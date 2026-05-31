interface ErrorProps {
  message?: string;
}

export default function Error({ message }: ErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[30vh] w-full">
      <div className="text-2xl font-bold text-neon-pink mb-2">Error</div>
      <div className="text-lg text-white bg-[#2a1a2e] rounded-lg px-4 py-2 border-2 border-neon-pink">
        {message || "Something went wrong. Please try again."}
      </div>
    </div>
  );
}
