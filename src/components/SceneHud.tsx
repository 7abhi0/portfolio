"use client";

import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { useSceneStore } from "@/store/useSceneStore";

export function SceneHud() {
  const hoveredSkillId = useSceneStore((s) => s.hoveredSkillId);
  const selectedSkillId = useSceneStore((s) => s.selectedSkillId);
  const setSelectedSkillId = useSceneStore((s) => s.setSelectedSkillId);
  const hoveredProjectId = useSceneStore((s) => s.hoveredProjectId);
  const selectedProjectId = useSceneStore((s) => s.selectedProjectId);

  const activeSkillId = selectedSkillId ?? hoveredSkillId;
  const activeSkill = activeSkillId
    ? skillGroups.find((g) => g.id === activeSkillId) ?? null
    : null;

  const hoveredProject =
    !selectedProjectId && hoveredProjectId
      ? projects.find((p) => p.id === hoveredProjectId) ?? null
      : null;

  if (!activeSkill && !hoveredProject) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 left-1/2 z-30 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 flex-col items-center gap-2"
    >
      {activeSkill ? (
        <div className="glass-card pointer-events-auto flex w-full items-center justify-between gap-3 rounded-xl px-4 py-2.5">
          <div className="min-w-0">
            <p className="flex items-center gap-2 font-display text-sm font-semibold text-[#e8eaf6]">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: activeSkill.accent }}
              />
              <span>{activeSkill.label}</span>
            </p>
            <p className="mt-0.5 truncate font-mono text-xs text-[#a5acc9]">
              {activeSkill.items.join(" · ")}
            </p>
          </div>
          {selectedSkillId ? (
            <button
              type="button"
              onClick={() => setSelectedSkillId(null)}
              aria-label="Dismiss constellation label"
              className="shrink-0 rounded-md border border-[var(--color-space-border)] px-2 py-1 font-mono text-[11px] text-[#a5acc9] transition hover:text-[#e8eaf6]"
            >
              Clear
            </button>
          ) : null}
        </div>
      ) : null}

      {hoveredProject ? (
        <div className="glass-card flex items-center gap-2.5 rounded-full px-4 py-1.5">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: hoveredProject.accent }}
          />
          <span className="font-display text-xs font-semibold text-[#e8eaf6]">
            {hoveredProject.name}
          </span>
          <span className="font-mono text-[11px] text-[#22d3ee]">
            Click to inspect
          </span>
        </div>
      ) : null}
    </div>
  );
}
