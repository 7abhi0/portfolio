"use client";

import { Canvas } from "@react-three/fiber";
import { useSceneStore } from "@/store/useSceneStore";
import { CameraRig } from "./CameraRig";
import { Constellations } from "./Constellations";
import { Nebula } from "./Nebula";
import { Planets } from "./Planets";
import { Starfield } from "./Starfield";

export default function SpaceScene() {
  const isMobile = useSceneStore((s) => s.isMobile);
  const reducedMotion = useSceneStore((s) => s.reducedMotion);
  const eventSource =
    typeof document !== "undefined" ? document.body : undefined;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{
          fov: isMobile ? 56 : 45,
          near: 0.1,
          far: 160,
          position: [0, 0.5, 14],
        }}
        frameloop={reducedMotion ? "demand" : "always"}
        gl={{
          antialias: !isMobile,
          powerPreference: "high-performance",
          alpha: true,
        }}
        eventSource={eventSource}
        eventPrefix="client"
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[6, 5, 8]} intensity={1.1} color="#E8EAF6" />
        <CameraRig />
        <Starfield isMobile={isMobile} reducedMotion={reducedMotion} />
        <Nebula reducedMotion={reducedMotion} />
        <Constellations reducedMotion={reducedMotion} />
        <Planets isMobile={isMobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
