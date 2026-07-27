import Image from "next/image";
import CollageCard from "./CollageCard";
import GithubIcon from "./GithubIcon";
import Reveal from "./Reveal";

type Project = {
  category: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  icon?: string;
  liveUrl?: string;
  githubUrl?: string;
  diagramUrl?: string;
};

// Placeholder projects carried over from the original design concept —
// swap in real names, descriptions, images, and links.
const projects: Project[] = [
  {
    category: "WEB APPLICATION",
    title: "Solstice Almanac",
    description:
      "A weather visualization tool that maps local climates to watercolor-inspired art palettes in real-time.",
    tags: ["REACT", "D3.JS", "CANVAS"],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBOmkwnZ2WA7eZ_7Z6_pDrH_hUbnZcY6apYjio5_qQ8Ho4nP7AMpWTdf93f1sI_DT1PqgPBNZGJo-oNMzT21mpAWYRsUjWoDO9MKpOOo0P3QfOOG7H06yPxsxAIdlxs2V8xZra6Tpt43VrIB7j6x8-ayW4SITGl3cWxCeEAY1xUTlMMBVQ6EEy92RMC0QjIXUJJKENWtNdWHTki4yv78BKieUkzwIEWkzF6IZpRTw6L5Ky_5eGaMkaE1LQLW9dGI_xIHIRGqxFDe2k",
    liveUrl: "#",
    githubUrl: "#",
    diagramUrl: "#",
  },
  {
    category: "EXPERIMENTAL",
    title: "Flora Engine",
    description: "Procedural generation of plant-life for immersive web environments.",
    tags: ["THREE.JS", "WEBGL", "TYPESCRIPT"],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDdy2L7fqHoilYviVCdcNIsf5UJiORFQNwhbr3k0HVbslBYRCFBoO40Hw7RqRHLxBun9k1DLg3pv-2AqpMox_z5IaQXI1Z7rnCS6M4147O_pRZuEj8KLydRIqgCFRtYWRafZ2XObnSKJRYIMHB2b68dgsnHD4nQF_-nCBJBZYzIR5BNZeJTqvkig-W2jzZE2P2Ko-_HlT5OC44FLFB-1N7u0Q-Jwbpp47SAqjR8c7Sg577087rnls56-6SJnA0wY3xUyHJWLhQIOjM",
    githubUrl: "#",
    diagramUrl: "#",
  },
  {
    category: "OPEN SOURCE",
    title: "Color Studio",
    description:
      "Open-source library for creating accessible, watercolor-like gradients using SVG filters.",
    tags: ["SVG", "CSS", "NPM"],
    icon: "palette",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    category: "IN PROGRESS",
    title: "Willow CSS",
    description:
      "A design system for storytellers, focusing on organic layouts and tactile micro-interactions.",
    tags: ["DESIGN SYSTEM", "CSS"],
    icon: "spa",
    githubUrl: "#",
  },
];

export default function PersonalProjects() {
  return (
    <section className="relative z-10">
      <div className="mx-auto max-w-[1120px] px-margin-desktop">
        <Reveal>
          <span className="mb-3 block font-sans text-label-sm font-semibold uppercase tracking-widest text-primary">
            Personal Projects
          </span>
          <h2 className="mb-4 font-serif text-display-lg font-bold tracking-tight text-on-surface">
            Things I&apos;ve built for myself
          </h2>
          <p className="mb-16 max-w-2xl font-sans text-body-lg text-on-surface-variant">
            Side projects and experiments — most with an architecture diagram and a README behind
            the link, for anyone curious how they&apos;re put together.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal delay={(i % 2) * 0.1} key={project.title}>
              <div className="relative flex h-full flex-col rounded-2xl border border-outline-variant bg-surface shadow-sm transition-all hover:border-primary/50 hover:shadow-xl">
                {project.diagramUrl && (
                  <div className="absolute -top-3 -right-3 z-20">
                    <CollageCard rotation={8}>
                      <a
                        aria-label={`View the architecture diagram for ${project.title}`}
                        className="flex flex-col items-center gap-1 rounded-lg border border-primary-fixed-dim/40 bg-primary-fixed px-3 py-2.5 text-on-primary-fixed shadow-md"
                        href={project.diagramUrl}
                      >
                        <span className="material-symbols-outlined text-xl">schema</span>
                        <span className="text-center text-[9px] leading-tight font-bold tracking-wide uppercase">
                          Architecture
                        </span>
                      </a>
                    </CollageCard>
                  </div>
                )}
                <div className="relative aspect-video overflow-hidden rounded-t-2xl bg-surface-dim">
                  {project.image ? (
                    <Image
                      alt={`Preview of ${project.title}`}
                      className="object-cover"
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      src={project.image}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-surface-variant/40">
                      <span className="material-symbols-outlined text-6xl text-primary/60">
                        {project.icon}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="mb-2 font-sans text-label-sm font-semibold text-tertiary">
                    {project.category}
                  </span>
                  <h3 className="mb-2 font-serif text-headline-md font-semibold text-on-surface">
                    {project.title}
                  </h3>
                  <p className="mb-4 flex-1 font-sans text-body-md text-on-surface-variant">
                    {project.description}
                  </p>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        className="rounded-full bg-surface-variant px-3 py-1 text-[11px] font-bold text-on-surface-variant"
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-5 border-t border-outline-variant/50 pt-4">
                    {project.liveUrl && (
                      <a
                        className="flex items-center gap-1.5 font-sans text-label-sm font-semibold text-primary hover:underline"
                        href={project.liveUrl}
                      >
                        <span className="material-symbols-outlined text-base">open_in_new</span>
                        Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        className="flex items-center gap-1.5 font-sans text-label-sm font-semibold text-on-surface-variant transition-colors hover:text-primary"
                        href={project.githubUrl}
                      >
                        <GithubIcon className="h-4 w-4" />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
