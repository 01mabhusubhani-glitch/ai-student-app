import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight">
        StudyIt
      </h1>

      <p className="mt-6 max-w-xl text-center text-lg text-gray-400">
        Your all-in-one AI-powered study platform.
        Chat with AI, generate images, solve problems, and learn faster.
      </p>

      <div className="mt-10 flex gap-4">
        <Link
          href="/chat"
          className="rounded-xl bg-blue-600 px-8 py-3 font-semibold transition hover:bg-blue-700"
        >
          Get Started
        </Link>

        <Link
          href="/image"
          className="rounded-xl border border-gray-700 px-8 py-3 font-semibold transition hover:bg-white hover:text-black"
        >
          AI Images
        </Link>
      </div>
    </main>
  );
}