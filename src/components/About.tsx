import { aboutText, skills } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-4xl px-6 py-24">
      <h2 className="mb-8 text-2xl font-bold text-white">
        <span className="mr-3 inline-block h-6 w-1 rounded-full bg-sky-500" />
        About
      </h2>
      <p className="mb-8 max-w-2xl text-lg leading-relaxed text-zinc-400">
        {aboutText}
      </p>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-1.5 text-sm text-sky-300 transition-colors hover:border-sky-400/40 hover:bg-sky-500/20"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
