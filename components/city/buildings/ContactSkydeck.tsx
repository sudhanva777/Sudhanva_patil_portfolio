"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";
import {
  getDistrictBillboardTexture,
  getSignageTexture,
  getWindowGridTexture,
} from "@/lib/proceduralTextures";
import type { JourneyStopId } from "@/lib/cityData";
import { ProfilePortraitFrame } from "./ProfilePortraitFrame";

export function ContactSkydeck({
  onSelectStop,
}: {
  onSelectStop: (stopId: JourneyStopId) => void;
}) {
  const beaconRef = useRef<THREE.Mesh>(null);
  const facadeTex = useMemo(
    () => getWindowGridTexture(CITY_THEME.accents.cyan, "curtain", 21),
    []
  );
  const signTex = useMemo(
    () =>
      getSignageTexture(
        "CONTACT SKYDECK",
        "GitHub · LinkedIn · Email · Resume",
        CITY_THEME.accents.rosePink
      ),
    []
  );
  const centralTowerTex = useMemo(
    () =>
      getDistrictBillboardTexture(
        "Sudhanva's Portfolio",
        "Network & AI Security",
        "portfolio",
        CITY_THEME.accents.cyan
      ),
    []
  );

  useFrame((_, delta) => {
    if (beaconRef.current) {
      beaconRef.current.rotation.y += delta * 0.5;
    }
  });

  // Ramp spans Z: -104 (Y=0.15) to Z: -116 (Y=3.2). Center Z = -110, length = 12.4m, pitch = 0.25 rad
  return (
    <group>
      {/* Sloped Ramp connecting Central Blvd to Skydeck */}
      <mesh
        position={[0, 1.65, -110]}
        rotation={[0.25, 0, 0]}
        receiveShadow
        castShadow
      >
        <boxGeometry args={[6.4, 0.38, 12.6]} />
        <meshStandardMaterial color="#18275c" metalness={0.55} roughness={0.35} />
      </mesh>

      {/* Ramp glowing rose-pink & cyan side rails */}
      {[-3.1, 3.1].map((rx) => (
        <mesh
          key={`rail-${rx}`}
          position={[rx, 2.08, -110]}
          rotation={[0.25, 0, 0]}
        >
          <boxGeometry args={[0.16, 0.45, 12.6]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.rosePink}
            emissive={CITY_THEME.accents.rosePink}
            emissiveIntensity={1.2}
          />
        </mesh>
      ))}

      {/* Elevated Rooftop Skydeck Overlook */}
      <group
        position={[0, 0, -124]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectStop("contact-skydeck");
        }}
      >
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[20.5, 3.0, 15.5]} />
          <meshStandardMaterial color="#122152" metalness={0.6} roughness={0.35} />
        </mesh>

        <mesh position={[0, 3.1, 0]} receiveShadow>
          <boxGeometry args={[21.6, 0.22, 16.6]} />
          <meshStandardMaterial color="#1f285e" metalness={0.48} roughness={0.25} />
        </mesh>

        <mesh position={[0, 3.22, 1.8]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.5, 4.0, 32]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.rosePink}
            emissive={CITY_THEME.accents.rosePink}
            emissiveIntensity={1.35}
          />
        </mesh>

        {/* Glass perimeter railings */}
        <mesh position={[-6.8, 3.8, 8.1]}>
          <boxGeometry args={[7.4, 1.1, 0.14]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.38} />
        </mesh>
        <mesh position={[6.8, 3.8, 8.1]}>
          <boxGeometry args={[7.4, 1.1, 0.14]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.38} />
        </mesh>
        <mesh position={[0, 3.8, -8.1]}>
          <boxGeometry args={[21.2, 1.1, 0.14]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.38} />
        </mesh>
        <mesh position={[-10.6, 3.8, 0]}>
          <boxGeometry args={[0.14, 1.1, 16.2]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.38} />
        </mesh>
        <mesh position={[10.6, 3.8, 0]}>
          <boxGeometry args={[0.14, 1.1, 16.2]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.38} />
        </mesh>

        {/* 3 Glowing Interactive Link Beacons on Skydeck */}
        {[
          { x: -5.5, color: CITY_THEME.accents.cyan },
          { x: 0, color: CITY_THEME.accents.rosePink },
          { x: 5.5, color: CITY_THEME.accents.coralAmber },
        ].map((b, idx) => (
          <group key={`beacon-${idx}`} position={[b.x, 3.2, -3.5]}>
            <mesh position={[0, 0.7, 0]} castShadow>
              <cylinderGeometry args={[0.65, 0.8, 1.4, 8]} />
              <meshStandardMaterial color="#0b1436" metalness={0.7} roughness={0.25} />
            </mesh>
            <mesh position={[0, 2.05, 0]}>
              <octahedronGeometry args={[0.6, 0]} />
              <meshStandardMaterial
                color={b.color}
                emissive={b.color}
                emissiveIntensity={1.65}
              />
            </mesh>
          </group>
        ))}

        {/* Skydeck Front Banner */}
        <mesh position={[0, 5.6, -5.8]} castShadow>
          <boxGeometry args={[10.4, 2.6, 0.38]} />
          <meshStandardMaterial color="#0b1436" metalness={0.75} roughness={0.2} />
        </mesh>
        <mesh position={[0, 5.6, -5.56]}>
          <planeGeometry args={[9.8, 2.35]} />
          <meshBasicMaterial map={signTex} />
        </mesh>

        {/* Grand Illuminated Central Portfolio Archway & Stepped Spire (marrying Image 1 & 2!) */}
        <group position={[0, 0, -13]}>
          {/* Luminous Arch Frame */}
          <mesh position={[0, 11, 4.9]} rotation={[0, 0, 0]}>
            <torusGeometry args={[6.4, 0.45, 10, 28, Math.PI]} />
            <meshStandardMaterial
              color={CITY_THEME.accents.rosePink}
              emissive={CITY_THEME.accents.rosePink}
              emissiveIntensity={1.45}
            />
          </mesh>

          <mesh position={[0, 17, 0]} castShadow>
            <boxGeometry args={[15.5, 34, 11.0]} />
            <meshStandardMaterial
              map={facadeTex}
              color={CITY_THEME.architecture.towerBody}
              metalness={0.75}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, 39, 0]} castShadow>
            <boxGeometry args={[10.2, 12, 8.0]} />
            <meshStandardMaterial
              map={facadeTex}
              color="#1c3075"
              metalness={0.78}
              roughness={0.18}
            />
          </mesh>
          <mesh position={[0, 48.5, 0]} castShadow>
            <boxGeometry args={[5.4, 8, 5.0]} />
            <meshStandardMaterial color="#0d1b4a" metalness={0.85} roughness={0.15} />
          </mesh>

          {/* Crown Needle Spires */}
          {[-2.2, 0, 2.2].map((sx, idx) => (
            <mesh key={`spire-${idx}`} position={[sx, idx === 1 ? 56.5 : 54.0, 0]}>
              <cylinderGeometry args={[0.08, 0.28, idx === 1 ? 8 : 4, 8]} />
              <meshStandardMaterial
                color={idx === 1 ? CITY_THEME.accents.cyan : CITY_THEME.accents.rosePink}
                emissive={idx === 1 ? CITY_THEME.accents.cyan : CITY_THEME.accents.rosePink}
                emissiveIntensity={1.6}
              />
            </mesh>
          ))}

          {/* Accent Setback Glow Trims */}
          <mesh position={[0, 34.2, 0]}>
            <boxGeometry args={[15.8, 0.4, 11.3]} />
            <meshStandardMaterial
              color={CITY_THEME.accents.coralAmber}
              emissive={CITY_THEME.accents.coralAmber}
              emissiveIntensity={1.15}
            />
          </mesh>
          <mesh position={[0, 45.2, 0]}>
            <boxGeometry args={[10.5, 0.4, 8.3]} />
            <meshStandardMaterial
              color={CITY_THEME.accents.cyan}
              emissive={CITY_THEME.accents.cyan}
              emissiveIntensity={1.2}
            />
          </mesh>

          {/* Central S-Emblem Portfolio Billboard visible straight from Spawn Plaza */}
          <mesh position={[0, 24.5, 5.64]}>
            <planeGeometry args={[11.2, 11.2]} />
            <meshBasicMaterial map={centralTowerTex} />
          </mesh>

          {/* Sudhanva's Actual Profile Portrait prominently displayed on the Portfolio Spire */}
          <ProfilePortraitFrame
            position={[0, 39.2, 4.18]}
            width={6.8}
            height={6.8}
            accentColor={CITY_THEME.accents.cyan}
          />

          {/* Subtle Vertical Azure Sky Beam */}
          <mesh position={[0, 74, 0]}>
            <cylinderGeometry args={[0.65, 1.75, 56, 12]} />
            <meshBasicMaterial color={CITY_THEME.accents.cyan} transparent opacity={0.22} />
          </mesh>
        </group>

        {/* Rotating Beacon Crown */}
        <mesh ref={beaconRef} position={[0, 8.2, -5.8]}>
          <torusGeometry args={[1.2, 0.08, 10, 24]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.coralAmber}
            emissive={CITY_THEME.accents.coralAmber}
            emissiveIntensity={1.6}
          />
        </mesh>
      </group>
    </group>
  );
}
