type HeroProps = {
  title: string;
  subtitle: string;
  buttonText: string;
};

export default function Hero({
  title,
  subtitle,
  buttonText,
}: HeroProps) {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center text-white">
      <h1 className="text-6xl font-extralight tracking-[0.25em]">
        {title}
      </h1>

      <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">
        {subtitle}
      </p>

      <button className="mt-12 rounded-md border border-white px-8 py-3 transition duration-300 hover:bg-white hover:text-black">
        {buttonText}
      </button>
    </section>
  );
}