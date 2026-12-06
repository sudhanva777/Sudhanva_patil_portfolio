"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";
import { getSignageTexture } from "@/lib/proceduralTextures";

interface AerialCraftSpec {
  id: string;
  kind: "spacecraft" | "airtaxi" | "cargo" | "drone" | "distant";
  rx: number;
  rz: number;
  cx: number;
  cz: number;
  altitude: number;
  speed: number;
  phase: number;
  accent: string;
  droneText?: [string, string];
}

const AERIAL_FLEET: AerialCraftSpec[] = [
  // Sleek Spacecraft Cruisers across varied skyline paths
  { id: "craft-1", kind: "spacecraft", rx: 85, rz: 62, cx: 0, cz: -35, altitude: 38, speed: 0.16, phase: 0.2, accent: CITY_THEME.accents.cyan },
  { id: "craft-2", kind: "spacecraft", rx: 102, rz: 74, cx: -10, cz: -45, altitude: 48, speed: -0.13, phase: 1.9, accent: CITY_THEME.accents.rosePink },
  { id: "craft-3", kind: "spacecraft", rx: 68, rz: 90, cx: 12, cz: -30, altitude: 43, speed: 0.14, phase: 3.7, accent: CITY_THEME.accents.coralAmber },
  { id: "craft-4", kind: "spacecraft", rx: 112, rz: 58, cx: 0, cz: -55, altitude: 54, speed: -0.11, phase: 5.1, accent: CITY_THEME.accents.violet },

  // Mid-altitude Air Taxis gliding between district towers
  { id: "airtaxi-1", kind: "airtaxi", rx: 52, rz: 44, cx: 0, cz: -25, altitude: 24, speed: 0.22, phase: 0.8, accent: CITY_THEME.accents.cyan },
  { id: "airtaxi-2", kind: "airtaxi", rx: 46, rz: 52, cx: 18, cz: -40, altitude: 28, speed: -0.2, phase: 2.5, accent: CITY_THEME.accents.warmGold },
  { id: "airtaxi-3", kind: "airtaxi", rx: 58, rz: 40, cx: -18, cz: -32, altitude: 26, speed: 0.19, phase: 4.3, accent: CITY_THEME.accents.rosePink },
  { id: "airtaxi-4", kind: "airtaxi", rx: 64, rz: 48, cx: 0, cz: 0, altitude: 31, speed: -0.17, phase: 1.4, accent: CITY_THEME.accents.teal },

  // Cargo Spacecraft along outer avenues
  { id: "cargo-1", kind: "cargo", rx: 95, rz: 82, cx: -10, cz: -40, altitude: 35, speed: 0.1, phase: 0.4, accent: CITY_THEME.accents.coralAmber },
  { id: "cargo-2", kind: "cargo", rx: 98, rz: 76, cx: 10, cz: -45, altitude: 41, speed: -0.09, phase: 3.1, accent: CITY_THEME.accents.cyan },
  { id: "cargo-3", kind: "cargo", rx: 88, rz: 86, cx: 0, cz: -30, altitude: 46, speed: 0.11, phase: 5.0, accent: CITY_THEME.accents.violet },

  // Animated Holographic Advertising Drones
  {
    id: "drone-1",
    kind: "drone",
    rx: 22,
    rz: 16,
    cx: 0,
    cz: 38,
    altitude: 16,
    speed: 0.28,
    phase: 0.5,
    accent: CITY_THEME.accents.rosePink,
    droneText: ["M.TECH RVCE", "Network Engineering"],
  },
  {
    id: "drone-2",
    kind: "drone",
    rx: 26,
    rz: 22,
    cx: -32,
    cz: -14,
    altitude: 22,
    speed: -0.25,
    phase: 2.4,
    accent: CITY_THEME.accents.cyan,
    droneText: ["AI SECURITY", "YOLOv8 & eBPF Focus"],
  },
  {
    id: "drone-3",
    kind: "drone",
    rx: 26,
    rz: 22,
    cx: 32,
    cz: -14,
    altitude: 24,
    speed: 0.24,
    phase: 4.2,
    accent: CITY_THEME.accents.violet,
    droneText: ["INSIGHTFLOW", "FastAPI · Agents · RAG"],
  },

  // Distant High-Altitude Traffic for Depth
  { id: "dist-1", kind: "distant", rx: 145, rz: 120, cx: 0, cz: -55, altitude: 72, speed: 0.14, phase: 1.1, accent: CITY_THEME.accents.cyan },
  { id: "dist-2", kind: "distant", rx: 152, rz: 115, cx: 0, cz: -55, altitude: 68, speed: -0.15, phase: 4.4, accent: CITY_THEME.accents.rosePink },
];

export function AerialTraffic() {
  const craftRefs = useRef<(THREE.Group | null)[]>([]);

  const droneTextures = useMemo(() => {
    const map = new Map<string, THREE.CanvasTexture>();
    AERIAL_FLEET.forEach((c) => {
      if (c.droneText) {
        map.set(c.id, getSignageTexture(c.droneText[0], c.droneText[1], c.accent));
      }
    });
    return map;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    AERIAL_FLEET.forEach((c, idx) => {
      const grp = craftRefs.current[idx];
      if (!grp) return;

      const angle = t * c.speed + c.phase;
      const x = c.cx + Math.cos(angle) * c.rx;
      const z = c.cz + Math.sin(angle) * c.rz;
      const y = c.altitude + Math.sin(t * 1.4 + c.phase) * 1.1;

      const dx = -Math.sin(angle) * c.rx * c.speed;
      const dz = Math.cos(angle) * c.rz * c.speed;

      grp.position.set(x, y, z);
      if (c.kind === "drone") {
        // Drones face toward Central Plaza / Blvd cleanly
        grp.rotation.y = Math.atan2(-x, 35 - z);
      } else {
        grp.rotation.y = Math.atan2(dx, dz);
        grp.rotation.z = c.speed > 0 ? -0.12 : 0.12;
      }
    });
  });

  return (
    <group>
      {AERIAL_FLEET.map((c, idx) => {
        const bannerTex = droneTextures.get(c.id);
        return (
          <group
            key={c.id}
            ref={(el) => {
              craftRefs.current[idx] = el;
            }}
          >
            {c.kind === "drone" && (
              <>
                <mesh>
                  <boxGeometry args={[1.4, 0.45, 1.4]} />
                  <meshStandardMaterial color="#122152" metalness={0.7} />
                </mesh>
                {[-0.9, 0.9].map((rx) =>
                  [-0.9, 0.9].map((rz) => (
                    <mesh key={`rot-${rx}-${rz}`} position={[rx, 0.28, rz]}>
                      <cylinderGeometry args={[0.42, 0.42, 0.06, 8]} />
                      <meshStandardMaterial
                        color={c.accent}
                        emissive={c.accent}
                        emissiveIntensity={1.6}
                      />
                    </mesh>
                  ))
                )}
                {bannerTex && (
                  <mesh position={[0, -1.5, 0]}>
                    <planeGeometry args={[5.4, 1.4]} />
                    <meshBasicMaterial map={bannerTex} side={THREE.DoubleSide} />
                  </mesh>
                )}
              </>
            )}

            {c.kind === "spacecraft" && (
              <>
                <mesh>
                  <boxGeometry args={[1.6, 0.65, 5.2]} />
                  <meshStandardMaterial color="#162861" metalness={0.7} roughness={0.25} />
                </mesh>
                <mesh position={[0, 0.25, 0.8]}>
                  <boxGeometry args={[1.1, 0.45, 1.8]} />
                  <meshStandardMaterial
                    color={c.accent}
                    emissive={c.accent}
                    emissiveIntensity={0.85}
                  />
                </mesh>
                {/* Swept wings */}
                <mesh position={[0, -0.05, -0.6]}>
                  <boxGeometry args={[5.2, 0.18, 1.6]} />
                  <meshStandardMaterial color="#1f357a" metalness={0.65} />
                </mesh>
                {/* Glowing Twin Engine Thrusters */}
                {[-0.5, 0.5].map((tx) => (
                  <mesh key={`thr-${tx}`} position={[tx, 0, -2.75]}>
                    <boxGeometry args={[0.35, 0.35, 0.45]} />
                    <meshStandardMaterial
                      color={c.accent}
                      emissive={c.accent}
                      emissiveIntensity={2.2}
                    />
                  </mesh>
                ))}
              </>
            )}

            {c.kind === "airtaxi" && (
              <>
                <mesh>
                  <boxGeometry args={[1.6, 0.72, 3.2]} />
                  <meshStandardMaterial color="#23377a" metalness={0.6} roughness={0.3} />
                </mesh>
                <mesh position={[0, 0.48, 0]}>
                  <boxGeometry args={[1.2, 0.38, 1.6]} />
                  <meshStandardMaterial
                    color={c.accent}
                    emissive={c.accent}
                    emissiveIntensity={0.9}
                  />
                </mesh>
                <mesh position={[0, -0.2, 0]}>
                  <boxGeometry args={[2.3, 0.14, 2.0]} />
                  <meshStandardMaterial
                    color={CITY_THEME.accents.cyan}
                    emissive={CITY_THEME.accents.cyan}
                    emissiveIntensity={1.6}
                  />
                </mesh>
              </>
            )}

            {c.kind === "cargo" && (
              <>
                <mesh>
                  <boxGeometry args={[2.4, 1.3, 6.2]} />
                  <meshStandardMaterial color="#18275c" metalness={0.55} roughness={0.35} />
                </mesh>
                <mesh position={[0, 0, -3.25]}>
                  <boxGeometry args={[1.6, 0.65, 0.4]} />
                  <meshStandardMaterial
                    color={c.accent}
                    emissive={c.accent}
                    emissiveIntensity={1.9}
                  />
                </mesh>
              </>
            )}

            {c.kind === "distant" && (
              <mesh>
                <boxGeometry args={[1.4, 0.5, 4.2]} />
                <meshStandardMaterial
                  color={c.accent}
                  emissive={c.accent}
                  emissiveIntensity={1.8}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}
