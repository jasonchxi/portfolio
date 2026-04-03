import { siteConfig } from "@/data/content";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-24">
      <h2 className="mb-4 text-2xl font-bold text-white">
        <span className="mr-3 inline-block h-6 w-1 rounded-full bg-sky-500" />
        Get in Touch
      </h2>
      <p className="mb-8 max-w-md text-zinc-400">
        Interested in working together? Feel free to reach out.
      </p>
      <div className="flex flex-wrap gap-4">
        <a
          href={`mailto:${siteConfig.email}`}
          className="rounded-full bg-sky-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-sky-400"
        >
          Send Email
        </a>
        {siteConfig.socials.linkedin && (
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-sky-500/50 hover:text-white"
          >
            LinkedIn
          </a>
        )}
        {siteConfig.socials.github && (
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-sky-500/50 hover:text-white"
          >
            GitHub
          </a>
        )}
      </div>
    </section>
  );
}
