"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useSceneStore } from "@/store/useSceneStore";

export function CameraRig() {
  const { camera } = useThree();
  const reducedMotion = useSceneStore((s) => s.reducedMotion);
  const smoothedProgress = useRef(0);

  const { posCurve, lookCurve } = useMemo(() => {
    const pos = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.5, 14),
      new THREE.Vector3(-2.4, 0.8, 5),
      new THREE.Vector3(0, 0.9, -4),
      new THREE.Vector3(1.2, 0.4, -24),
      new THREE.Vector3(-2.0, 1.3, -49),
      new THREE.Vector3(0, 0.4, -64),
    ]);

    const look = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, -2),
      new THREE.Vector3(0.4, 0.2, -8),
      new THREE.Vector3(0, 0.3, -17),
      new THREE.Vector3(0, 0, -39),
      new THREE.Vector3(0.6, 0.4, -60),
      new THREE.Vector3(0, 0, -76),
    ]);

    return { posCurve: pos, lookCurve: look };
  }, []);

  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    if (reducedMotion) {
      camera.position.set(0, 0.5, 14);
      camera.lookAt(0, 0, -2);
    }
  }, [camera, reducedMotion]);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    const raw = useSceneStore.getState().scrollProgress;
    const clamped = THREE.MathUtils.clamp(raw, 0, 1);
    smoothedProgress.current = THREE.MathUtils.damp(
      smoothedProgress.current,
      clamped,
      4.5,
      delta
    );

    const t = smoothedProgress.current;
    posCurve.getPointAt(t, targetPos);
    lookCurve.getPointAt(t, targetLook);

    camera.position.copy(targetPos);
    camera.lookAt(targetLook);
  });

  return null;
}
