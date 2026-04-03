import { experience } from "@/data/content";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-24">
      <h2 className="mb-8 text-2xl font-bold text-white">
        <span className="mr-3 inline-block h-6 w-1 rounded-full bg-sky-500" />
        Experience
      </h2>
      <div className="space-y-10">
        {experience.map((exp) => (
          <div
            key={`${exp.company}-${exp.role}`}
            className="border-l-2 border-sky-500/30 pl-6"
          >
            <p className="mb-1 text-sm text-zinc-500">{exp.period}</p>
            <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
            <p className="mb-1 text-sm font-medium text-sky-400">{exp.company}</p>
            <p className="mb-3 text-xs text-zinc-600">{exp.location}</p>
            <ul className="space-y-1">
              {exp.highlights.map((point, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed text-zinc-400">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-500/60" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
