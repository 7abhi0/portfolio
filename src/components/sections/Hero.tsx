import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="launch"
      aria-labelledby="hero-heading"
      className="flex min-h-[88svh] flex-col justify-center py-16 sm:py-24"
    >
      <div className="max-w-3xl space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22d3ee] sm:text-sm">
          {profile.targetRole}
        </p>

        <h1
          id="hero-heading"
          className="font-display text-4xl font-bold tracking-tight text-[#e8eaf6] sm:text-6xl"
        >
          {profile.name}
        </h1>

        <p className="text-lg leading-relaxed text-[#e8eaf6]/90 sm:text-xl">
          {profile.pitch}
        </p>

        <p className="font-mono text-xs text-[#a5acc9] sm:text-sm">
          {profile.education}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#projects"
            className="inline-flex items-center rounded-full bg-[#6c4cf1] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5b3be0]"
          >
            Explore Projects
          </a>
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center rounded-full border border-[var(--color-space-border)] bg-white/5 px-6 py-3 text-sm font-semibold text-[#e8eaf6] transition hover:border-[#22d3ee]/60 hover:text-[#22d3ee]"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
