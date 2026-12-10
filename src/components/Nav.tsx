import { profile } from "@/data/profile";

const navLinks = [
  { href: "#launch", label: "Launch" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-space-border)] bg-[#05060f]/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6"
      >
        <a
          href="#launch"
          className="font-display text-sm font-semibold tracking-wide text-[#e8eaf6] sm:text-base"
        >
          {profile.name}
        </a>

        <ul className="order-3 flex w-full items-center gap-4 overflow-x-auto pb-1 text-xs font-medium text-[#a5acc9] sm:order-2 sm:w-auto sm:gap-5 sm:pb-0 sm:text-sm">
          {navLinks.map((link) => (
            <li key={link.href} className="shrink-0">
              <a
                href={link.href}
                className="transition-colors hover:text-[#22d3ee]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={profile.resumeUrl}
          download
          className="order-2 inline-flex shrink-0 items-center rounded-full border border-[#22d3ee]/50 bg-[#22d3ee]/10 px-3.5 py-1.5 font-mono text-xs font-medium text-[#22d3ee] transition hover:bg-[#22d3ee]/20 sm:order-3"
        >
          Download Resume
        </a>
      </nav>
    </header>
  );
}
