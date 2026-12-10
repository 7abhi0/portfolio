"use client";

import { projects } from "@/data/projects";
import { useSceneStore } from "@/store/useSceneStore";

export function Projects() {
  const hoveredProjectId = useSceneStore((s) => s.hoveredProjectId);
  const selectedProjectId = useSceneStore((s) => s.selectedProjectId);
  const setHoveredProjectId = useSceneStore((s) => s.setHoveredProjectId);
  const setSelectedProjectId = useSceneStore((s) => s.setSelectedProjectId);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 sm:py-24"
    >
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff8a4c]">
          Planetary Systems
        </p>
        <h2
          id="projects-heading"
          className="mt-2 font-display text-2xl font-bold text-[#e8eaf6] sm:text-3xl"
        >
          Projects
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => {
          const isHighlighted =
            hoveredProjectId === project.id || selectedProjectId === project.id;

          return (
            <article
              key={project.id}
              onMouseEnter={() => setHoveredProjectId(project.id)}
              onMouseLeave={() => {
                if (useSceneStore.getState().hoveredProjectId === project.id) {
                  setHoveredProjectId(null);
                }
              }}
              className={`glass-card flex flex-col justify-between rounded-2xl p-6 transition ${
                isHighlighted ? "border-[#22d3ee]/60" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-[#e8eaf6]">
                    {project.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{ backgroundColor: project.accent }}
                  />
                </div>

                {project.description ? (
                  <p className="mt-3 text-sm leading-relaxed text-[#e8eaf6]/85">
                    {project.description}
                  </p>
                ) : null}

                {project.stack && project.stack.length > 0 ? (
                  <ul
                    aria-label={`${project.name} tech stack`}
                    className="mt-4 flex flex-wrap gap-2"
                  >
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-[var(--color-space-border)] bg-white/5 px-2.5 py-1 font-mono text-xs text-[#a5acc9]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-space-border)] pt-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs font-medium text-[#22d3ee] transition hover:underline"
                  >
                    Live Demo ↗
                  </a>
                  {project.repo ? (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-medium text-[#a5acc9] transition hover:text-[#e8eaf6] hover:underline"
                    >
                      Source Repo ↗
                    </a>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  aria-haspopup="dialog"
                  aria-label={`Inspect ${project.name} planet details`}
                  className="rounded-full border border-[var(--color-space-border)] bg-white/5 px-3 py-1 font-mono text-xs text-[#e8eaf6] transition hover:border-[#22d3ee]/60 hover:text-[#22d3ee]"
                >
                  Details
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
