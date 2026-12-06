"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";
import { getWindowGridTexture } from "@/lib/proceduralTextures";

interface DowntownTowerSpec {
  id: string;
  pos: [number, number, number];
  w: number;
  d: number;
  h: number;
  variant: "curtain" | "banded" | "modular" | "brick";
  accent: string;
  style: "tapered" | "cylindrical" | "stepped" | "commercial";
}

const DOWNTOWN_STRUCTURES: DowntownTowerSpec[] = [
  // North Downtown Mega-Towers framing Central Portfolio Spire
  { id: "dt-mega-1", pos: [-48, 0, -104], w: 12, d: 12, h: 52, variant: "curtain", accent: CITY_THEME.accents.cyan, style: "tapered" },
  { id: "dt-mega-2", pos: [50, 0, -104], w: 13, d: 13, h: 58, variant: "banded", accent: CITY_THEME.accents.violet, style: "cylindrical" },
  { id: "dt-mega-3", pos: [-68, 0, -126], w: 13, d: 12, h: 46, variant: "modular", accent: CITY_THEME.accents.rosePink, style: "stepped" },
  { id: "dt-mega-4", pos: [68, 0, -126], w: 13, d: 12, h: 50, variant: "curtain", accent: CITY_THEME.accents.coralAmber, style: "tapered" },
  { id: "dt-mega-5", pos: [-38, 0, -128], w: 11, d: 11, h: 42, variant: "curtain", accent: CITY_THEME.accents.cyan, style: "stepped" },
  { id: "dt-mega-6", pos: [38, 0, -128], w: 11, d: 11, h: 44, variant: "banded", accent: CITY_THEME.accents.teal, style: "cylindrical" },

  // Midtown Brick & Glass Commercial Row Buildings (low/mid-rise architectural variety)
  { id: "dt-mid-1", pos: [-70, 0, -14], w: 11, d: 9, h: 14, variant: "brick", accent: CITY_THEME.accents.coralAmber, style: "commercial" },
  { id: "dt-mid-2", pos: [-104, 0, -14], w: 10, d: 9, h: 12, variant: "modular", accent: CITY_THEME.accents.cyan, style: "commercial" },
  { id: "dt-mid-3", pos: [70, 0, -14], w: 11, d: 9, h: 15, variant: "brick", accent: CITY_THEME.accents.warmGold, style: "commercial" },
  { id: "dt-mid-4", pos: [104, 0, -15], w: 10, d: 9, h: 13, variant: "banded", accent: CITY_THEME.accents.rosePink, style: "commercial" },
  { id: "dt-mid-5", pos: [-72, 0, 56], w: 12, d: 10, h: 14, variant: "brick", accent: CITY_THEME.accents.warmGold, style: "commercial" },
  { id: "dt-mid-6", pos: [72, 0, 56], w: 12, d: 10, h: 16, variant: "banded", accent: CITY_THEME.accents.cyan, style: "commercial" },
];

export function DowntownSkyline() {
  const crane1Ref = useRef<THREE.Group>(null);
  const crane2Ref = useRef<THREE.Group>(null);

  const texMap = useMemo(() => {
    const map = new Map<string, THREE.CanvasTexture>();
    DOWNTOWN_STRUCTURES.forEach((s, i) => {
      map.set(s.id, getWindowGridTexture(s.accent, s.variant, 30 + i));
    });
    return map;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (crane1Ref.current) {
      crane1Ref.current.rotation.y = Math.sin(t * 0.25) * 0.55;
    }
    if (crane2Ref.current) {
      crane2Ref.current.rotation.y = Math.cos(t * 0.22) * 0.55 + 1.2;
    }
  });

  useEffect(() => {
    return () => {
      // Cached textures are disposed centrally in CityCanvas
    };
  }, []);

  return (
    <group>
      {/* Downtown Skyscrapers, Coruscant Mega-Towers & Mid-Rise Commercial Blocks */}
      {DOWNTOWN_STRUCTURES.map((b) => {
        const tex = texMap.get(b.id);
        const isCyl = b.style === "cylindrical";
        return (
          <group key={b.id} position={[b.pos[0], 0.15, b.pos[2]]}>
            {/* Podium */}
            <mesh position={[0, 0.3, 0]} receiveShadow>
              <boxGeometry args={[b.w + 1.5, 0.6, b.d + 1.5]} />
              <meshStandardMaterial color="#162354" roughness={0.55} />
            </mesh>

            {isCyl ? (
              <>
                <mesh position={[0, b.h * 0.35, 0]} castShadow receiveShadow>
                  <cylinderGeometry args={[b.w * 0.45, b.w * 0.52, b.h * 0.7, 12]} />
                  <meshStandardMaterial
                    map={tex}
                    color={CITY_THEME.architecture.towerBody}
                    metalness={0.72}
                    roughness={0.22}
                  />
                </mesh>
                <mesh position={[0, b.h * 0.82, 0]} castShadow>
                  <cylinderGeometry args={[b.w * 0.32, b.w * 0.42, b.h * 0.3, 12]} />
                  <meshStandardMaterial
                    map={tex}
                    color="#1c3075"
                    metalness={0.78}
                    roughness={0.18}
                  />
                </mesh>
                <mesh position={[0, b.h + 3, 0]}>
                  <cylinderGeometry args={[0.1, 0.35, 7, 8]} />
                  <meshStandardMaterial
                    color={b.accent}
                    emissive={b.accent}
                    emissiveIntensity={1.4}
                  />
                </mesh>
              </>
            ) : (
              <>
                <mesh position={[0, b.h * 0.38, 0]} castShadow receiveShadow>
                  <boxGeometry args={[b.w, b.h * 0.76, b.d]} />
                  <meshStandardMaterial
                    map={tex}
                    color={b.variant === "brick" ? "#2e355c" : CITY_THEME.architecture.towerBody}
                    metalness={b.variant === "brick" ? 0.15 : 0.7}
                    roughness={b.variant === "brick" ? 0.72 : 0.24}
                  />
                </mesh>
                {b.style !== "commercial" && (
                  <>
                    <mesh position={[0, b.h * 0.88, 0]} castShadow>
                      <boxGeometry
                        args={[
                          b.style === "tapered" ? b.w * 0.68 : b.w * 0.78,
                          b.h * 0.24,
                          b.style === "tapered" ? b.d * 0.68 : b.d * 0.78,
                        ]}
                      />
                      <meshStandardMaterial
                        map={tex}
                        color="#1c3075"
                        metalness={0.76}
                        roughness={0.2}
                      />
                    </mesh>
                    <mesh position={[0, b.h + 0.2, 0]}>
                      <boxGeometry args={[b.w * 0.7, 0.35, b.d * 0.7]} />
                      <meshStandardMaterial
                        color={b.accent}
                        emissive={b.accent}
                        emissiveIntensity={1.1}
                      />
                    </mesh>
                  </>
                )}
              </>
            )}
          </group>
        );
      })}

      {/* Elevated Multi-Level Skybridges & Suspended Walkways connecting Downtown Towers */}
      {[
        { pos: [0, 22, -61] as [number, number, number], size: [54, 1.8, 3.6] as [number, number, number], glow: CITY_THEME.accents.cyan },
        { pos: [-59, 28, -61] as [number, number, number], size: [42, 1.8, 3.4] as [number, number, number], glow: CITY_THEME.accents.rosePink },
        { pos: [59, 26, -61] as [number, number, number], size: [42, 1.8, 3.4] as [number, number, number], glow: CITY_THEME.accents.violet },
        { pos: [0, 19, -104] as [number, number, number], size: [54, 1.8, 3.4] as [number, number, number], glow: CITY_THEME.accents.cyan },
      ].map((sb, i) => (
        <group key={`skybridge-${i}`} position={sb.pos}>
          <mesh castShadow>
            <boxGeometry args={sb.size} />
            <meshStandardMaterial color="#142357" metalness={0.68} roughness={0.25} />
          </mesh>
          <mesh position={[0, 1.2, 0]}>
            <boxGeometry args={[sb.size[0], 1.4, sb.size[2] * 0.85]} />
            <meshStandardMaterial
              color="#7dd3fc"
              transparent
              opacity={0.35}
              metalness={0.75}
            />
          </mesh>
          <mesh position={[0, -0.95, 0]}>
            <boxGeometry args={[sb.size[0], 0.14, sb.size[2] + 0.1]} />
            <meshStandardMaterial
              color={sb.glow}
              emissive={sb.glow}
              emissiveIntensity={1.25}
            />
          </mesh>
        </group>
      ))}

      {/* Stylized Animated Roblox Construction Tower Cranes (inspired by Images 1 & 2) */}
      {[
        { pos: [-68, 46.5, -126] as [number, number, number], ref: crane1Ref },
        { pos: [68, 50.5, -126] as [number, number, number], ref: crane2Ref },
      ].map((cr, idx) => (
        <group key={`crane-${idx}`} position={cr.pos}>
          {/* Mast */}
          <mesh position={[0, 6, 0]} castShadow>
            <boxGeometry args={[1.4, 12, 1.4]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.45} metalness={0.35} />
          </mesh>
          {/* Rotating Jib Assembly */}
          <group ref={cr.ref} position={[0, 11.5, 0]}>
            <mesh position={[6, 0, 0]} castShadow>
              <boxGeometry args={[20, 1.1, 1.1]} />
              <meshStandardMaterial color="#fbbf24" roughness={0.4} />
            </mesh>
            {/* Counterweight */}
            <mesh position={[-3.5, -0.3, 0]}>
              <boxGeometry args={[3.2, 1.8, 1.8]} />
              <meshStandardMaterial color="#1e293b" />
            </mesh>
            {/* Warning Beacon */}
            <mesh position={[15.5, 0.9, 0]}>
              <sphereGeometry args={[0.42, 10, 10]} />
              <meshStandardMaterial
                color="#f43f5e"
                emissive="#f43f5e"
                emissiveIntensity={2.2}
              />
            </mesh>
            {/* Hanging Cable */}
            <mesh position={[12, -3.5, 0]}>
              <cylinderGeometry args={[0.06, 0.06, 6.5, 6]} />
              <meshStandardMaterial color="#cbd5e1" />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
