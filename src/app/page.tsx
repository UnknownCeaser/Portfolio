import Link from "next/link";
import FantasyCanvas from "@/components/FantasyCanvas";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import VideoBackdrop from "@/components/VideoBackdrop";
import { clientProjects, featuredProjects, labProjects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <VideoBackdrop poster="/videos/man-typing-poster.jpg" src="/videos/man-typing.mp4" />
      <FantasyCanvas />

      <main className="relative z-10">
        <section className="flex min-h-screen items-center px-5 pb-16 pt-32 sm:px-12">
          <div className="mx-auto w-full max-w-[1120px]">
            <Reveal className="max-w-4xl rounded-[2.5rem] border border-white/30 bg-surface/88 p-8 shadow-2xl backdrop-blur-xl sm:p-12 lg:p-16">
              <span className="mb-6 block font-sans text-label-sm font-bold uppercase tracking-[0.2em] text-primary">
                Full-stack product engineer
              </span>
              <h1 className="mb-7 max-w-4xl font-serif text-5xl font-bold leading-[1.05] tracking-tight text-on-surface sm:text-7xl lg:text-8xl">
                I build thoughtful software from idea to production.
              </h1>
              <p className="mb-10 max-w-2xl font-sans text-body-lg leading-relaxed text-on-surface-variant">
                I turn complex product problems into polished web applications—designing the
                interface, architecture, APIs, data models, and AI-powered workflows behind them.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-sans text-label-sm font-bold tracking-wide text-on-primary shadow-lg transition-transform hover:-translate-y-0.5"
                  href="/projects"
                >
                  Explore selected work
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </Link>
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface/80 px-8 py-4 font-sans text-label-sm font-bold tracking-wide text-on-surface transition-colors hover:border-primary"
                  href="mailto:sayhitojayjay@gmail.com"
                >
                  Start a conversation
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="paper-texture bg-surface py-28" id="work">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-12">
            <Reveal className="mb-14 max-w-3xl">
              <span className="mb-4 block font-sans text-label-sm font-bold uppercase tracking-[0.2em] text-primary">
                Selected product work
              </span>
              <h2 className="mb-5 font-serif text-5xl font-bold tracking-tight text-on-surface sm:text-6xl">
                Product thinking, all the way down.
              </h2>
              <p className="font-sans text-body-lg text-on-surface-variant">
                From the interaction model to the infrastructure behind it, I work across the
                product surface to make the whole system coherent.
              </p>
            </Reveal>

            <div className="grid gap-8 lg:grid-cols-2">
              {featuredProjects.map((project, index) => (
                <Reveal delay={index * 0.1} key={project.title}>
                  <ProjectCard featured project={project} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-surface-container-low py-28">
          <div className="mx-auto grid max-w-[1120px] gap-12 px-5 sm:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <Reveal>
              <span className="mb-4 block font-sans text-label-sm font-bold uppercase tracking-[0.2em] text-tertiary">
                Shipped for a client
              </span>
              <h2 className="mb-5 font-serif text-5xl font-bold tracking-tight text-on-surface">
                Real work, real users.
              </h2>
              <p className="mb-8 font-sans text-body-lg text-on-surface-variant">
                Ayoé Event House is live today. AKILI is approaching deployment, with its case
                study coming after client approval.
              </p>
              <Link
                className="font-sans text-label-sm font-bold uppercase tracking-widest text-primary hover:underline"
                href="/projects#client-work"
              >
                See client work
              </Link>
            </Reveal>
            <Reveal delay={0.1}>
              <ProjectCard project={clientProjects[0]} />
            </Reveal>
          </div>
        </section>

        <section className="bg-inverse-surface py-28 text-inverse-on-surface">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-12">
            <Reveal className="mb-14 max-w-3xl">
              <span className="mb-4 block font-sans text-label-sm font-bold uppercase tracking-[0.2em] text-primary-fixed">
                The lab
              </span>
              <h2 className="mb-5 font-serif text-5xl font-bold tracking-tight sm:text-6xl">
                Experiments with deeper systems.
              </h2>
              <p className="font-sans text-body-lg text-inverse-on-surface/75">
                Benchmarked retrieval, supervised agent runtimes, and new ways of organizing
                software-building systems.
              </p>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-3">
              {labProjects.map((project, index) => (
                <Reveal delay={index * 0.08} key={project.title}>
                  <div className="h-full rounded-3xl border border-white/15 bg-white/5 p-7">
                    <span className="mb-6 block text-xs font-bold uppercase tracking-[0.16em] text-primary-fixed">
                      {project.status}
                    </span>
                    <h3 className="mb-3 font-serif text-2xl font-bold">{project.title}</h3>
                    <p className="text-sm leading-relaxed text-inverse-on-surface/70">
                      {project.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Link
              className="mt-10 inline-flex items-center gap-2 font-sans text-label-sm font-bold uppercase tracking-widest text-primary-fixed hover:underline"
              href="/projects#lab"
            >
              Enter the lab
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
          </div>
        </section>

        <section className="bg-surface py-28">
          <Reveal className="mx-auto max-w-3xl px-5 text-center sm:px-12">
            <span className="mb-4 block font-sans text-label-sm font-bold uppercase tracking-[0.2em] text-secondary">
              Currently open to opportunities
            </span>
            <h2 className="mb-6 font-serif text-5xl font-bold tracking-tight text-on-surface sm:text-6xl">
              Looking for a full-stack product engineer?
            </h2>
            <p className="mx-auto mb-9 max-w-2xl text-body-lg text-on-surface-variant">
              I’m interested in teams where product judgment, engineering depth, and a bias toward
              shipping all matter.
            </p>
            <a
              className="inline-flex rounded-full bg-secondary px-9 py-4 font-sans text-label-sm font-bold tracking-wide text-on-secondary"
              href="mailto:sayhitojayjay@gmail.com"
            >
              sayhitojayjay@gmail.com
            </a>
          </Reveal>
        </section>
      </main>
    </>
  );
}
