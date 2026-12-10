"use client";

import { skillGroups } from "@/data/skills";
import { useSceneStore } from "@/store/useSceneStore";

export function Skills() {
  const hoveredSkillId = useSceneStore((s) => s.hoveredSkillId);
  const selectedSkillId = useSceneStore((s) => s.selectedSkillId);
  const setHoveredSkillId = useSceneStore((s) => s.setHoveredSkillId);
  const setSelectedSkillId = useSceneStore((s) => s.setSelectedSkillId);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 sm:py-24"
    >
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22d3ee]">
          Constellations
        </p>
        <h2
          id="skills-heading"
          className="mt-2 font-display text-2xl font-bold text-[#e8eaf6] sm:text-3xl"
        >
          Skills
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => {
          const isActive =
            hoveredSkillId === group.id || selectedSkillId === group.id;

          return (
            <button
              key={group.id}
              type="button"
              aria-pressed={selectedSkillId === group.id}
              onMouseEnter={() => setHoveredSkillId(group.id)}
              onMouseLeave={() => {
                if (useSceneStore.getState().hoveredSkillId === group.id) {
                  setHoveredSkillId(null);
                }
              }}
              onFocus={() => setHoveredSkillId(group.id)}
              onBlur={() => {
                if (useSceneStore.getState().hoveredSkillId === group.id) {
                  setHoveredSkillId(null);
                }
              }}
              onClick={() =>
                setSelectedSkillId(
                  selectedSkillId === group.id ? null : group.id
                )
              }
              className={`glass-card rounded-2xl p-5 text-left transition ${
                isActive
                  ? "border-[#22d3ee]/60 ring-1 ring-[#22d3ee]/40"
                  : "hover:border-[#e8eaf6]/30"
              }`}
            >
              <div className="flex items-center justify-between gap-2.5">
                <span className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: group.accent }}
                  />
                  <span className="font-display text-lg font-semibold text-[#e8eaf6]">
                    {group.label}
                  </span>
                </span>
                <span className="font-mono text-[11px] text-[#a5acc9]">
                  {selectedSkillId === group.id ? "Pinned" : "Constellation"}
                </span>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[var(--color-space-border)] bg-white/5 px-3 py-1 font-mono text-xs text-[#e8eaf6]/90"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>
    </section>
  );
}
