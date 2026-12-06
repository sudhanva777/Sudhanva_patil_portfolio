"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  getDistrictBillboardTexture,
  getSignageTexture,
} from "@/lib/proceduralTextures";
import type { JourneyStopId } from "@/lib/cityData";

export function ResearchDome({
  onSelectStop,
}: {
  onSelectStop: (stopId: JourneyStopId) => void;
}) {
  const latticeRef = useRef<THREE.Mesh>(null);
  const signTex = useMemo(
    () =>
      getSignageTexture(
        "RESEARCH & INNOVATION",
        "PQC · eBPF · M.Tech. Exploration",
        "#a855f7"
      ),
    []
  );
  const billboardTex = useMemo(
    () =>
      getDistrictBillboardTexture(
        "Research & Innovation",
        "PQC · eBPF · Emerging Tech",
        "research",
        "#a855f7"
      ),
    []
  );

  useFrame(({ clock }, delta) => {
    if (latticeRef.current) {
      latticeRef.current.rotation.y += delta * 0.55;
      latticeRef.current.position.y =
        9.4 + Math.sin(clock.getElapsedTime() * 1.4) * 0.35;
    }
  });

  return (
    <group
      position={[32, 0.15, -104]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectStop("research-innovation");
      }}
    >
      {/* Wide Octagonal Observatory Base */}
      <mesh position={[0, 2.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[6.8, 7.2, 4.8, 8]} />
        <meshStandardMaterial color="#18233a" metalness={0.65} roughness={0.28} />
      </mesh>

      <mesh position={[0, 4.9, 0]}>
        <cylinderGeometry args={[6.9, 6.9, 0.25, 8]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#8b5cf6"
          emissiveIntensity={1.1}
        />
      </mesh>

      {/* Translucent Glass Geodesic Dome */}
      <mesh position={[0, 5.0, 0]}>
        <sphereGeometry args={[5.8, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#6366f1"
          emissiveIntensity={0.4}
          transparent
          opacity={0.44}
          roughness={0.12}
          metalness={0.8}
        />
      </mesh>

      <mesh position={[0, 5.0, 0]}>
        <icosahedronGeometry args={[5.85, 1]} />
        <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Floating Post-Quantum Lattice Sculpture */}
      <mesh ref={latticeRef} position={[0, 9.4, 0]}>
        <icosahedronGeometry args={[1.45, 0]} />
        <meshStandardMaterial
          color="#2dd4bf"
          emissive="#14b8a6"
          emissiveIntensity={1.5}
          wireframe
        />
      </mesh>

      {/* Elevated South-facing Research & Innovation Icon Billboard */}
      <group position={[0, 14.5, 4.2]}>
        <mesh position={[0, -4.5, 0]}>
          <boxGeometry args={[0.4, 9.0, 0.4]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} />
        </mesh>
        <mesh castShadow>
          <boxGeometry args={[7.4, 7.4, 0.5]} />
          <meshStandardMaterial color="#0f172a" metalness={0.72} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0, 0.28]}>
          <planeGeometry args={[6.8, 6.8]} />
          <meshBasicMaterial map={billboardTex} />
        </mesh>
      </group>

      {/* West-facing Signage & Portal */}
      <mesh position={[-6.7, 1.8, 0]}>
        <boxGeometry args={[0.2, 3.2, 3.0]} />
        <meshStandardMaterial
          color="#c4b5fd"
          emissive="#8b5cf6"
          emissiveIntensity={0.9}
        />
      </mesh>
      <mesh position={[-6.75, 4.0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[7.2, 1.8]} />
        <meshBasicMaterial map={signTex} />
      </mesh>
    </group>
  );
}
