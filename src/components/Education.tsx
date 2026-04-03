import { education } from "@/data/content";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-4xl px-6 py-24">
      <h2 className="mb-8 text-2xl font-bold text-white">
        <span className="mr-3 inline-block h-6 w-1 rounded-full bg-sky-500" />
        Education
      </h2>
      <div className="space-y-6">
        {education.map((edu) => (
          <div
            key={`${edu.institution}-${edu.degree}`}
            className="border-l-2 border-sky-500/30 pl-6"
          >
            <p className="mb-1 text-sm text-zinc-500">{edu.year}</p>
            <h3 className="text-lg font-semibold text-white">{edu.degree}</h3>
            <p className="text-sm text-sky-400">{edu.institution} — {edu.location}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
