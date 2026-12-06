"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getSignageTexture } from "@/lib/proceduralTextures";
import type { JourneyStopId } from "@/lib/cityData";

interface DistrictClickProps {
  onSelectStop: (stopId: JourneyStopId) => void;
}

export function SpawnPlaza({ onSelectStop }: DistrictClickProps) {
  const ringRef = useRef<THREE.Mesh>(null);
  const jetRef = useRef<THREE.Mesh>(null);
  const signTex = useMemo(
    () =>
      getSignageTexture(
        "SPAWN PLAZA",
        "Click Start Journey or Any District",
        "#38bdf8"
      ),
    []
  );

  useFrame(({ clock }, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.y += delta * 0.55;
    }
    if (jetRef.current) {
      const s = 1 + Math.sin(clock.getElapsedTime() * 3.5) * 0.08;
      jetRef.current.scale.set(1, s, 1);
    }
  });

  return (
    <group>
      {/* Ceremonial Stepped Fountain Terrace at Z = 24.5 */}
      <group
        position={[0, 0.15, 24.5]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectStop("spawn-plaza");
        }}
      >
        {/* Step 1, 2, 3 wide stone stairs facing Sudhanva (+Z) & North (-Z) */}
        <mesh position={[0, 0.1, 0]} receiveShadow>
          <boxGeometry args={[12.8, 0.2, 10.6]} />
          <meshStandardMaterial color="#273554" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.26, 0]} receiveShadow>
          <boxGeometry args={[10.8, 0.2, 8.8]} />
          <meshStandardMaterial color="#314166" roughness={0.6} />
        </mesh>
        {/* Subtle glowing step edge trim */}
        <mesh position={[0, 0.18, 4.42]}>
          <boxGeometry args={[10.8, 0.04, 0.08]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={0.85}
          />
        </mesh>

        {/* Tiered Glowing Cyan Fountain */}
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[3.1, 3.4, 0.55, 8]} />
          <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.45} />
        </mesh>
        <mesh position={[0, 0.85, 0]}>
          <cylinderGeometry args={[2.75, 2.75, 0.08, 24]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0ea5e9"
            emissiveIntensity={1.1}
            roughness={0.12}
            metalness={0.5}
          />
        </mesh>

        {/* Second Tier Basin */}
        <mesh position={[0, 1.35, 0]} castShadow>
          <cylinderGeometry args={[1.35, 1.55, 0.9, 8]} />
          <meshStandardMaterial color="#1e293b" metalness={0.55} roughness={0.35} />
        </mesh>
        <mesh position={[0, 1.84, 0]}>
          <cylinderGeometry args={[1.15, 1.15, 0.08, 16]} />
          <meshStandardMaterial
            color="#7dd3fc"
            emissive="#38bdf8"
            emissiveIntensity={1.25}
          />
        </mesh>

        {/* Central Water Jet Spire */}
        <mesh ref={jetRef} position={[0, 2.55, 0]}>
          <cylinderGeometry args={[0.18, 0.36, 1.5, 12]} />
          <meshStandardMaterial
            color="#bae6fd"
            emissive="#38bdf8"
            emissiveIntensity={1.6}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Rotating Halo Ring */}
        <mesh ref={ringRef} position={[0, 3.6, 0]} rotation={[0.3, 0, 0.15]}>
          <torusGeometry args={[1.45, 0.07, 10, 32]} />
          <meshStandardMaterial
            color="#818cf8"
            emissive="#6366f1"
            emissiveIntensity={1.5}
          />
        </mesh>
      </group>

      {/* Low Plaza Welcome Placard beside Sudhanva (doesn't obstruct skyline) */}
      <group position={[-5.2, 0.15, 34.5]} rotation={[0, 0.45, 0]}>
        <mesh position={[0, 1.0, 0]} castShadow>
          <boxGeometry args={[0.25, 2.0, 0.25]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} />
        </mesh>
        <mesh position={[0, 2.15, 0]} castShadow>
          <boxGeometry args={[3.4, 0.9, 0.16]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} />
        </mesh>
        <mesh position={[0, 2.15, 0.09]}>
          <planeGeometry args={[3.2, 0.8]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      </group>
    </group>
  );
}
