import { SpaceCanvasHost } from "@/components/canvas/SpaceCanvasHost";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Nav } from "@/components/Nav";
import { ProjectPanel } from "@/components/ProjectPanel";
import { SceneHud } from "@/components/SceneHud";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <div className="relative z-10 min-h-screen">
      <SpaceCanvasHost />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#22d3ee] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#05060f]"
      >
        Skip to content
      </a>

      <Nav />

      <ErrorBoundary>
        <main id="main-content" className="mx-auto max-w-6xl px-4 sm:px-6">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Contact />
        </main>
      </ErrorBoundary>

      <footer className="border-t border-[var(--color-space-border)] py-8 text-center font-mono text-xs text-[#a5acc9]">
        {profile.name} · {profile.education}
      </footer>

      <SceneHud />
      <ProjectPanel />
    </div>
  );
}
