"use client";

import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { skillGroups } from "@/data/skills";
import { useSceneStore } from "@/store/useSceneStore";
import { isOverHtmlOverlay } from "./pointerGuard";

interface ConstellationLayout {
  position: [number, number, number];
  stars: [number, number, number][];
  edges: [number, number][];
}

const CONSTELLATION_LAYOUTS: Record<string, ConstellationLayout> = {
  languages: {
    position: [-5.4, 2.1, -15.5],
    stars: [
      [-1.1, 0.7, 0],
      [-0.2, 1.1, 0.2],
      [0.6, 0.3, -0.1],
      [1.2, -0.5, 0.1],
      [-0.3, -0.6, 0.2],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
      [4, 0],
    ],
  },
  frontend: {
    position: [0.2, 2.6, -17.5],
    stars: [
      [-1.0, 0.2, 0],
      [-0.1, 0.9, 0.15],
      [0.9, 0.7, -0.1],
      [0.5, -0.4, 0.2],
      [-0.5, -0.8, -0.15],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 3],
    ],
  },
  backend: {
    position: [5.5, 1.6, -15.2],
    stars: [
      [-1.1, -0.5, 0.1],
      [-0.3, 0.3, 0],
      [0.1, 1.0, -0.2],
      [0.9, 0.4, 0.1],
      [1.0, -0.6, 0],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 4],
    ],
  },
  databases: {
    position: [-4.6, -1.6, -17.8],
    stars: [
      [-0.9, 0.6, 0],
      [0.2, 0.8, 0.15],
      [1.0, 0.1, -0.1],
      [0.1, -0.7, 0.1],
      [-0.8, -0.4, -0.1],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ],
  },
  tools: {
    position: [0.4, -1.9, -15.0],
    stars: [
      [-1.2, 0.4, 0.1],
      [-0.4, 0.9, -0.1],
      [0.3, 0.1, 0.2],
      [1.1, 0.6, 0],
      [0.8, -0.7, -0.15],
      [-0.4, -0.6, 0.1],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
      [4, 5],
      [5, 0],
    ],
  },
  core: {
    position: [5.0, -1.5, -18.2],
    stars: [
      [0, 1.1, 0],
      [1.0, 0.3, 0.15],
      [0.6, -0.8, -0.1],
      [-0.6, -0.8, 0.1],
      [-1.0, 0.3, -0.15],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
      [0, 2],
    ],
  },
};

interface ConstellationItemProps {
  id: string;
  accent: string;
  layout: ConstellationLayout;
  reducedMotion: boolean;
}

function ConstellationItem({
  id,
  accent,
  layout,
  reducedMotion,
}: ConstellationItemProps) {
  const groupRef = useRef<THREE.Group>(null);
  const hoveredSkillId = useSceneStore((s) => s.hoveredSkillId);
  const selectedSkillId = useSceneStore((s) => s.selectedSkillId);
  const setHoveredSkillId = useSceneStore((s) => s.setHoveredSkillId);
  const setSelectedSkillId = useSceneStore((s) => s.setSelectedSkillId);

  const isActive = hoveredSkillId === id || selectedSkillId === id;

  const { starGeo, lineGeo } = useMemo(() => {
    const starPositions = new Float32Array(layout.stars.length * 3);
    layout.stars.forEach(([x, y, z], idx) => {
      starPositions[idx * 3] = x;
      starPositions[idx * 3 + 1] = y;
      starPositions[idx * 3 + 2] = z;
    });
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));

    const linePositions = new Float32Array(layout.edges.length * 6);
    layout.edges.forEach(([a, b], idx) => {
      const starA = layout.stars[a] ?? [0, 0, 0];
      const starB = layout.stars[b] ?? [0, 0, 0];
      linePositions[idx * 6] = starA[0];
      linePositions[idx * 6 + 1] = starA[1];
      linePositions[idx * 6 + 2] = starA[2];
      linePositions[idx * 6 + 3] = starB[0];
      linePositions[idx * 6 + 4] = starB[1];
      linePositions[idx * 6 + 5] = starB[2];
    });
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));

    return { starGeo: sGeo, lineGeo: lGeo };
  }, [layout]);

  useEffect(() => {
    return () => {
      starGeo.dispose();
      lineGeo.dispose();
      document.body.style.cursor = "auto";
    };
  }, [starGeo, lineGeo]);

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = Math.sin(t * 0.25 + layout.position[0]) * 0.08;
  });

  function handlePointerOver(e: ThreeEvent<PointerEvent>) {
    if (isOverHtmlOverlay(e)) return;
    e.stopPropagation();
    document.body.style.cursor = "pointer";
    setHoveredSkillId(id);
  }

  function handlePointerOut(e: ThreeEvent<PointerEvent>) {
    e.stopPropagation();
    document.body.style.cursor = "auto";
    if (useSceneStore.getState().hoveredSkillId === id) {
      setHoveredSkillId(null);
    }
  }

  function handleClick(e: ThreeEvent<MouseEvent>) {
    if (isOverHtmlOverlay(e)) return;
    e.stopPropagation();
    const current = useSceneStore.getState().selectedSkillId;
    setSelectedSkillId(current === id ? null : id);
  }

  return (
    <group ref={groupRef} position={layout.position}>
      {/* Invisible hit sphere for easy touch/hover targeting */}
      <mesh
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <sphereGeometry args={[1.45, 10, 10]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial
          color={accent}
          transparent
          opacity={isActive ? 0.95 : 0.42}
        />
      </lineSegments>

      <points geometry={starGeo}>
        <pointsMaterial
          color={isActive ? "#E8EAF6" : accent}
          size={isActive ? 0.24 : 0.16}
          transparent
          opacity={isActive ? 1 : 0.9}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

interface ConstellationsProps {
  reducedMotion: boolean;
}

export function Constellations({ reducedMotion }: ConstellationsProps) {
  return (
    <group>
      {skillGroups.map((group) => {
        const layout = CONSTELLATION_LAYOUTS[group.id];
        if (!layout) return null;
        return (
          <ConstellationItem
            key={group.id}
            id={group.id}
            accent={group.accent}
            layout={layout}
            reducedMotion={reducedMotion}
          />
        );
      })}
    </group>
  );
}
