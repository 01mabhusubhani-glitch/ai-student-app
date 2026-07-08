export default function ImagePage() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold">AI Image Generator</h1>

      <p className="mt-4 text-gray-400">
        Generate amazing AI images in seconds.
      </p>

      <button className="mt-8 px-8 py-3 rounded-xl bg-purple-600 hover:bg-purple-700">
        Generate Image
      </button>
    </main>
  );
}