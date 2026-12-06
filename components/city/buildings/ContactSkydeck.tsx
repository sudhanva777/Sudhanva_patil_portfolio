"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  getDistrictBillboardTexture,
  getSignageTexture,
  getWindowGridTexture,
} from "@/lib/proceduralTextures";
import type { JourneyStopId } from "@/lib/cityData";

export function ContactSkydeck({
  onSelectStop,
}: {
  onSelectStop: (stopId: JourneyStopId) => void;
}) {
  const beaconRef = useRef<THREE.Mesh>(null);
  const facadeTex = useMemo(
    () => getWindowGridTexture("#38bdf8", "curtain", 21),
    []
  );
  const signTex = useMemo(
    () =>
      getSignageTexture(
        "CONTACT SKYDECK",
        "GitHub · LinkedIn · Email · Resume",
        "#f59e0b"
      ),
    []
  );
  const centralTowerTex = useMemo(
    () =>
      getDistrictBillboardTexture(
        "Sudhanva's Portfolio",
        "Network & AI Security",
        "portfolio",
        "#38bdf8"
      ),
    []
  );

  useFrame((_, delta) => {
    if (beaconRef.current) {
      beaconRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group>
      {/* Sloped Ramp connecting Central Blvd to Skydeck */}
      <mesh
        position={[0, 1.62, -66.5]}
        rotation={[0.326, 0, 0]}
        receiveShadow
        castShadow
      >
        <boxGeometry args={[5.4, 0.35, 9.6]} />
        <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Ramp side glow rails */}
      {[-2.6, 2.6].map((rx) => (
        <mesh
          key={`rail-${rx}`}
          position={[rx, 2.05, -66.5]}
          rotation={[0.326, 0, 0]}
        >
          <boxGeometry args={[0.14, 0.45, 9.6]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={1.1}
          />
        </mesh>
      ))}

      {/* Elevated Rooftop Skydeck Overlook */}
      <group
        position={[0, 0, -78]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectStop("contact-skydeck");
        }}
      >
        {/* Structural support column pedestal */}
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[17.5, 3.0, 13.5]} />
          <meshStandardMaterial color="#131b2e" metalness={0.6} roughness={0.35} />
        </mesh>

        {/* Top Deck Surface (top at Y = 3.2) */}
        <mesh position={[0, 3.1, 0]} receiveShadow>
          <boxGeometry args={[18.6, 0.22, 14.6]} />
          <meshStandardMaterial color="#1e293b" metalness={0.4} roughness={0.5} />
        </mesh>

        {/* Golden Trim Ring on Helipad / Skydeck */}
        <mesh position={[0, 3.22, 1.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.2, 3.6, 32]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={1.2}
          />
        </mesh>

        {/* Glass perimeter railings */}
        <mesh position={[-5.8, 3.8, 7.1]}>
          <boxGeometry args={[6.4, 1.1, 0.14]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.35} />
        </mesh>
        <mesh position={[5.8, 3.8, 7.1]}>
          <boxGeometry args={[6.4, 1.1, 0.14]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.35} />
        </mesh>
        <mesh position={[0, 3.8, -7.1]}>
          <boxGeometry args={[18.2, 1.1, 0.14]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.35} />
        </mesh>
        <mesh position={[-9.1, 3.8, 0]}>
          <boxGeometry args={[0.14, 1.1, 14.2]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.35} />
        </mesh>
        <mesh position={[9.1, 3.8, 0]}>
          <boxGeometry args={[0.14, 1.1, 14.2]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.35} />
        </mesh>

        {/* 3 Glowing Interactive Link Beacons on Skydeck */}
        {[
          { x: -5.0, color: "#6366f1" },
          { x: 0, color: "#f59e0b" },
          { x: 5.0, color: "#14b8a6" },
        ].map((b, idx) => (
          <group key={`beacon-${idx}`} position={[b.x, 3.2, -3.0]}>
            <mesh position={[0, 0.7, 0]} castShadow>
              <cylinderGeometry args={[0.6, 0.75, 1.4, 8]} />
              <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.25} />
            </mesh>
            <mesh position={[0, 2.0, 0]}>
              <octahedronGeometry args={[0.55, 0]} />
              <meshStandardMaterial
                color={b.color}
                emissive={b.color}
                emissiveIntensity={1.6}
              />
            </mesh>
          </group>
        ))}

        {/* Skydeck Front Banner */}
        <mesh position={[0, 5.4, -5.2]} castShadow>
          <boxGeometry args={[9.6, 2.4, 0.35]} />
          <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.2} />
        </mesh>
        <mesh position={[0, 5.4, -4.98]}>
          <planeGeometry args={[9.0, 2.15]} />
          <meshBasicMaterial map={signTex} />
        </mesh>

        {/* Towering Stepped Central Portfolio Landmark Spire behind Skydeck */}
        <group position={[0, 0, -11]}>
          <mesh position={[0, 14, 0]} castShadow>
            <boxGeometry args={[12.5, 28, 9.5]} />
            <meshStandardMaterial
              map={facadeTex}
              color="#16213e"
              metalness={0.76}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, 32, 0]} castShadow>
            <boxGeometry args={[8.4, 10, 6.8]} />
            <meshStandardMaterial
              map={facadeTex}
              color="#1b294b"
              metalness={0.78}
              roughness={0.18}
            />
          </mesh>
          <mesh position={[0, 39.5, 0]} castShadow>
            <boxGeometry args={[4.6, 6, 4.2]} />
            <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.15} />
          </mesh>
          {/* Warm golden accent trims matching reference central spire */}
          <mesh position={[0, 28.2, 0]}>
            <boxGeometry args={[12.8, 0.35, 9.8]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={1.1}
            />
          </mesh>
          <mesh position={[0, 37.2, 0]}>
            <boxGeometry args={[8.7, 0.35, 7.1]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={1.1}
            />
          </mesh>
          {/* Central S-Emblem Portfolio Billboard visible straight down Central Blvd */}
          <mesh position={[0, 20.5, 4.86]}>
            <planeGeometry args={[9.2, 9.2]} />
            <meshBasicMaterial map={centralTowerTex} />
          </mesh>
          {/* Luminous vertical cyan sky beam */}
          <mesh position={[0, 62, 0]}>
            <cylinderGeometry args={[0.55, 1.4, 48, 12]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.24} />
          </mesh>
        </group>

        {/* Rotating Beacon Crown */}
        <mesh ref={beaconRef} position={[0, 7.8, -5.2]}>
          <torusGeometry args={[1.1, 0.08, 10, 24]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={1.6}
          />
        </mesh>
      </group>
    </group>
  );
}
