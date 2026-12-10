"use client";

import { useEffect, useRef } from "react";
import { projects } from "@/data/projects";
import { useSceneStore } from "@/store/useSceneStore";

export function ProjectPanel() {
  const selectedProjectId = useSceneStore((s) => s.selectedProjectId);
  const setSelectedProjectId = useSceneStore((s) => s.setSelectedProjectId);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const project = projects.find((p) => p.id === selectedProjectId) ?? null;

  useEffect(() => {
    if (!project) return;

    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProjectId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      lastFocusedRef.current?.focus();
    };
  }, [project, setSelectedProjectId]);

  if (!project) return null;

  return (
    <div
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setSelectedProjectId(null);
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05060f]/75 p-4 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-panel-title"
        className="glass-card w-full max-w-xl rounded-2xl border border-[#e8eaf6]/20 p-6 shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 rounded-full"
              style={{ backgroundColor: project.accent }}
            />
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#a5acc9]">
                Planet 0{project.order}
              </p>
              <h2
                id="project-panel-title"
                className="font-display text-2xl font-bold text-[#e8eaf6]"
              >
                {project.name}
              </h2>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setSelectedProjectId(null)}
            aria-label={`Close ${project.name} details`}
            className="rounded-lg border border-[var(--color-space-border)] bg-white/5 px-3 py-1.5 font-mono text-xs text-[#e8eaf6] transition hover:border-[#22d3ee]/60 hover:text-[#22d3ee]"
          >
            Close
          </button>
        </div>

        {project.description ? (
          <p className="mt-4 text-sm leading-relaxed text-[#e8eaf6]/90 sm:text-base">
            {project.description}
          </p>
        ) : null}

        {project.stack && project.stack.length > 0 ? (
          <div className="mt-5">
            <p className="font-mono text-xs uppercase tracking-wider text-[#a5acc9]">
              Stack
            </p>
            <ul
              aria-label={`${project.name} tech stack`}
              className="mt-2 flex flex-wrap gap-2"
            >
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-[var(--color-space-border)] bg-white/5 px-3 py-1 font-mono text-xs text-[#e8eaf6]/90"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--color-space-border)] pt-5">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-[#6c4cf1] px-5 py-2 font-mono text-xs font-semibold text-white transition hover:bg-[#5b3be0]"
          >
            Open Live App ↗
          </a>

          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-[var(--color-space-border)] bg-white/5 px-5 py-2 font-mono text-xs font-medium text-[#e8eaf6] transition hover:border-[#22d3ee]/60 hover:text-[#22d3ee]"
            >
              Source Repo ↗
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
