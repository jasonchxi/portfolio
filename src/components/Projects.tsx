import { projects } from "@/data/content";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-4xl px-6 py-24">
      <h2 className="mb-8 text-2xl font-bold text-white">
        <span className="mr-3 inline-block h-6 w-1 rounded-full bg-sky-500" />
        Projects
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group relative rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-sky-500/40 hover:shadow-[0_0_30px_rgba(14,165,233,0.07)]"
          >
            <div className="absolute inset-x-0 top-0 h-px rounded-t-xl bg-gradient-to-r from-transparent via-sky-500/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <h3 className="mb-2 text-lg font-semibold text-white">
              {project.title}
            </h3>
            <p className="mb-4 text-sm leading-relaxed text-zinc-400">
              {project.description}
            </p>
            <div className="mb-4 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-zinc-800 px-2.5 py-0.5 text-xs text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-4 text-sm">
              {project.link && (
                <a
                  href={project.link}
                  className="text-sky-400 transition-colors hover:text-sky-300"
                >
                  Live Demo →
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  className="text-sky-400 transition-colors hover:text-sky-300"
                >
                  GitHub →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
