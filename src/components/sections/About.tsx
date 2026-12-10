import { profile } from "@/data/profile";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-24"
    >
      <div className="glass-card rounded-2xl p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22d3ee]">
          About
        </p>
        <h2
          id="about-heading"
          className="mt-2 font-display text-2xl font-bold text-[#e8eaf6] sm:text-3xl"
        >
          {profile.headline}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#e8eaf6]/90">
          {profile.pitch}
        </p>
        <dl className="mt-6 grid gap-4 border-t border-[var(--color-space-border)] pt-6 sm:grid-cols-2">
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-[#a5acc9]">
              Education
            </dt>
            <dd className="mt-1 text-sm text-[#e8eaf6]">{profile.education}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-[#a5acc9]">
              Focus
            </dt>
            <dd className="mt-1 text-sm text-[#e8eaf6]">{profile.targetRole}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
