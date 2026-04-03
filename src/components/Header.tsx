import { siteConfig } from "@/data/content";

export default function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <a href="#" className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-lg font-bold text-transparent">
          {siteConfig.name}
        </a>
        <div className="flex gap-6 text-sm text-zinc-400">
          <a href="#about" className="transition-colors hover:text-sky-400">About</a>
          <a href="#projects" className="transition-colors hover:text-sky-400">Projects</a>
          <a href="#experience" className="transition-colors hover:text-sky-400">Experience</a>
          <a href="#contact" className="transition-colors hover:text-sky-400">Contact</a>
        </div>
      </nav>
    </header>
  );
}
