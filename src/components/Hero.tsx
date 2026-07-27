import Image from "next/image";
import CollageCard from "./CollageCard";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-32">
      <div className="mx-auto grid max-w-[1120px] grid-cols-12 items-center gap-gutter px-margin-desktop">
        <div className="z-20 col-span-12 rounded-[2rem] bg-surface/70 p-8 shadow-sm backdrop-blur-xl sm:p-10 lg:col-span-7">
          <div className="mb-6 inline-block rounded-full border border-secondary/20 bg-secondary-container px-4 py-1 font-sans text-label-sm font-semibold uppercase tracking-widest text-on-secondary-container">
            CREATIVE TECHNOLOGIST
          </div>
          <h1 className="mb-6 max-w-2xl font-serif text-display-lg-mobile font-bold leading-tight tracking-tight text-on-surface md:text-display-lg">
            Painting{" "}
            <span className="italic text-primary underline decoration-primary-container decoration-dotted">
              stories
            </span>{" "}
            with code.
          </h1>
          <p className="mb-10 max-w-lg font-sans text-body-lg leading-relaxed text-on-surface-variant">
            A digital artisan crafting nostalgic, lived-in interfaces inspired by Ghibli
            landscapes and the warmth of a morning tea.
          </p>
          <div className="flex items-center gap-6">
            <button className="rounded-xl bg-primary px-8 py-4 font-serif text-headline-md font-semibold text-on-primary shadow-[0_4px_0_0_#5a4400] transition-all active:translate-y-1 active:shadow-none">
              View My Sketchbook
            </button>
            <a
              className="group flex items-center gap-2 font-sans text-label-sm font-semibold text-on-surface-variant transition-colors hover:text-tertiary"
              href="#"
            >
              The Philosophy
              <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </a>
          </div>
        </div>

        <div className="relative col-span-12 mt-16 h-[500px] lg:col-span-5 lg:mt-0">
          <CollageCard className="absolute top-0 right-0 z-10 h-[400px] w-80" rotation={2}>
            <div className="h-full w-full border border-outline-variant/30 bg-white p-3 shadow-xl">
              <div className="relative h-[85%] w-full overflow-hidden bg-surface-dim">
                <Image
                  alt="A lush Ghibli-inspired watercolor landscape featuring a quaint studio cottage nestled in a meadow of sunflowers under a warm, glowing summer sun."
                  className="object-cover"
                  fill
                  sizes="320px"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYYDgau3wcW8qE4mtVpNXWstblRvSYm2aXZb9n8kWIcIT3H_meLbSKvnWBive1JQ3v8DBJCe0dPulXYIbJJzF0l-e8qEmoifXlhwP3h8i2mzfN-MNuAayWTLo6kGzowWuzmFYivUUSF7IK_irhYomeo4O6QHDHNCDgEY-YQtB8_c5YnITgsDq73k8OeQqGgPT3J1eDtcNcCz-2f5E6iNN0SYCjxp5v1prMN_wJb9Ah09VurQS86Py-wyWJzwT1-6mglRM0j5GvF_M"
                />
                <div className="absolute inset-0 bg-primary/5 mix-blend-multiply" />
              </div>
              <div className="flex h-[15%] items-center justify-center font-serif text-sm text-on-surface-variant italic">
                Meadow Workspace, 2024
              </div>
            </div>
          </CollageCard>

          <CollageCard className="absolute bottom-10 left-0 z-20 h-64 w-64" rotation={-5}>
            <div className="h-full w-full border border-outline-variant/50 bg-surface-container-lowest p-2 shadow-lg">
              <div className="relative h-full w-full">
                <Image
                  alt="A detailed pencil and watercolor sketch of a messy wooden desk covered in technical diagrams and botanical drawings."
                  className="object-cover opacity-80 contrast-125"
                  fill
                  sizes="256px"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8j2h0U32s-XklQW4CCCworQFfNHdyVvzRgP52lu2cCx5iFS2kWcuuDffihnXmvQ1gadomMnvCv7OpRvbC7fKTK8Zt7cLDNoblDa_NJl38vjS70_vfR_AZpGI9itV7gPHCfhvKJg5BhwNxYGXVrXZyRlF5VdTg6sSxT7iVWu9q_ErKHSo0eC2ge0wCldy_1m4vHlyadQnHX6JrehDKyfjKSx1P20hUd5cchVZ82OFPO9Emq41GEjLM-ABJNqWedzLplmHMOU2s5zE"
                />
              </div>
            </div>
          </CollageCard>

          <CollageCard className="absolute top-10 left-20 z-30 h-24 w-24" rotation={12}>
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-sm border-4 border-white/50 bg-tertiary-container shadow-md">
              <span className="material-symbols-outlined text-4xl text-on-tertiary-container">
                eco
              </span>
              <div className="stamp-edge absolute inset-0 bg-white opacity-20" />
            </div>
          </CollageCard>
        </div>
      </div>
    </section>
  );
}
