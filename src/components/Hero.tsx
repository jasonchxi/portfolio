import { siteConfig } from "@/data/content";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
        <p className="text-sm font-medium tracking-widest text-sky-400 uppercase">
          {siteConfig.title}
        </p>
      </div>
      <h1 className="mb-6 bg-gradient-to-br from-white via-zinc-200 to-zinc-400 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-7xl">
        {siteConfig.name}
      </h1>
      <p className="max-w-lg text-lg leading-relaxed text-zinc-400">
        {siteConfig.description}
      </p>
      <div className="mt-8 flex gap-4">
        <a
          href="#projects"
          className="rounded-full bg-sky-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-sky-400"
        >
          View Work
        </a>
        <a
          href="#contact"
          className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-sky-500/50 hover:text-white"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}
