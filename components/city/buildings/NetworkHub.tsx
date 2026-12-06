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

export function NetworkHub({
  onSelectStop,
}: {
  onSelectStop: (stopId: JourneyStopId) => void;
}) {
  const packet1Ref = useRef<THREE.Mesh>(null);
  const packet2Ref = useRef<THREE.Mesh>(null);
  const dishRef = useRef<THREE.Group>(null);

  const facadeTex = useMemo(
    () => getWindowGridTexture("#38bdf8", "modular", 7),
    []
  );
  const signTex = useMemo(
    () =>
      getSignageTexture(
        "NETWORK ENGINEERING",
        "TCP/IP · Routing · Architecture",
        "#38bdf8"
      ),
    []
  );
  const billboardTex = useMemo(
    () =>
      getDistrictBillboardTexture(
        "Network Engineering",
        "Infrastructure & Protocols",
        "network",
        "#38bdf8"
      ),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (packet1Ref.current) {
      const p = ((t * 0.55) % 1) * 12 - 6;
      packet1Ref.current.position.set(p, 0.35, -3.5);
    }
    if (packet2Ref.current) {
      const p = ((t * 0.55 + 0.5) % 1) * 12 - 6;
      packet2Ref.current.position.set(p, 0.35, 3.5);
    }
    if (dishRef.current) {
      dishRef.current.rotation.y = Math.sin(t * 0.6) * 0.35;
    }
  });

  return (
    <group
      position={[-48, 0.15, -2]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectStop("network-engineering");
      }}
    >
      {/* Low-rise core network exchange building */}
      <mesh position={[0, 4.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[13.5, 8.4, 10.5]} />
        <meshStandardMaterial map={facadeTex} roughness={0.3} metalness={0.6} />
      </mesh>

      {/* Secondary infrastructure spire wing */}
      <mesh position={[-3.2, 11.2, -1.5]} castShadow>
        <boxGeometry args={[6.2, 6.2, 6.2]} />
        <meshStandardMaterial map={facadeTex} roughness={0.28} metalness={0.68} />
      </mesh>

      {/* Prominent South-facing Icon Billboard visible from Spawn Plaza */}
      <group position={[0, 12.8, 3.8]}>
        <mesh castShadow>
          <boxGeometry args={[8.4, 8.4, 0.6]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0, 0.34]}>
          <planeGeometry args={[7.8, 7.8]} />
          <meshBasicMaterial map={billboardTex} />
        </mesh>
      </group>

      {/* Twin telemetry dishes */}
      <group ref={dishRef} position={[3.6, 8.4, 1.5]}>
        <mesh position={[0, 0.6, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.25, 1.4, 8]} />
          <meshStandardMaterial color="#64748b" metalness={0.7} />
        </mesh>
        <mesh position={[0, 1.5, 0]} rotation={[0.6, 0, 0]} castShadow>
          <cylinderGeometry args={[1.2, 0.3, 0.6, 14]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={0.45}
            metalness={0.6}
          />
        </mesh>
      </group>

      {/* 4 Protocol Node Pillars along East Courtyard */}
      {[-3.5, 3.5].map((zPos, idx) => (
        <group key={`node-${idx}`} position={[8.0, 0, zPos]}>
          <mesh position={[0, 1.4, 0]} castShadow>
            <boxGeometry args={[1.1, 2.8, 1.1]} />
            <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[0, 3.0, 0]}>
            <octahedronGeometry args={[0.45, 0]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={1.4}
            />
          </mesh>
        </group>
      ))}

      {/* Glowing fiber conduits & animated packet pulses */}
      <mesh position={[2.0, 0.12, -3.5]}>
        <boxGeometry args={[12, 0.08, 0.22]} />
        <meshStandardMaterial
          color="#0284c7"
          emissive="#38bdf8"
          emissiveIntensity={0.9}
        />
      </mesh>
      <mesh position={[2.0, 0.12, 3.5]}>
        <boxGeometry args={[12, 0.08, 0.22]} />
        <meshStandardMaterial
          color="#0284c7"
          emissive="#38bdf8"
          emissiveIntensity={0.9}
        />
      </mesh>

      <mesh ref={packet1Ref}>
        <sphereGeometry args={[0.24, 10, 10]} />
        <meshStandardMaterial
          color="#e0f2fe"
          emissive="#38bdf8"
          emissiveIntensity={2.2}
        />
      </mesh>
      <mesh ref={packet2Ref}>
        <sphereGeometry args={[0.24, 10, 10]} />
        <meshStandardMaterial
          color="#e0f2fe"
          emissive="#14b8a6"
          emissiveIntensity={2.2}
        />
      </mesh>

      {/* Entrance & East Signage */}
      <mesh position={[6.82, 1.8, 0]}>
        <boxGeometry args={[0.14, 3.4, 2.8]} />
        <meshStandardMaterial
          color="#7dd3fc"
          emissive="#0284c7"
          emissiveIntensity={0.9}
        />
      </mesh>
      <mesh position={[6.84, 5.6, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[7.8, 1.95]} />
        <meshBasicMaterial map={signTex} />
      </mesh>
    </group>
  );
}
