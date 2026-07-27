"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import GithubIcon from "./GithubIcon";

const links = [{ label: "Projects", href: "/projects" }];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <div className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-6">
      <nav className="flex w-full max-w-xl items-center justify-between gap-3 rounded-full border border-outline-variant/30 bg-surface/70 px-4 py-3 shadow-lg shadow-on-surface/5 backdrop-blur-xl sm:gap-8 sm:px-6">
        <Link
          className="whitespace-nowrap font-serif text-lg italic text-primary sm:text-headline-md"
          href="/"
        >
          Bukola Oludiran
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                className={
                  isActive
                    ? "border-b-2 border-primary pb-1 font-sans text-body-lg text-primary"
                    : "font-sans text-body-lg text-on-surface-variant transition-colors hover:text-primary"
                }
                href={link.href}
                key={link.label}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
        <div className="flex items-center gap-3 sm:gap-5">
          <a
            aria-label="GitHub profile"
            className="text-on-surface-variant transition-colors hover:text-primary"
            href="https://github.com/UnknownCeaser"
            rel="noreferrer"
            target="_blank"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
          <a
            className="whitespace-nowrap rounded-full border-b-2 border-primary/20 bg-primary-container px-3 py-2 font-sans text-xs font-semibold tracking-wide text-on-primary-container transition-all hover:bg-primary-fixed active:translate-y-px sm:px-6 sm:text-label-sm sm:tracking-wider"
            href="mailto:sayhitojayjay@gmail.com"
          >
            <span className="sm:hidden">Email</span>
            <span className="hidden sm:inline">Hire Me</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
