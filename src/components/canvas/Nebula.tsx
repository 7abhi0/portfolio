"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

interface NebulaProps {
  reducedMotion: boolean;
}

const NEBULA_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const NEBULA_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      val += amp * noise(p);
      p *= 2.05;
      amp *= 0.5;
    }
    return val;
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float dist = length(centered) * 2.0;
    float falloff = smoothstep(1.0, 0.1, dist);

    vec2 q = vUv * 3.2 + vec2(uTime * 0.02, -uTime * 0.015);
    float n = fbm(q);
    float cloud = smoothstep(0.25, 0.85, n) * falloff;

    vec3 col = mix(uColorA, uColorB, n);
    gl_FragColor = vec4(col, cloud * 0.28);
  }
`;

export function Nebula({ reducedMotion }: NebulaProps) {
  const matARef = useRef<THREE.ShaderMaterial>(null);
  const matBRef = useRef<THREE.ShaderMaterial>(null);

  const uniformsA = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#6C4CF1") },
      uColorB: { value: new THREE.Color("#22D3EE") },
    }),
    []
  );

  const uniformsB = useMemo(
    () => ({
      uTime: { value: 12 },
      uColorA: { value: new THREE.Color("#6C4CF1") },
      uColorB: { value: new THREE.Color("#FF8A4C") },
    }),
    []
  );

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (matARef.current?.uniforms.uTime) {
      matARef.current.uniforms.uTime.value += delta;
    }
    if (matBRef.current?.uniforms.uTime) {
      matBRef.current.uniforms.uTime.value += delta * 0.8;
    }
  });

  return (
    <group>
      <mesh position={[-3.5, 1.2, -6]}>
        <planeGeometry args={[28, 18]} />
        <shaderMaterial
          ref={matARef}
          vertexShader={NEBULA_VERTEX}
          fragmentShader={NEBULA_FRAGMENT}
          uniforms={uniformsA}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[4.5, -1.5, -28]} rotation={[0, 0, 0.4]}>
        <planeGeometry args={[32, 20]} />
        <shaderMaterial
          ref={matBRef}
          vertexShader={NEBULA_VERTEX}
          fragmentShader={NEBULA_FRAGMENT}
          uniforms={uniformsB}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
