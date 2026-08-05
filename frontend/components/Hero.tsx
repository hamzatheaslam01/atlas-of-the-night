export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
      <h1 className="text-6xl font-light tracking-wide">
        Atlas of the Night
      </h1>

      <p className="mt-6 max-w-xl text-center text-lg text-gray-400">
        Every constellation remembers a story.
      </p>

      <button className="mt-10 rounded-md border border-white px-8 py-3 transition hover:bg-white hover:text-black">
        Begin beneath the stars
      </button>
    </section>
  );
}