"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { ScrollDriver } from "./ScrollDriver";

const SpaceScene = dynamic(() => import("./SpaceScene"), {
  ssr: false,
  loading: () => null,
});

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl")
    );
  } catch {
    return false;
  }
}

export function SpaceCanvasHost() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!hasWebGLSupport()) return;

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(() => setReady(true), { timeout: 600 });
      return () => w.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setReady(true), 60);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <ScrollDriver />
      {ready ? (
        <ErrorBoundary fallback={null}>
          <SpaceScene />
        </ErrorBoundary>
      ) : null}
    </>
  );
}
