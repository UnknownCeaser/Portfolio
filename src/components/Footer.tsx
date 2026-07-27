const links = [
  { label: "GitHub", href: "https://github.com/UnknownCeaser" },
  { label: "Email", href: "mailto:sayhitojayjay@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 w-full border-t border-dotted border-outline-variant bg-surface-container-low py-12">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-8 px-margin-desktop md:flex-row">
        <div>
          <div className="mb-2 font-serif text-headline-md text-primary">Bukola Oludiran</div>
          <p className="font-sans text-body-md text-on-surface-variant opacity-80">
            Full-stack product engineer © 2026 Bukola Oludiran
          </p>
        </div>
        <div className="flex gap-8">
          {links.map((link) => (
            <a
              className="font-sans text-label-sm text-on-surface-variant transition-colors hover:text-tertiary"
              href={link.href}
              key={link.label}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
