"use client";

import React, { Component, Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { disposeProceduralTextures } from "@/lib/proceduralTextures";
import { personalInfo } from "@/lib/data";
import { CityWorld } from "./CityWorld";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function checkWebGLAvailable(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function FallbackExperience() {
  return (
    <div className="h-[100dvh] w-full flex items-center justify-center p-6 bg-[#0a0f1d] text-[var(--text-primary)]">
      <div className="glass-card max-w-xl w-full p-8 text-center space-y-5">
        <p className="text-xs font-bold uppercase tracking-widest text-teal-400">
          {personalInfo.title}
        </p>
        <h1 className="text-3xl font-extrabold gradient-text-hero">
          Sudhanva — The Developer City
        </h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          3D WebGL acceleration is unavailable in this browser context. You can
          explore Sudhanva Patil&apos;s complete Network Engineering, Security,
          and AI portfolio through the interactive classic views below.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href="/projects" className="btn-primary">
            Explore Projects
          </Link>
          <Link href="/experience" className="btn-secondary">
            Education &amp; Experience
          </Link>
          <Link href="/skills" className="btn-ghost">
            Skills Universe
          </Link>
          <Link href="/contact" className="btn-ghost">
            Contact &amp; Resume
          </Link>
        </div>
      </div>
    </div>
  );
}

export function CityCanvas({ onReady }: { onReady: () => void }) {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    setWebglSupported(checkWebGLAvailable());
    return () => {
      disposeProceduralTextures();
    };
  }, []);

  if (!webglSupported) {
    return <FallbackExperience />;
  }

  return (
    <WebGLErrorBoundary fallback={<FallbackExperience />}>
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ fov: 48, near: 0.2, far: 320, position: [1.1, 3.35, 41.8] }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        onCreated={() => {
          onReady();
        }}
        className="w-full h-full touch-none"
      >
        <Suspense fallback={null}>
          <CityWorld />
        </Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  );
}
