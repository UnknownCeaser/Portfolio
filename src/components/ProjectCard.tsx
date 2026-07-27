import GithubIcon from "./GithubIcon";
import type { PortfolioProject } from "@/data/projects";

const toneClasses = {
  gold: "border-primary/25 bg-primary-container/15",
  green: "border-secondary/25 bg-secondary-container/20",
  blue: "border-tertiary/25 bg-tertiary-container/15",
};

export default function ProjectCard({
  project,
  featured = false,
}: {
  project: PortfolioProject;
  featured?: boolean;
}) {
  return (
    <article
      className={`flex h-full flex-col rounded-[2rem] border p-7 shadow-sm transition-transform duration-300 hover:-translate-y-1 sm:p-8 ${
        toneClasses[project.tone]
      } ${featured ? "lg:p-10" : ""}`}
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <span className="font-sans text-label-sm font-bold uppercase tracking-[0.18em] text-on-surface-variant">
          {project.eyebrow}
        </span>
        <span className="rounded-full border border-outline-variant/60 bg-surface/80 px-3 py-1 font-sans text-xs font-semibold text-on-surface-variant">
          {project.status}
        </span>
      </div>

      <h3
        className={`mb-4 font-serif font-bold tracking-tight text-on-surface ${
          featured ? "text-4xl" : "text-headline-md"
        }`}
      >
        {project.title}
      </h3>
      <p className="mb-7 font-sans text-body-md leading-relaxed text-on-surface-variant">
        {project.description}
      </p>

      <ul className="mb-8 space-y-3">
        {project.highlights.map((highlight) => (
          <li className="flex gap-3 text-sm leading-relaxed text-on-surface-variant" key={highlight}>
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {highlight}
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <div className="mb-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              className="rounded-full bg-surface/80 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-on-surface-variant"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>

        {project.links && project.links.length > 0 && (
          <div className="flex flex-wrap gap-5 border-t border-outline-variant/50 pt-5">
            {project.links.map((link) => (
              <a
                className="inline-flex items-center gap-2 font-sans text-label-sm font-bold text-primary hover:underline"
                href={link.href}
                key={link.href}
                rel={link.kind === "live" ? "noreferrer" : undefined}
                target={link.kind === "live" ? "_blank" : undefined}
              >
                {link.kind === "github" ? (
                  <GithubIcon className="h-4 w-4" />
                ) : (
                  <span className="material-symbols-outlined text-base">open_in_new</span>
                )}
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
