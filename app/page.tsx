export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <h1 className="text-6xl font-bold">StudyIt</h1>

      <p className="mt-4 text-xl text-gray-300">
        Learn. Create. Solve.
      </p>

      <button className="mt-8 px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition">
        Get Started
      </button>
    </main>
  );
}