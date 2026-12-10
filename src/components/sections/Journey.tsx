import { certifications, journeyEntries } from "@/data/journey";

export function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="py-16 sm:py-24"
    >
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22d3ee]">
          Trajectory
        </p>
        <h2
          id="journey-heading"
          className="mt-2 font-display text-2xl font-bold text-[#e8eaf6] sm:text-3xl"
        >
          Journey
        </h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <ol className="relative space-y-6 border-l border-[var(--color-space-border)] pl-6 lg:col-span-2">
          {journeyEntries.map((entry) => (
            <li key={entry.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#6c4cf1] ring-4 ring-[#05060f]"
              />
              <div className="glass-card rounded-2xl p-5">
                <span className="font-mono text-xs text-[#22d3ee]">
                  {entry.period}
                </span>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#e8eaf6]">
                  {entry.title}
                </h3>
                <p className="mt-2 text-sm text-[#e8eaf6]/85">{entry.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <aside aria-labelledby="certs-heading" className="glass-card h-fit rounded-2xl p-6">
          <h3
            id="certs-heading"
            className="font-display text-lg font-semibold text-[#e8eaf6]"
          >
            Certifications
          </h3>
          <ul className="mt-4 space-y-4">
            {certifications.map((cert) => (
              <li
                key={cert.id}
                className="border-b border-[var(--color-space-border)] pb-3 last:border-b-0 last:pb-0"
              >
                <p className="text-sm font-medium text-[#e8eaf6]">
                  {cert.title}
                </p>
                <p className="mt-1 font-mono text-xs text-[#a5acc9]">
                  {cert.issuer}
                  {cert.date ? ` · ${cert.date}` : ""}
                </p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
