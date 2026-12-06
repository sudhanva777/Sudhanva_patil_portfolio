"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";
import { getSignageTexture } from "@/lib/proceduralTextures";
import {
  SPACEPORT_EAST_PAD,
  SPACEPORT_WEST_PAD,
} from "../buildings/WaterfrontAndSpaceports";

type CraftKind =
  | "speeder"
  | "airtaxi"
  | "shuttle"
  | "airbus"
  | "cargo"
  | "patrol"
  | "delivery"
  | "drone"
  | "capital";

interface AerialCraftSpec {
  id: string;
  kind: CraftKind;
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
  // 1. Sleek Coruscant Personal Speeders (fast low/mid lanes)
  { id: "spd-1", kind: "speeder", rx: 72, rz: 48, cx: 0, cz: -18, altitude: 18, speed: 0.31, phase: 0.2, accent: CITY_THEME.accents.cyan },
  { id: "spd-2", kind: "speeder", rx: 84, rz: 56, cx: -6, cz: -32, altitude: 21, speed: -0.29, phase: 1.8, accent: CITY_THEME.accents.rosePink },
  { id: "spd-3", kind: "speeder", rx: 62, rz: 74, cx: 8, cz: -28, altitude: 19, speed: 0.34, phase: 3.4, accent: CITY_THEME.accents.coralAmber },
  { id: "spd-4", kind: "speeder", rx: 94, rz: 46, cx: 0, cz: -52, altitude: 23, speed: -0.27, phase: 5.1, accent: CITY_THEME.accents.violet },

  // 2. Galactic Checkered Air Taxis
  { id: "taxi-1", kind: "airtaxi", rx: 52, rz: 44, cx: 0, cz: -24, altitude: 25, speed: 0.22, phase: 0.7, accent: CITY_THEME.accents.warmGold },
  { id: "taxi-2", kind: "airtaxi", rx: 46, rz: 52, cx: 18, cz: -40, altitude: 29, speed: -0.2, phase: 2.5, accent: CITY_THEME.accents.cyan },
  { id: "taxi-3", kind: "airtaxi", rx: 58, rz: 40, cx: -18, cz: -32, altitude: 27, speed: 0.21, phase: 4.3, accent: CITY_THEME.accents.warmGold },
  { id: "taxi-4", kind: "airtaxi", rx: 64, rz: 48, cx: 0, cz: 0, altitude: 32, speed: -0.18, phase: 1.4, accent: CITY_THEME.accents.rosePink },

  // 3. Star Wars Tri-Fin Passenger Shuttles
  { id: "sht-1", kind: "shuttle", rx: 92, rz: 66, cx: 0, cz: -38, altitude: 37, speed: 0.16, phase: 0.4, accent: CITY_THEME.accents.cyan },
  { id: "sht-2", kind: "shuttle", rx: 106, rz: 72, cx: -12, cz: -46, altitude: 44, speed: -0.14, phase: 2.2, accent: CITY_THEME.accents.rosePink },
  { id: "sht-3", kind: "shuttle", rx: 86, rz: 84, cx: 10, cz: -42, altitude: 49, speed: 0.15, phase: 4.8, accent: CITY_THEME.accents.violet },

  // 4. Double-Deck Public Air Buses
  { id: "bus-1", kind: "airbus", rx: 78, rz: 62, cx: 0, cz: -24, altitude: 28, speed: 0.13, phase: 1.1, accent: CITY_THEME.accents.teal },
  { id: "bus-2", kind: "airbus", rx: 82, rz: 68, cx: 0, cz: -48, altitude: 33, speed: -0.12, phase: 3.9, accent: CITY_THEME.accents.cyan },

  // 5. Heavy Quad-Pod Cargo Freighters
  { id: "crg-1", kind: "cargo", rx: 98, rz: 84, cx: -8, cz: -38, altitude: 39, speed: 0.1, phase: 0.3, accent: CITY_THEME.accents.coralAmber },
  { id: "crg-2", kind: "cargo", rx: 104, rz: 78, cx: 12, cz: -42, altitude: 45, speed: -0.09, phase: 2.9, accent: CITY_THEME.accents.cyan },
  { id: "crg-3", kind: "cargo", rx: 92, rz: 88, cx: 0, cz: -30, altitude: 51, speed: 0.11, phase: 5.2, accent: CITY_THEME.accents.warmGold },

  // 6. Delta-Wing Security Patrol Interceptors
  { id: "pat-1", kind: "patrol", rx: 68, rz: 58, cx: -15, cz: -35, altitude: 35, speed: -0.33, phase: 0.9, accent: "#ef4444" },
  { id: "pat-2", kind: "patrol", rx: 74, rz: 62, cx: 15, cz: -35, altitude: 41, speed: 0.32, phase: 2.7, accent: CITY_THEME.accents.cyan },
  { id: "pat-3", kind: "patrol", rx: 96, rz: 80, cx: 0, cz: -50, altitude: 46, speed: -0.3, phase: 4.5, accent: CITY_THEME.accents.rosePink },

  // 7. Courier & Delivery Hover Pods
  { id: "del-1", kind: "delivery", rx: 44, rz: 36, cx: -24, cz: 10, altitude: 17, speed: 0.25, phase: 0.6, accent: CITY_THEME.accents.coralAmber },
  { id: "del-2", kind: "delivery", rx: 48, rz: 40, cx: 24, cz: -10, altitude: 19, speed: -0.24, phase: 3.1, accent: CITY_THEME.accents.emerald },

  // 8. Holographic Advertising Drones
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

  // 9. Distant Massive Capital-Class Star Cruisers patrolling upper stratosphere
  { id: "cap-1", kind: "capital", rx: 168, rz: 132, cx: 0, cz: -55, altitude: 86, speed: 0.045, phase: 0.9, accent: CITY_THEME.accents.cyan },
  { id: "cap-2", kind: "capital", rx: 184, rz: 144, cx: 0, cz: -65, altitude: 96, speed: -0.038, phase: 4.0, accent: CITY_THEME.accents.rosePink },
];

interface LandingCycleSpec {
  id: string;
  pad: [number, number, number];
  cycleSeconds: number;
  offsetSeconds: number;
  approachVector: [number, number];
  accent: string;
}

const LANDING_SHUTTLES: LandingCycleSpec[] = [
  {
    id: "lander-west",
    pad: SPACEPORT_WEST_PAD,
    cycleSeconds: 26,
    offsetSeconds: 0,
    approachVector: [-45, 35],
    accent: CITY_THEME.accents.cyan,
  },
  {
    id: "lander-east",
    pad: SPACEPORT_EAST_PAD,
    cycleSeconds: 28,
    offsetSeconds: 13,
    approachVector: [45, -35],
    accent: CITY_THEME.accents.rosePink,
  },
];

export function AerialTraffic() {
  const craftRefs = useRef<(THREE.Group | null)[]>([]);
  const landerRefs = useRef<(THREE.Group | null)[]>([]);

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

    // Update orbital/corridor air fleet
    AERIAL_FLEET.forEach((c, idx) => {
      const grp = craftRefs.current[idx];
      if (!grp) return;

      const angle = t * c.speed + c.phase;
      const x = c.cx + Math.cos(angle) * c.rx;
      const z = c.cz + Math.sin(angle) * c.rz;
      const bob = c.kind === "capital" ? 0.35 : 1.05;
      const y = c.altitude + Math.sin(t * 1.35 + c.phase) * bob;

      const dx = -Math.sin(angle) * c.rx * c.speed;
      const dz = Math.cos(angle) * c.rz * c.speed;

      grp.position.set(x, y, z);
      if (c.kind === "drone") {
        grp.rotation.y = Math.atan2(-x, 35 - z);
      } else if (c.kind === "capital") {
        grp.rotation.y = Math.atan2(dx, dz);
        grp.rotation.z = c.speed > 0 ? -0.025 : 0.025;
      } else {
        grp.rotation.y = Math.atan2(dx, dz);
        grp.rotation.z = c.speed > 0 ? -0.14 : 0.14;
      }
    });

    // Update Spaceport Landing & Takeoff Shuttles
    LANDING_SHUTTLES.forEach((l, idx) => {
      const grp = landerRefs.current[idx];
      if (!grp) return;

      const phase = ((t + l.offsetSeconds) % l.cycleSeconds) / l.cycleSeconds;
      const [px, py, pz] = l.pad;
      const [ax, az] = l.approachVector;

      let x = px;
      let y = py + 1.05;
      let z = pz;
      let pitch = 0;

      if (phase < 0.32) {
        // Approach & descent onto landing ring
        const k = phase / 0.32;
        const ease = 1 - Math.pow(1 - k, 2);
        x = px + ax * (1 - ease);
        z = pz + az * (1 - ease);
        y = py + 1.05 + 36 * Math.pow(1 - ease, 1.4);
        pitch = 0.12 * (1 - ease);
      } else if (phase < 0.62) {
        // Docked / unloading on pad
        x = px;
        z = pz;
        y = py + 1.05 + Math.sin(t * 2.5) * 0.03;
        pitch = 0;
      } else if (phase < 0.92) {
        // Vertical liftoff & acceleration climbout
        const k = (phase - 0.62) / 0.3;
        const climb = Math.pow(k, 1.8);
        x = px - ax * climb;
        z = pz - az * climb;
        y = py + 1.05 + 40 * climb;
        pitch = -0.18 * Math.min(1, k * 2);
      } else {
        // High orbit reposition loop
        const k = (phase - 0.92) / 0.08;
        x = THREE.MathUtils.lerp(px - ax, px + ax, k);
        z = THREE.MathUtils.lerp(pz - az, pz + az, k);
        y = py + 41.05;
        pitch = 0;
      }

      grp.position.set(x, y, z);
      grp.rotation.y = Math.atan2(-ax, -az);
      grp.rotation.x = pitch;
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
            {/* 1. Sleek Coruscant Speeder */}
            {c.kind === "speeder" && (
              <>
                <mesh>
                  <boxGeometry args={[1.45, 0.52, 4.4]} />
                  <meshStandardMaterial color="#162861" metalness={0.75} roughness={0.22} />
                </mesh>
                {/* Forked Twin Front Prongs */}
                {[-0.45, 0.45].map((fx) => (
                  <mesh key={`sfork-${fx}`} position={[fx, -0.02, 2.55]}>
                    <boxGeometry args={[0.35, 0.32, 1.4]} />
                    <meshStandardMaterial color="#1f357a" metalness={0.75} />
                  </mesh>
                ))}
                {/* Cockpit Canopy */}
                <mesh position={[0, 0.34, 0.35]}>
                  <boxGeometry args={[0.98, 0.36, 1.55]} />
                  <meshStandardMaterial
                    color={c.accent}
                    emissive={c.accent}
                    emissiveIntensity={0.95}
                  />
                </mesh>
                {/* Twin Thrusters + Trail Streaks */}
                {[-0.42, 0.42].map((tx) => (
                  <group key={`sthr-${tx}`} position={[tx, 0, -2.35]}>
                    <mesh>
                      <boxGeometry args={[0.32, 0.28, 0.45]} />
                      <meshStandardMaterial
                        color={c.accent}
                        emissive={c.accent}
                        emissiveIntensity={2.3}
                      />
                    </mesh>
                    <mesh position={[0, 0, -1.6]} rotation={[Math.PI / 2, 0, 0]}>
                      <coneGeometry args={[0.16, 2.8, 6]} />
                      <meshBasicMaterial color={c.accent} transparent opacity={0.32} />
                    </mesh>
                  </group>
                ))}
              </>
            )}

            {/* 2. Checkered Air Taxi */}
            {c.kind === "airtaxi" && (
              <>
                <mesh>
                  <boxGeometry args={[1.7, 0.78, 3.5]} />
                  <meshStandardMaterial color="#facc15" metalness={0.48} roughness={0.28} />
                </mesh>
                <mesh position={[0, 0.48, 0.1]}>
                  <boxGeometry args={[1.32, 0.42, 1.8]} />
                  <meshStandardMaterial
                    color={c.accent}
                    emissive={c.accent}
                    emissiveIntensity={0.95}
                  />
                </mesh>
                <mesh position={[0, -0.22, 0]}>
                  <boxGeometry args={[2.5, 0.14, 2.1]} />
                  <meshStandardMaterial
                    color={CITY_THEME.accents.cyan}
                    emissive={CITY_THEME.accents.cyan}
                    emissiveIntensity={1.6}
                  />
                </mesh>
              </>
            )}

            {/* 3. Star Wars Tri-Fin Passenger Shuttle */}
            {c.kind === "shuttle" && (
              <>
                <mesh>
                  <boxGeometry args={[2.1, 1.15, 5.8]} />
                  <meshStandardMaterial color="#e2e8f0" metalness={0.65} roughness={0.28} />
                </mesh>
                {/* Dorsal Tall Fin */}
                <mesh position={[0, 1.9, -0.3]}>
                  <boxGeometry args={[0.24, 3.0, 2.4]} />
                  <meshStandardMaterial color="#cbd5e1" metalness={0.65} roughness={0.3} />
                </mesh>
                {/* Folding Dihedral Wings */}
                <mesh position={[-2.4, -0.45, -0.2]} rotation={[0, 0, 0.42]}>
                  <boxGeometry args={[4.0, 0.18, 2.2]} />
                  <meshStandardMaterial color="#94a3b8" metalness={0.65} />
                </mesh>
                <mesh position={[2.4, -0.45, -0.2]} rotation={[0, 0, -0.42]}>
                  <boxGeometry args={[4.0, 0.18, 2.2]} />
                  <meshStandardMaterial color="#94a3b8" metalness={0.65} />
                </mesh>
                {/* Cockpit Strip & Ion Engine Glow */}
                <mesh position={[0, 0.25, 2.95]}>
                  <boxGeometry args={[1.3, 0.35, 0.2]} />
                  <meshStandardMaterial
                    color={c.accent}
                    emissive={c.accent}
                    emissiveIntensity={1.5}
                  />
                </mesh>
                <mesh position={[0, 0, -3.05]}>
                  <boxGeometry args={[1.5, 0.55, 0.35]} />
                  <meshStandardMaterial
                    color={CITY_THEME.accents.cyan}
                    emissive={CITY_THEME.accents.cyan}
                    emissiveIntensity={2.2}
                  />
                </mesh>
              </>
            )}

            {/* 4. Double-Deck Public Air Bus */}
            {c.kind === "airbus" && (
              <>
                <mesh>
                  <boxGeometry args={[2.3, 1.85, 7.6]} />
                  <meshStandardMaterial color="#1d4ed8" metalness={0.55} roughness={0.3} />
                </mesh>
                <mesh position={[0, 0.45, 0]}>
                  <boxGeometry args={[2.38, 0.48, 6.2]} />
                  <meshStandardMaterial
                    color={c.accent}
                    emissive={c.accent}
                    emissiveIntensity={1.1}
                  />
                </mesh>
                <mesh position={[0, -0.45, 0]}>
                  <boxGeometry args={[2.38, 0.45, 6.2]} />
                  <meshStandardMaterial color="#bae6fd" emissive="#bae6fd" emissiveIntensity={0.6} />
                </mesh>
              </>
            )}

            {/* 5. Heavy Quad-Pod Cargo Freighter */}
            {c.kind === "cargo" && (
              <>
                <mesh>
                  <boxGeometry args={[2.8, 1.45, 7.2]} />
                  <meshStandardMaterial color="#18275c" metalness={0.62} roughness={0.32} />
                </mesh>
                {/* Underslung Cargo Containers */}
                {[-1.5, 1.5].map((czOff, idx2) => (
                  <mesh key={`cpod-${idx2}`} position={[0, -0.95, czOff]}>
                    <boxGeometry args={[2.2, 1.0, 2.4]} />
                    <meshStandardMaterial
                      color={idx2 === 0 ? "#dc2626" : "#d97706"}
                      roughness={0.5}
                      metalness={0.3}
                    />
                  </mesh>
                ))}
                <mesh position={[0, 0, -3.75]}>
                  <boxGeometry args={[2.1, 0.72, 0.45]} />
                  <meshStandardMaterial
                    color={c.accent}
                    emissive={c.accent}
                    emissiveIntensity={2.1}
                  />
                </mesh>
              </>
            )}

            {/* 6. Delta-Wing Patrol Interceptor */}
            {c.kind === "patrol" && (
              <>
                <mesh>
                  <boxGeometry args={[1.1, 0.5, 4.6]} />
                  <meshStandardMaterial color="#0f172a" metalness={0.82} roughness={0.2} />
                </mesh>
                {/* Swept Delta Wings */}
                <mesh position={[0, 0, -0.4]}>
                  <boxGeometry args={[5.4, 0.14, 1.8]} />
                  <meshStandardMaterial color="#1e293b" metalness={0.78} />
                </mesh>
                {/* Wingtip Strobe Nav Lights */}
                {[-2.65, 2.65].map((wx) => (
                  <mesh key={`wtip-${wx}`} position={[wx, 0.08, -0.4]}>
                    <boxGeometry args={[0.22, 0.22, 0.9]} />
                    <meshStandardMaterial
                      color={c.accent}
                      emissive={c.accent}
                      emissiveIntensity={2.0}
                    />
                  </mesh>
                ))}
                <mesh position={[0, 0, -2.5]}>
                  <boxGeometry args={[0.75, 0.35, 0.45]} />
                  <meshStandardMaterial
                    color={CITY_THEME.accents.cyan}
                    emissive={CITY_THEME.accents.cyan}
                    emissiveIntensity={2.4}
                  />
                </mesh>
              </>
            )}

            {/* 7. Courier & Delivery Hover Pod */}
            {c.kind === "delivery" && (
              <>
                <mesh>
                  <boxGeometry args={[1.5, 0.9, 2.2]} />
                  <meshStandardMaterial color="#334155" metalness={0.58} roughness={0.32} />
                </mesh>
                <mesh position={[0, 0.6, 0]}>
                  <cylinderGeometry args={[0.25, 0.25, 0.35, 8]} />
                  <meshStandardMaterial
                    color={c.accent}
                    emissive={c.accent}
                    emissiveIntensity={1.75}
                  />
                </mesh>
              </>
            )}

            {/* 8. Holographic Advertising Drone */}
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

            {/* 9. Distant Massive Capital-Class Star Cruiser */}
            {c.kind === "capital" && (
              <>
                {/* Wedge Hull */}
                <mesh>
                  <boxGeometry args={[7.8, 3.2, 28]} />
                  <meshStandardMaterial color="#16285a" metalness={0.75} roughness={0.3} />
                </mesh>
                <mesh position={[0, 0.2, 16.5]} rotation={[0, Math.PI / 4, 0]}>
                  <boxGeometry args={[5.5, 2.6, 5.5]} />
                  <meshStandardMaterial color="#16285a" metalness={0.75} roughness={0.3} />
                </mesh>
                {/* Raised Bridge Superstructure Tower */}
                <mesh position={[0, 3.1, -6.5]}>
                  <boxGeometry args={[3.6, 3.2, 5.8]} />
                  <meshStandardMaterial color="#1e3a8a" metalness={0.78} roughness={0.25} />
                </mesh>
                <mesh position={[0, 5.0, -7.2]}>
                  <boxGeometry args={[5.2, 1.1, 2.2]} />
                  <meshStandardMaterial color="#334155" metalness={0.8} />
                </mesh>
                {/* Triple Capital Engine Exhausts */}
                {[-2.2, 0, 2.2].map((cx) => (
                  <mesh key={`capthr-${cx}`} position={[cx, 0, -14.4]}>
                    <cylinderGeometry args={[0.85, 0.95, 0.9, 10]} />
                    <meshStandardMaterial
                      color={c.accent}
                      emissive={c.accent}
                      emissiveIntensity={2.5}
                    />
                  </mesh>
                ))}
              </>
            )}
          </group>
        );
      })}

      {/* Animated Spaceport Landing & Takeoff Shuttles */}
      {LANDING_SHUTTLES.map((l, idx) => (
        <group
          key={l.id}
          ref={(el) => {
            landerRefs.current[idx] = el;
          }}
        >
          {/* Main Shuttle Body */}
          <mesh castShadow>
            <boxGeometry args={[2.8, 1.4, 6.8]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.68} roughness={0.25} />
          </mesh>
          {/* Central Dorsal Stabilizer */}
          <mesh position={[0, 2.1, -0.4]} castShadow>
            <boxGeometry args={[0.3, 3.2, 2.8]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.68} />
          </mesh>
          {/* Wide Landing Wings */}
          <mesh position={[-3.0, -0.25, -0.2]} rotation={[0, 0, 0.28]} castShadow>
            <boxGeometry args={[4.6, 0.22, 2.5]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.65} />
          </mesh>
          <mesh position={[3.0, -0.25, -0.2]} rotation={[0, 0, -0.28]} castShadow>
            <boxGeometry args={[4.6, 0.22, 2.5]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.65} />
          </mesh>
          {/* Cockpit Window Glow */}
          <mesh position={[0, 0.3, 3.45]}>
            <boxGeometry args={[1.6, 0.42, 0.16]} />
            <meshStandardMaterial
              color={l.accent}
              emissive={l.accent}
              emissiveIntensity={1.6}
            />
          </mesh>
          {/* Rear Main Engines */}
          {[-0.85, 0.85].map((ex) => (
            <mesh key={`lex-${ex}`} position={[ex, 0, -3.55]}>
              <cylinderGeometry args={[0.42, 0.5, 0.5, 8]} />
              <meshStandardMaterial
                color={l.accent}
                emissive={l.accent}
                emissiveIntensity={2.3}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
