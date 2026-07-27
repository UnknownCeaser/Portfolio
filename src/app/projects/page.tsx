import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { clientProjects, featuredProjects, labProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Selected Work | Bukola Oludiran",
  description:
    "Product engineering, shipped client work, and experimental systems by Bukola Oludiran.",
};

function ProjectSection({
  eyebrow,
  title,
  description,
  projects,
  id,
}: {
  eyebrow: string;
  title: string;
  description: string;
  projects: typeof featuredProjects;
  id: string;
}) {
  return (
    <section className="scroll-mt-28" id={id}>
      <Reveal className="mb-12 max-w-3xl">
        <span className="mb-3 block font-sans text-label-sm font-bold uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </span>
        <h2 className="mb-4 font-serif text-4xl font-bold tracking-tight text-on-surface sm:text-5xl">
          {title}
        </h2>
        <p className="font-sans text-body-lg text-on-surface-variant">{description}</p>
      </Reveal>
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal delay={(index % 2) * 0.08} key={project.title}>
            <ProjectCard featured={id === "product-work"} project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <main className="paper-texture relative z-10 bg-surface pb-28 pt-40">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-12">
          <Reveal className="mb-24 max-w-4xl">
            <span className="mb-5 block font-sans text-label-sm font-bold uppercase tracking-[0.2em] text-secondary">
              Selected work
            </span>
            <h1 className="mb-7 font-serif text-6xl font-bold tracking-tight text-on-surface sm:text-7xl">
              Products shipped, systems explored.
            </h1>
            <p className="max-w-3xl font-sans text-body-lg text-on-surface-variant">
              Mature products and client work are separated from experiments so the status of
              every project is clear. Public code links will appear only where the repository is
              intentionally prepared for review.
            </p>
          </Reveal>

          <div className="flex flex-col gap-28">
            <ProjectSection
              description="The strongest examples of my end-to-end product engineering: interface, backend, data, infrastructure, and product decisions."
              eyebrow="Featured products"
              id="product-work"
              projects={featuredProjects}
              title="Built across the stack"
            />
            <ProjectSection
              description="Commercial work delivered for real clients, with disclosure and source access handled appropriately."
              eyebrow="Client work"
              id="client-work"
              projects={clientProjects}
              title="Work with real constraints"
            />
            <ProjectSection
              description="Benchmarked experiments and active R&D. These projects demonstrate technical range without being presented as finished products."
              eyebrow="Experimental systems"
              id="lab"
              projects={labProjects}
              title="The lab"
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
