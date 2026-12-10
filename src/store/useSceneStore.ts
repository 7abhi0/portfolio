"use client";

import { create } from "zustand";

interface SceneState {
  scrollProgress: number;
  hoveredSkillId: string | null;
  selectedSkillId: string | null;
  hoveredProjectId: string | null;
  selectedProjectId: string | null;
  reducedMotion: boolean;
  isMobile: boolean;
  setScrollProgress: (progress: number) => void;
  setHoveredSkillId: (id: string | null) => void;
  setSelectedSkillId: (id: string | null) => void;
  setHoveredProjectId: (id: string | null) => void;
  setSelectedProjectId: (id: string | null) => void;
  setEnvironment: (env: { reducedMotion: boolean; isMobile: boolean }) => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  scrollProgress: 0,
  hoveredSkillId: null,
  selectedSkillId: null,
  hoveredProjectId: null,
  selectedProjectId: null,
  reducedMotion: false,
  isMobile: false,
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  setHoveredSkillId: (hoveredSkillId) => set({ hoveredSkillId }),
  setSelectedSkillId: (selectedSkillId) => set({ selectedSkillId }),
  setHoveredProjectId: (hoveredProjectId) => set({ hoveredProjectId }),
  setSelectedProjectId: (selectedProjectId) => set({ selectedProjectId }),
  setEnvironment: ({ reducedMotion, isMobile }) =>
    set({ reducedMotion, isMobile }),
}));
