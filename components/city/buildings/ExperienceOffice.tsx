"use client";

import { useMemo } from "react";
import {
  getDistrictBillboardTexture,
  getSignageTexture,
  getWindowGridTexture,
} from "@/lib/proceduralTextures";
import type { JourneyStopId } from "@/lib/cityData";

export function ExperienceOffice({
  onSelectStop,
}: {
  onSelectStop: (stopId: JourneyStopId) => void;
}) {
  const facadeTex = useMemo(
    () => getWindowGridTexture("#10b981", "banded", 5),
    []
  );
  const signTex = useMemo(
    () =>
      getSignageTexture(
        "EXPERIENCE TOWER",
        "Inventeron · AI Intern",
        "#10b981"
      ),
    []
  );
  const iconTex = useMemo(
    () =>
      getDistrictBillboardTexture(
        "EXPERIENCE",
        "Inventeron AI Intern",
        "experience",
        "#10b981"
      ),
    []
  );

  return (
    <group
      position={[24, 0.15, 29]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectStop("experience");
      }}
    >
      {/* Foundation base */}
      <mesh position={[0, 0.25, 0]} receiveShadow>
        <boxGeometry args={[13.2, 0.5, 11.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.6} />
      </mesh>

      {/* Lower 3-story wide block */}
      <mesh position={[0, 4.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[11.4, 8.2, 9.6]} />
        <meshStandardMaterial map={facadeTex} roughness={0.25} metalness={0.65} />
      </mesh>

      {/* 4th-floor stepped executive terrace */}
      <mesh position={[0.6, 10.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[9.0, 3.4, 8.0]} />
        <meshStandardMaterial map={facadeTex} roughness={0.25} metalness={0.65} />
      </mesh>

      {/* Emerald roof edge trim */}
      <mesh position={[0.6, 12.0, 0]}>
        <boxGeometry args={[9.2, 0.25, 8.2]} />
        <meshStandardMaterial
          color="#10b981"
          emissive="#10b981"
          emissiveIntensity={1.1}
        />
      </mesh>

      {/* West-facing modern canopy & glass lobby */}
      <mesh position={[-6.0, 3.6, 0]} castShadow>
        <boxGeometry args={[1.6, 0.28, 5.2]} />
        <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.2} />
      </mesh>
      <mesh position={[-5.75, 1.8, 0]}>
        <boxGeometry args={[0.14, 3.4, 3.2]} />
        <meshStandardMaterial
          color="#6ee7b7"
          emissive="#10b981"
          emissiveIntensity={0.85}
        />
      </mesh>

      {/* West signage + South icon billboard */}
      <mesh position={[-5.78, 7.0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[7.4, 1.85]} />
        <meshBasicMaterial map={signTex} />
      </mesh>
      <mesh position={[0, 5.2, 4.88]}>
        <planeGeometry args={[5.2, 5.2]} />
        <meshBasicMaterial map={iconTex} />
      </mesh>
    </group>
  );
}
