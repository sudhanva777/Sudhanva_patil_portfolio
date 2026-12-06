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

export function SecurityGateway({
  onSelectStop,
}: {
  onSelectStop: (stopId: JourneyStopId) => void;
}) {
  const shieldRef = useRef<THREE.Mesh>(null);
  const facadeTex = useMemo(
    () => getWindowGridTexture("#f59e0b", "banded", 11),
    []
  );
  const signTex = useMemo(
    () =>
      getSignageTexture(
        "NETWORK SECURITY",
        "IDS · DDoS · eBPF · Crypto",
        "#f59e0b"
      ),
    []
  );
  const billboardTex = useMemo(
    () =>
      getDistrictBillboardTexture(
        "Cybersecurity",
        "Network & AI Security",
        "security",
        "#f59e0b"
      ),
    []
  );

  useFrame((_, delta) => {
    if (shieldRef.current) {
      shieldRef.current.rotation.y += delta * 0.75;
    }
  });

  return (
    <group
      position={[-32, 0.15, -2]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectStop("network-security");
      }}
    >
      {/* Fortified SOC Bunker */}
      <mesh position={[0, 4.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[11.2, 9.2, 9.2]} />
        <meshStandardMaterial map={facadeTex} roughness={0.28} metalness={0.7} />
      </mesh>

      {/* Armor chamfered corner ribs */}
      {[
        [-5.7, -4.7],
        [5.7, -4.7],
        [-5.7, 4.7],
        [5.7, 4.7],
      ].map(([cx, cz], i) => (
        <mesh key={`rib-${i}`} position={[cx, 4.8, cz]} castShadow>
          <boxGeometry args={[0.6, 9.6, 0.6]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}

      {/* Prominent South-facing Cybersecurity Shield Billboard */}
      <group position={[0, 12.8, 3.2]}>
        <mesh castShadow>
          <boxGeometry args={[7.8, 7.8, 0.6]} />
          <meshStandardMaterial color="#0f172a" metalness={0.72} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0, 0.34]}>
          <planeGeometry args={[7.2, 7.2]} />
          <meshBasicMaterial map={billboardTex} />
        </mesh>
      </group>

      {/* Rotating Hex Firewall Shield Beacon */}
      <mesh ref={shieldRef} position={[0, 18.2, 0]}>
        <torusGeometry args={[2.1, 0.12, 6, 6]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={1.6}
        />
      </mesh>

      {/* East-facing glowing inspection portal */}
      <mesh position={[5.68, 1.9, 0]}>
        <boxGeometry args={[0.15, 3.6, 3.0]} />
        <meshStandardMaterial
          color="#fcd34d"
          emissive="#f59e0b"
          emissiveIntensity={0.85}
        />
      </mesh>

      <mesh position={[5.72, 6.2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[7.4, 1.85]} />
        <meshBasicMaterial map={signTex} />
      </mesh>
    </group>
  );
}
