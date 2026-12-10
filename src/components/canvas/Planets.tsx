"use client";

import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { projects, type Project } from "@/data/projects";
import { useSceneStore } from "@/store/useSceneStore";
import { isOverHtmlOverlay } from "./pointerGuard";

const PLANET_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vViewDir;

  void main() {
    vPos = position;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const PLANET_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uRimColor;
  uniform float uHover;

  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vViewDir;

  float hash3(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(
        mix(hash3(i + vec3(0, 0, 0)), hash3(i + vec3(1, 0, 0)), f.x),
        mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x),
        f.y
      ),
      mix(
        mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x),
        mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x),
        f.y
      ),
      f.z
    );
  }

  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p *= 2.04;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 samplePos = vPos * 2.4 + vec3(uSeed * 5.0, uTime * 0.08, uSeed * 3.0);
    float bands = sin(vPos.y * 5.5 + fbm3(samplePos) * 4.0) * 0.5 + 0.5;
    float detail = fbm3(samplePos * 1.6);
    float pattern = mix(bands, detail, 0.55);

    vec3 baseCol = mix(uColorA, uColorB, pattern);

    vec3 lightDir = normalize(vec3(0.7, 0.5, 0.6));
    float diff = max(dot(normalize(vNormal), lightDir), 0.14);

    float fresnel = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewDir)), 0.0), 3.0);
    vec3 rim = uRimColor * fresnel * (0.65 + uHover * 0.55);

    vec3 finalCol = baseCol * diff + rim;
    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

const PLANET_POSITIONS: [number, number, number][] = [
  [-3.2, 0.6, -34.0],
  [3.4, -0.4, -37.5],
  [-2.6, -1.1, -41.5],
  [2.8, 1.1, -45.0],
];

const PLANET_PALETTES: { a: string; b: string; rim: string }[] = [
  { a: "#1E164B", b: "#6C4CF1", rim: "#22D3EE" },
  { a: "#0B2B3A", b: "#22D3EE", rim: "#6C4CF1" },
  { a: "#3E1F14", b: "#FF8A4C", rim: "#E8EAF6" },
  { a: "#181C3A", b: "#6C4CF1", rim: "#FF8A4C" },
];

interface PlanetMeshProps {
  project: Project;
  index: number;
  isMobile: boolean;
  reducedMotion: boolean;
}

function PlanetMesh({
  project,
  index,
  isMobile,
  reducedMotion,
}: PlanetMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const hoveredProjectId = useSceneStore((s) => s.hoveredProjectId);
  const selectedProjectId = useSceneStore((s) => s.selectedProjectId);
  const setHoveredProjectId = useSceneStore((s) => s.setHoveredProjectId);
  const setSelectedProjectId = useSceneStore((s) => s.setSelectedProjectId);

  const isHighlighted =
    hoveredProjectId === project.id || selectedProjectId === project.id;

  const position = PLANET_POSITIONS[index] ?? [0, 0, -36 - index * 4];
  const palette = PLANET_PALETTES[index] ?? PLANET_PALETTES[0]!;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeed: { value: index + 1.37 },
      uColorA: { value: new THREE.Color(palette.a) },
      uColorB: { value: new THREE.Color(palette.b) },
      uRimColor: { value: new THREE.Color(palette.rim) },
      uHover: { value: 0 },
    }),
    [index, palette.a, palette.b, palette.rim]
  );

  useFrame((_, delta) => {
    if (matRef.current) {
      if (!reducedMotion && matRef.current.uniforms.uTime) {
        matRef.current.uniforms.uTime.value += delta;
      }
      if (matRef.current.uniforms.uHover) {
        const target = isHighlighted ? 1 : 0;
        matRef.current.uniforms.uHover.value = THREE.MathUtils.lerp(
          matRef.current.uniforms.uHover.value as number,
          target,
          0.12
        );
      }
    }

    if (!reducedMotion && groupRef.current) {
      groupRef.current.rotation.y += delta * (0.14 - index * 0.02);
    }
  });

  function handlePointerOver(e: ThreeEvent<PointerEvent>) {
    if (isOverHtmlOverlay(e)) return;
    e.stopPropagation();
    document.body.style.cursor = "pointer";
    setHoveredProjectId(project.id);
  }

  function handlePointerOut(e: ThreeEvent<PointerEvent>) {
    e.stopPropagation();
    document.body.style.cursor = "auto";
    if (useSceneStore.getState().hoveredProjectId === project.id) {
      setHoveredProjectId(null);
    }
  }

  function handleClick(e: ThreeEvent<MouseEvent>) {
    if (isOverHtmlOverlay(e)) return;
    e.stopPropagation();
    setSelectedProjectId(project.id);
  }

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  const segments = isMobile ? 20 : 28;
  const ringSegments = isMobile ? 32 : 48;

  return (
    <group
      ref={groupRef}
      position={position}
      scale={isHighlighted ? project.planetScale * 1.07 : project.planetScale}
    >
      <mesh
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <sphereGeometry args={[1, segments, segments]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={PLANET_VERTEX}
          fragmentShader={PLANET_FRAGMENT}
          uniforms={uniforms}
        />
      </mesh>

      {index === 0 ? (
        <mesh rotation={[Math.PI * 0.38, 0.25, 0]}>
          <ringGeometry args={[1.38, 1.82, ringSegments]} />
          <meshBasicMaterial
            color={project.accent}
            side={THREE.DoubleSide}
            transparent
            opacity={0.35}
            depthWrite={false}
          />
        </mesh>
      ) : null}
    </group>
  );
}

interface PlanetsProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

export function Planets({ isMobile, reducedMotion }: PlanetsProps) {
  return (
    <group>
      {projects.map((project, index) => (
        <PlanetMesh
          key={project.id}
          project={project}
          index={index}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}
