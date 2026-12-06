"use client";

import { useMemo } from "react";
import {
  getDistrictBillboardTexture,
  getSignageTexture,
  getWindowGridTexture,
} from "@/lib/proceduralTextures";
import type { JourneyStopId } from "@/lib/cityData";

export function EducationHall({
  onSelectStop,
}: {
  onSelectStop: (stopId: JourneyStopId) => void;
}) {
  const brickTex = useMemo(() => getWindowGridTexture("#fcd34d", "brick", 2), []);
  const signTex = useMemo(
    () =>
      getSignageTexture(
        "EDUCATION QUARTER",
        "M.Tech. Network Eng · RVCE",
        "#6366f1"
      ),
    []
  );
  const iconTex = useMemo(
    () =>
      getDistrictBillboardTexture(
        "EDUCATION",
        "RVCE M.Tech · SJEC B.E.",
        "education",
        "#818cf8"
      ),
    []
  );

  return (
    <group
      position={[-24, 0.15, 29]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectStop("education");
      }}
    >
      {/* Stone plinth foundation */}
      <mesh position={[0, 0.3, 0]} receiveShadow castShadow>
        <boxGeometry args={[13.2, 0.6, 11.2]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>

      {/* Main university hall body */}
      <mesh position={[0, 4.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[11.6, 7.6, 9.6]} />
        <meshStandardMaterial map={brickTex} roughness={0.72} metalness={0.12} />
      </mesh>

      {/* Pitched slate roof */}
      <mesh position={[0, 9.1, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[8.8, 2.2, 4]} />
        <meshStandardMaterial color="#1e293b" roughness={0.55} metalness={0.35} />
      </mesh>

      {/* Clock / academic spire */}
      <mesh position={[0, 11.2, 0]} castShadow>
        <boxGeometry args={[2.6, 3.2, 2.6]} />
        <meshStandardMaterial color="#27324d" roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[0, 13.7, 0]} castShadow>
        <coneGeometry args={[2.1, 2.2, 4]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#4f46e5"
          emissiveIntensity={0.45}
          metalness={0.6}
          roughness={0.25}
        />
      </mesh>

      {/* East-facing columned portico toward Central Plaza */}
      <group position={[6.1, 0, 0]}>
        {[-3.2, -1.2, 1.2, 3.2].map((zOff, i) => (
          <mesh key={`col-${i}`} position={[0.4, 3.1, zOff]} castShadow>
            <cylinderGeometry args={[0.28, 0.32, 5.4, 12]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.45} metalness={0.2} />
          </mesh>
        ))}
        <mesh position={[0.1, 6.1, 0]} castShadow>
          <boxGeometry args={[1.6, 0.75, 7.8]} />
          <meshStandardMaterial color="#475569" roughness={0.55} />
        </mesh>
        <mesh position={[-0.28, 2.2, 0]}>
          <boxGeometry args={[0.15, 3.8, 2.8]} />
          <meshStandardMaterial
            color="#a5b4fc"
            emissive="#6366f1"
            emissiveIntensity={0.85}
          />
        </mesh>
      </group>

      {/* East-facing signage + South-facing plaza icon billboard */}
      <mesh position={[5.88, 7.3, 0]} rotation={[0, Math.PI / 2, 0]}>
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
