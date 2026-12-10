"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

interface StarfieldProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function Starfield({ isMobile, reducedMotion }: StarfieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = isMobile ? 650 : 1800;

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color("#E8EAF6"),
      new THREE.Color("#22D3EE"),
      new THREE.Color("#6C4CF1"),
      new THREE.Color("#FF8A4C"),
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const r1 = seededRandom(i + 1);
      const r2 = seededRandom(i * 2 + 17);
      const r3 = seededRandom(i * 3 + 31);
      const r4 = seededRandom(i * 5 + 53);

      positions[i3] = (r1 - 0.5) * 72;
      positions[i3 + 1] = (r2 - 0.5) * 48;
      positions[i3 + 2] = 18 - r3 * 110;

      const colorIndex = r4 > 0.86 ? 1 : r4 > 0.74 ? 2 : r4 > 0.68 ? 3 : 0;
      const col = palette[colorIndex] ?? palette[0]!;
      colors[i3] = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.z += delta * 0.008;
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        size={isMobile ? 0.16 : 0.13}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
