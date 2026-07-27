import Reveal from "./Reveal";

type InterludeProps = {
  eyebrow?: string;
  title: string;
  body?: string;
};

/**
 * A text-only beat with no card behind it: every other section sits on a
 * frosted panel for legibility, but this one leans on the video showing
 * through completely, so it reads as a moment in the story rather than
 * another widget. Light text + a dark drop-shadow (rather than an opaque
 * backing) keeps it readable regardless of which part of the clip happens
 * to be playing underneath.
 */
export default function Interlude({ eyebrow, title, body }: InterludeProps) {
  return (
    <section className="relative z-10 flex min-h-[70vh] items-center justify-center px-margin-desktop py-24 text-center">
      <Reveal className="mx-auto max-w-2xl">
        {eyebrow && (
          <span className="mb-4 block font-sans text-label-sm font-semibold uppercase tracking-widest text-primary-fixed drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            {eyebrow}
          </span>
        )}
        <h2 className="font-serif text-display-lg-mobile font-bold tracking-tight text-inverse-on-surface drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)] md:text-display-lg">
          {title}
        </h2>
        {body && (
          <p className="mx-auto mt-6 max-w-xl font-sans text-body-lg text-inverse-on-surface/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
            {body}
          </p>
        )}
      </Reveal>
    </section>
  );
}
