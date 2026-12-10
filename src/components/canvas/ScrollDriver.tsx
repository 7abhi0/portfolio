"use client";

import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { useSceneStore } from "@/store/useSceneStore";

export function ScrollDriver() {
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    let cancelled = false;
    let trigger: ScrollTriggerType | undefined;

    const enableScrollTrigger = async () => {
      if (motionQuery.matches || trigger || cancelled) return;

      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (cancelled || motionQuery.matches || trigger) return;

      gsap.registerPlugin(ScrollTrigger);
      trigger = ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          useSceneStore.getState().setScrollProgress(self.progress);
        },
      });
    };

    const syncEnv = () => {
      useSceneStore.getState().setEnvironment({
        reducedMotion: motionQuery.matches,
        isMobile: mobileQuery.matches,
      });

      if (motionQuery.matches) {
        trigger?.kill();
        trigger = undefined;
        useSceneStore.getState().setScrollProgress(0);
      } else {
        void enableScrollTrigger();
      }
    };

    syncEnv();
    motionQuery.addEventListener("change", syncEnv);
    mobileQuery.addEventListener("change", syncEnv);

    return () => {
      cancelled = true;
      trigger?.kill();
      motionQuery.removeEventListener("change", syncEnv);
      mobileQuery.removeEventListener("change", syncEnv);
    };
  }, []);

  return null;
}
