import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
        <Link
        href="/"
        className="text-xl font-light uppercase tracking-[0.25em]"
        >
          Atlas of the Night
        </Link>

        <ul className="flex gap-8">
          <li>
            <Link href="/explore"
            className="transition-colors duration-200 hover:text-gray-300">Explore</Link>
          </li>

          <li>
            <Link href="/constellations"
            className="transition-colors duration-200 hover:text-gray-300">Constellations</Link>
          </li>

          <li>
            <Link href="/about"
            className="transition-colors duration-200 hover:text-gray-300">About</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}