import Reveal from "./Reveal";

export default function CallToAction() {
  return (
    <section className="relative z-10 py-24">
      <div className="mx-auto max-w-[1120px] px-margin-desktop">
        <Reveal className="relative overflow-hidden rounded-[3rem] border-2 border-dotted border-secondary/30 bg-secondary-container/40 p-16 text-center backdrop-blur-xl">
          <div className="relative z-10">
            <h2 className="mb-6 font-serif text-display-lg font-bold tracking-tight text-on-secondary-container">
              Let&apos;s build something <span className="italic">meaningful</span> together.
            </h2>
            <p className="mx-auto mb-12 max-w-xl font-sans text-body-lg text-on-surface-variant">
              Currently available for creative collaborations, freelance projects, and long-form
              storytelling through code.
            </p>
            <div className="flex flex-col items-center justify-center gap-6 md:flex-row">
              <button className="rounded-full bg-secondary px-10 py-4 font-serif text-headline-md font-semibold text-on-secondary shadow-[0_4px_0_0_#334d33] transition-all active:translate-y-1 active:shadow-none">
                Send a Letter
              </button>
              <a
                className="font-sans text-label-sm font-semibold text-secondary hover:underline"
                href="#"
              >
                Or find me on Twitter
              </a>
            </div>
          </div>
          <div className="absolute -bottom-10 -left-10 h-64 w-64 opacity-10">
            <span className="material-symbols-outlined text-[200px] text-secondary">
              local_florist
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
