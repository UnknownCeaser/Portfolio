import Image from "next/image";
import Reveal from "./Reveal";

export default function FeaturedProjects() {
  return (
    <section className="relative z-10 bg-surface-container-low/70 py-24 backdrop-blur-md">
      <div className="mx-auto max-w-[1120px] px-margin-desktop">
        <div className="mb-16 flex items-end justify-between">
          <Reveal>
            <h2 className="mb-2 font-serif text-display-lg font-bold tracking-tight text-on-surface">
              Featured Projects
            </h2>
            <p className="font-sans text-body-lg text-on-surface-variant">
              A collection of digital artifacts and hand-coded tools.
            </p>
          </Reveal>
          <a
            className="font-sans text-label-sm font-semibold uppercase tracking-widest text-primary decoration-2 hover:underline"
            href="#"
          >
            Browse Archive
          </a>
        </div>

        <div className="grid grid-cols-12 gap-8">
          <Reveal className="group col-span-12 lg:col-span-8" delay={0}>
            <div className="relative h-full overflow-hidden rounded-2xl border border-outline-variant bg-surface p-6 shadow-sm transition-all hover:border-primary/50 hover:shadow-xl">
              <div className="grid h-full grid-cols-1 gap-8 lg:grid-cols-2">
                <div className="flex flex-col justify-center">
                  <span className="mb-2 font-sans text-label-sm font-semibold text-tertiary">
                    WEB APPLICATION
                  </span>
                  <h3 className="mb-4 font-serif text-headline-md font-semibold text-on-surface">
                    Solstice Almanac
                  </h3>
                  <p className="mb-6 font-sans text-body-md text-on-surface-variant">
                    A weather visualization tool that maps local climates to watercolor-inspired
                    art palettes in real-time.
                  </p>
                  <div className="mb-8 flex gap-2">
                    {["REACT", "D3.JS", "CANVAS"].map((tag) => (
                      <span
                        className="rounded-full bg-surface-variant px-3 py-1 text-[11px] font-bold text-on-surface-variant"
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="flex w-fit items-center gap-2 font-sans text-label-sm font-semibold text-primary transition-transform group-hover:translate-x-2">
                    Open Journal <span className="material-symbols-outlined">menu_book</span>
                  </button>
                </div>
                <div className="relative min-h-[300px] overflow-hidden rounded-xl bg-surface-dim">
                  <Image
                    alt="A user interface design for a weather app, showing an abstract background that looks like a watercolor sunrise."
                    className="object-cover"
                    fill
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOmkwnZ2WA7eZ_7Z6_pDrH_hUbnZcY6apYjio5_qQ8Ho4nP7AMpWTdf93f1sI_DT1PqgPBNZGJo-oNMzT21mpAWYRsUjWoDO9MKpOOo0P3QfOOG7H06yPxsxAIdlxs2V8xZra6Tpt43VrIB7j6x8-ayW4SITGl3cWxCeEAY1xUTlMMBVQ6EEy92RMC0QjIXUJJKENWtNdWHTki4yv78BKieUkzwIEWkzF6IZpRTw6L5Ky_5eGaMkaE1LQLW9dGI_xIHIRGqxFDe2k"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="group col-span-12 lg:col-span-4" delay={0.1}>
            <div className="flex h-full flex-col rounded-2xl border border-outline-variant bg-surface p-6 shadow-sm transition-all hover:border-secondary/50 hover:shadow-xl">
              <div className="mb-6 aspect-square overflow-hidden rounded-xl bg-secondary-container/30">
                <div className="relative h-full w-full">
                  <Image
                    alt="A close-up of a digital design project featuring delicate botanical illustrations integrated into a mobile app interface."
                    className="object-cover"
                    fill
                    sizes="(min-width: 1024px) 25vw, 90vw"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdy2L7fqHoilYviVCdcNIsf5UJiORFQNwhbr3k0HVbslBYRCFBoO40Hw7RqRHLxBun9k1DLg3pv-2AqpMox_z5IaQXI1Z7rnCS6M4147O_pRZuEj8KLydRIqgCFRtYWRafZ2XObnSKJRYIMHB2b68dgsnHD4nQF_-nCBJBZYzIR5BNZeJTqvkig-W2jzZE2P2Ko-_HlT5OC44FLFB-1N7u0Q-Jwbpp47SAqjR8c7Sg577087rnls56-6SJnA0wY3xUyHJWLhQIOjM"
                  />
                </div>
              </div>
              <span className="mb-2 font-sans text-label-sm font-semibold text-secondary">
                EXPERIMENTAL
              </span>
              <h3 className="mb-2 font-serif text-headline-md font-semibold text-on-surface">
                Flora Engine
              </h3>
              <p className="flex-grow font-sans text-body-md text-on-surface-variant">
                Procedural generation of plant-life for immersive web environments.
              </p>
            </div>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-4" delay={0.2}>
            <div className="h-full rounded-2xl border border-outline-variant bg-surface p-6 shadow-sm transition-all hover:border-tertiary/50 hover:shadow-xl">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-tertiary-container/20 text-tertiary">
                <span className="material-symbols-outlined">palette</span>
              </div>
              <h3 className="mb-2 font-serif text-headline-md font-semibold text-on-surface">
                Color Studio
              </h3>
              <p className="font-sans text-body-md text-on-surface-variant">
                Open-source library for creating accessible, watercolor-like gradients using SVG
                filters.
              </p>
            </div>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-8" delay={0.3}>
            <div className="flex items-center justify-between rounded-2xl border border-primary/20 bg-primary-container/20 p-6 shadow-sm transition-all hover:bg-primary-container/30">
              <div className="max-w-md">
                <h3 className="mb-2 font-serif text-headline-md font-semibold text-on-primary-container">
                  Currently Building: Willow CSS
                </h3>
                <p className="font-sans text-body-md text-on-surface-variant">
                  A design system for storytellers, focusing on organic layouts and tactile
                  micro-interactions.
                </p>
              </div>
              <div className="hidden h-32 w-32 opacity-20 md:block">
                <span className="material-symbols-outlined text-[128px] text-primary">spa</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
