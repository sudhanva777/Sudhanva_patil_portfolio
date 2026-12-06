"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type NpcBehavior = "walk" | "buswait" | "sit" | "kiosk" | "chat";

interface NpcSpec {
  id: string;
  behavior: NpcBehavior;
  shirtColor: string;
  pantsColor: string;
  skinColor: string;
  hairColor: string;
  headgear?: "none" | "visor" | "helmet" | "antennae" | "crest" | "hood";
  accentColor?: string;
  path?: [number, number, number][];
  staticPos?: [number, number, number];
  staticYaw?: number;
  speed: number;
  phase: number;
}

const NPCS: NpcSpec[] = [
  // Sidewalk Walkers & Pedestrian Crosswalk Explorers
  {
    id: "npc-w1",
    behavior: "walk",
    shirtColor: "#3b82f6",
    pantsColor: "#0f172a",
    skinColor: "#e8b48e",
    hairColor: "#27272a",
    path: [[-8.5, 0.15, 32], [-8.5, 0.15, -20], [-24, 0.15, -20], [-8.5, 0.15, -20]],
    speed: 3.1,
    phase: 0.1,
  },
  {
    id: "npc-w2",
    behavior: "walk",
    shirtColor: "#ec4899",
    pantsColor: "#1e293b",
    skinColor: "#d99b72",
    hairColor: "#18181b",
    path: [[8.5, 0.15, -24], [8.5, 0.15, 29], [28, 0.15, 29], [8.5, 0.15, 29]],
    speed: 2.7,
    phase: 0.45,
  },
  {
    id: "npc-w3",
    behavior: "walk",
    shirtColor: "#14b8a6",
    pantsColor: "#1e1b4b",
    skinColor: "#c6865c",
    hairColor: "#3f2c22",
    path: [[-18, 0.15, 62], [18, 0.15, 62], [18, 0.15, 36], [-18, 0.15, 36]],
    speed: 2.5,
    phase: 0.25,
  },
  {
    id: "npc-w4",
    behavior: "walk",
    shirtColor: "#f59e0b",
    pantsColor: "#0f172a",
    skinColor: "#f0c29e",
    hairColor: "#5c3d2e",
    path: [[-65, 0.15, 14], [-65, 0.15, -36], [-51, 0.15, -36], [-51, 0.15, 14]],
    speed: 3.3,
    phase: 0.6,
  },
  {
    id: "npc-w5",
    behavior: "walk",
    shirtColor: "#8b5cf6",
    pantsColor: "#1e293b",
    skinColor: "#d99b72",
    hairColor: "#18181b",
    path: [[51, 0.15, 14], [51, 0.15, -68], [65, 0.15, -68], [65, 0.15, 14]],
    speed: 2.9,
    phase: 0.8,
  },
  {
    id: "npc-w6",
    behavior: "walk",
    shirtColor: "#06b6d4",
    pantsColor: "#1e1b4b",
    skinColor: "#b87952",
    hairColor: "#18181b",
    path: [[-8.5, 0.15, 15.5], [8.5, 0.15, 15.5], [8.5, 0.15, 28.5], [-8.5, 0.15, 28.5]],
    speed: 2.6,
    phase: 0.35,
  },
  {
    id: "npc-w7",
    behavior: "walk",
    shirtColor: "#fb7185",
    pantsColor: "#0f172a",
    skinColor: "#e8b48e",
    hairColor: "#451a03",
    path: [[-8.5, 0.15, -34.5], [8.5, 0.15, -34.5], [8.5, 0.15, -73], [-8.5, 0.15, -73]],
    speed: 3.0,
    phase: 0.72,
  },
  {
    id: "npc-w8",
    behavior: "walk",
    shirtColor: "#34d399",
    pantsColor: "#1e293b",
    skinColor: "#d99b72",
    hairColor: "#27272a",
    path: [[-30, 0.15, 56], [-18, 0.15, 56], [-18, 0.15, 42], [-30, 0.15, 42]],
    speed: 2.4,
    phase: 0.15,
  },

  // Bus Stop Waiters
  { id: "npc-b1", behavior: "buswait", shirtColor: "#6366f1", pantsColor: "#0f172a", skinColor: "#d99b72", hairColor: "#18181b", staticPos: [-9.0, 0.15, 6.2], staticYaw: Math.PI / 2, speed: 0, phase: 0.2 },
  { id: "npc-b2", behavior: "buswait", shirtColor: "#f43f97", pantsColor: "#1e293b", skinColor: "#f0c29e", hairColor: "#5c3d2e", staticPos: [9.0, 0.15, -13.8], staticYaw: -Math.PI / 2, speed: 0, phase: 1.4 },
  { id: "npc-b3", behavior: "buswait", shirtColor: "#38bdf8", pantsColor: "#0f172a", skinColor: "#b87952", hairColor: "#18181b", staticPos: [-51.4, 0.15, -10.2], staticYaw: -Math.PI / 2, speed: 0, phase: 2.1 },
  { id: "npc-b4", behavior: "buswait", shirtColor: "#fb923c", pantsColor: "#1e1b4b", skinColor: "#e8b48e", hairColor: "#27272a", staticPos: [51.4, 0.15, -60.2], staticYaw: Math.PI / 2, speed: 0, phase: 3.5 },

  // Bench Sitters
  { id: "npc-s1", behavior: "sit", shirtColor: "#8b5cf6", pantsColor: "#0f172a", skinColor: "#e8b48e", hairColor: "#18181b", staticPos: [-18.3, 0.56, 50], staticYaw: Math.PI / 2, speed: 0, phase: 0.7 },
  { id: "npc-s2", behavior: "sit", shirtColor: "#14b8a6", pantsColor: "#1e293b", skinColor: "#c6865c", hairColor: "#27272a", staticPos: [18.3, 0.56, 38], staticYaw: -Math.PI / 2, speed: 0, phase: 1.9 },
  { id: "npc-s3", behavior: "sit", shirtColor: "#fbbf24", pantsColor: "#0f172a", skinColor: "#d99b72", hairColor: "#451a03", staticPos: [-15.8, 0.56, -12], staticYaw: Math.PI / 2, speed: 0, phase: 2.8 },
  { id: "npc-s4", behavior: "sit", shirtColor: "#38bdf8", pantsColor: "#1e1b4b", skinColor: "#f0c29e", hairColor: "#18181b", staticPos: [15.8, 0.56, -64], staticYaw: -Math.PI / 2, speed: 0, phase: 4.1 },

  // Plaza Kiosk Visitors & Conversational Groups (matching Image 1!)
  { id: "npc-k1", behavior: "kiosk", shirtColor: "#6366f1", pantsColor: "#1e1b4b", skinColor: "#d99b72", hairColor: "#18181b", staticPos: [-10.2, 0.15, 53.5], staticYaw: -Math.PI / 2, speed: 0, phase: 0.3 },
  { id: "npc-k2", behavior: "kiosk", shirtColor: "#f43f97", pantsColor: "#0f172a", skinColor: "#e8b48e", hairColor: "#5c3d2e", staticPos: [10.2, 0.15, 53.5], staticYaw: Math.PI / 2, speed: 0, phase: 1.7 },
  { id: "npc-k3", behavior: "kiosk", shirtColor: "#38bdf8", pantsColor: "#1e293b", skinColor: "#c6865c", hairColor: "#27272a", staticPos: [-11.5, 0.15, 42.0], staticYaw: -Math.PI / 2, speed: 0, phase: 2.9 },
  { id: "npc-k4", behavior: "kiosk", shirtColor: "#fb923c", pantsColor: "#0f172a", skinColor: "#f0c29e", hairColor: "#18181b", staticPos: [11.5, 0.15, 42.0], staticYaw: Math.PI / 2, speed: 0, phase: 4.0 },

  // Small Conversational Groups
  { id: "npc-c1", behavior: "chat", shirtColor: "#ec4899", pantsColor: "#0f172a", skinColor: "#e8b48e", hairColor: "#18181b", headgear: "visor", accentColor: "#38bdf8", staticPos: [21.5, 0.15, 57], staticYaw: -0.6, speed: 0, phase: 0.4 },
  { id: "npc-c2", behavior: "chat", shirtColor: "#38bdf8", pantsColor: "#1e293b", skinColor: "#7dd3fc", hairColor: "#0284c7", headgear: "antennae", accentColor: "#f43f97", staticPos: [23.2, 0.15, 55.6], staticYaw: 2.5, speed: 0, phase: 1.9 },
  { id: "npc-c3", behavior: "chat", shirtColor: "#10b981", pantsColor: "#0f172a", skinColor: "#b87952", hairColor: "#18181b", headgear: "hood", accentColor: "#10b981", staticPos: [-22.0, 0.15, 44], staticYaw: 0.7, speed: 0, phase: 2.6 },
  { id: "npc-c4", behavior: "chat", shirtColor: "#a855f7", pantsColor: "#1e1b4b", skinColor: "#86efac", hairColor: "#15803d", headgear: "crest", accentColor: "#fb923c", staticPos: [-20.4, 0.15, 45.4], staticYaw: -2.4, speed: 0, phase: 3.4 },

  // Spaceport Pilots, Harbor Engineers & Galactic Market Citizens
  {
    id: "npc-pilot-w",
    behavior: "walk",
    shirtColor: "#ea580c",
    pantsColor: "#ea580c",
    skinColor: "#e8b48e",
    hairColor: "#27272a",
    headgear: "helmet",
    accentColor: "#f8fafc",
    path: [[-84, 0.15, 36], [-84, 0.15, 48], [-98, 0.15, 52], [-84, 0.15, 48]],
    speed: 2.6,
    phase: 0.9,
  },
  {
    id: "npc-harbor-eng",
    behavior: "walk",
    shirtColor: "#f59e0b",
    pantsColor: "#1e293b",
    skinColor: "#c6865c",
    hairColor: "#18181b",
    headgear: "helmet",
    accentColor: "#facc15",
    path: [[106, 0.25, 4], [106, 0.25, 26], [106, 0.25, 46]],
    speed: 2.4,
    phase: 2.2,
  },
  {
    id: "npc-market-w1",
    behavior: "walk",
    shirtColor: "#6366f1",
    pantsColor: "#0f172a",
    skinColor: "#a5b4fc",
    hairColor: "#312e81",
    headgear: "crest",
    accentColor: "#38bdf8",
    path: [[-22, 0.15, 14], [-14, 0.15, 14], [-14, 0.15, -16], [-22, 0.15, -16]],
    speed: 2.5,
    phase: 1.3,
  },
  {
    id: "npc-market-e1",
    behavior: "walk",
    shirtColor: "#14b8a6",
    pantsColor: "#1e1b4b",
    skinColor: "#6ee7b7",
    hairColor: "#065f46",
    headgear: "antennae",
    accentColor: "#f43f97",
    path: [[14, 0.15, 14], [22, 0.15, 14], [22, 0.15, -16], [14, 0.15, -16]],
    speed: 2.6,
    phase: 3.1,
  },
  {
    id: "npc-sec-pilot",
    behavior: "chat",
    shirtColor: "#0f172a",
    pantsColor: "#1e293b",
    skinColor: "#f0c29e",
    hairColor: "#18181b",
    headgear: "visor",
    accentColor: "#f43f97",
    staticPos: [82, 0.15, 34],
    staticYaw: -1.4,
    speed: 0,
    phase: 1.1,
  },
  {
    id: "npc-merchant-plaza",
    behavior: "kiosk",
    shirtColor: "#be185d",
    pantsColor: "#0f172a",
    skinColor: "#fdba74",
    hairColor: "#431407",
    headgear: "hood",
    accentColor: "#fbbf24",
    staticPos: [-19, 0.15, 11.2],
    staticYaw: Math.PI / 2,
    speed: 0,
    phase: 2.7,
  },
];

export function NpcCrowd() {
  const rootRefs = useRef<(THREE.Group | null)[]>([]);
  const leftArmRefs = useRef<(THREE.Mesh | null)[]>([]);
  const rightArmRefs = useRef<(THREE.Mesh | null)[]>([]);
  const leftLegRefs = useRef<(THREE.Mesh | null)[]>([]);
  const rightLegRefs = useRef<(THREE.Mesh | null)[]>([]);

  const walkStates = useMemo(
    () =>
      NPCS.map((npc) => {
        const start = npc.path?.[0] ?? npc.staticPos ?? [0, 0.15, 0];
        return {
          x: start[0],
          y: start[1],
          z: start[2],
          yaw: npc.staticYaw ?? 0,
          wpIdx: 1,
          pauseTimer: npc.phase * 1.5,
        };
      }),
    []
  );

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();

    NPCS.forEach((npc, i) => {
      const grp = rootRefs.current[i];
      if (!grp) return;
      const st = walkStates[i];

      if (npc.behavior === "walk" && npc.path && npc.path.length > 1) {
        if (st.pauseTimer > 0) {
          st.pauseTimer -= dt;
        } else {
          const target = npc.path[st.wpIdx % npc.path.length];
          const dx = target[0] - st.x;
          const dz = target[2] - st.z;
          const dist = Math.hypot(dx, dz);

          if (dist < 0.35) {
            st.wpIdx = (st.wpIdx + 1) % npc.path.length;
            if ((st.wpIdx + i) % 3 === 0) {
              st.pauseTimer = 1.4;
            }
          } else {
            const step = Math.min(dist, npc.speed * dt);
            st.x += (dx / dist) * step;
            st.z += (dz / dist) * step;
            st.yaw = Math.atan2(dx, dz);
          }
        }

        grp.position.set(st.x, st.y, st.z);
        grp.rotation.y = st.yaw;

        const swing =
          st.pauseTimer > 0 ? 0 : Math.sin(t * 7.5 + npc.phase * 5) * 0.55;
        if (leftLegRefs.current[i]) leftLegRefs.current[i]!.rotation.x = swing;
        if (rightLegRefs.current[i]) rightLegRefs.current[i]!.rotation.x = -swing;
        if (leftArmRefs.current[i]) leftArmRefs.current[i]!.rotation.x = -swing * 0.7;
        if (rightArmRefs.current[i]) rightArmRefs.current[i]!.rotation.x = swing * 0.7;
      } else if (npc.behavior === "sit") {
        // Seated posture on bench
        if (leftLegRefs.current[i]) leftLegRefs.current[i]!.rotation.x = -Math.PI / 2;
        if (rightLegRefs.current[i]) rightLegRefs.current[i]!.rotation.x = -Math.PI / 2;
        if (leftArmRefs.current[i]) {
          leftArmRefs.current[i]!.rotation.x = -0.2 + Math.sin(t * 1.4 + npc.phase) * 0.05;
        }
        if (rightArmRefs.current[i]) {
          rightArmRefs.current[i]!.rotation.x = -0.2 - Math.sin(t * 1.4 + npc.phase) * 0.05;
        }
      } else {
        // Kiosk / chat / buswait subtle idle & interactive gestures
        const gesture = Math.sin(t * 2.4 + npc.phase * 3);
        if (rightArmRefs.current[i]) {
          rightArmRefs.current[i]!.rotation.x =
            npc.behavior === "kiosk" || npc.behavior === "chat"
              ? -0.55 + gesture * 0.22
              : gesture * 0.08;
        }
        if (leftArmRefs.current[i]) {
          leftArmRefs.current[i]!.rotation.x = -gesture * 0.08;
        }
      }
    });
  });

  return (
    <group>
      {NPCS.map((npc, i) => {
        const initPos = npc.path?.[0] ?? npc.staticPos ?? [0, 0.15, 0];
        return (
          <group
            key={npc.id}
            ref={(el) => {
              rootRefs.current[i] = el;
            }}
            position={initPos}
            rotation={[0, npc.staticYaw ?? 0, 0]}
            scale={0.86}
          >
            {/* Torso */}
            <mesh position={[0, 1.35, 0]} castShadow>
              <boxGeometry args={[0.92, 0.98, 0.5]} />
              <meshStandardMaterial color={npc.shirtColor} roughness={0.6} />
            </mesh>
            {/* Galactic Utility Chest Trim */}
            {npc.accentColor && (
              <mesh position={[0, 1.48, 0.27]}>
                <boxGeometry args={[0.56, 0.14, 0.04]} />
                <meshStandardMaterial
                  color={npc.accentColor}
                  emissive={npc.accentColor}
                  emissiveIntensity={0.85}
                />
              </mesh>
            )}
            {/* Head */}
            <mesh position={[0, 2.22, 0]} castShadow>
              <boxGeometry args={[0.74, 0.74, 0.74]} />
              <meshStandardMaterial color={npc.skinColor} roughness={0.65} />
            </mesh>
            {/* Hair Cap */}
            <mesh position={[0, 2.58, -0.02]} castShadow>
              <boxGeometry args={[0.78, 0.24, 0.78]} />
              <meshStandardMaterial color={npc.hairColor} roughness={0.75} />
            </mesh>
            {/* Sci-Fi / Galactic Headgear & Alien Silhouettes */}
            {npc.headgear === "visor" && (
              <mesh position={[0, 2.26, 0.39]}>
                <boxGeometry args={[0.64, 0.18, 0.08]} />
                <meshStandardMaterial
                  color={npc.accentColor ?? "#38bdf8"}
                  emissive={npc.accentColor ?? "#38bdf8"}
                  emissiveIntensity={1.6}
                />
              </mesh>
            )}
            {npc.headgear === "helmet" && (
              <group position={[0, 2.38, 0]}>
                <mesh castShadow>
                  <boxGeometry args={[0.84, 0.56, 0.84]} />
                  <meshStandardMaterial color={npc.accentColor ?? "#f8fafc"} metalness={0.5} roughness={0.35} />
                </mesh>
                <mesh position={[0, -0.04, 0.43]}>
                  <boxGeometry args={[0.68, 0.22, 0.04]} />
                  <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={1.2} />
                </mesh>
              </group>
            )}
            {npc.headgear === "antennae" && (
              <>
                {[-0.22, 0.22].map((ax) => (
                  <mesh key={`ant-${ax}`} position={[ax, 2.86, 0]}>
                    <cylinderGeometry args={[0.04, 0.06, 0.46, 6]} />
                    <meshStandardMaterial
                      color={npc.skinColor}
                      emissive={npc.accentColor ?? "#38bdf8"}
                      emissiveIntensity={0.4}
                    />
                  </mesh>
                ))}
              </>
            )}
            {npc.headgear === "crest" && (
              <mesh position={[0, 2.74, -0.04]} castShadow>
                <boxGeometry args={[0.24, 0.42, 0.82]} />
                <meshStandardMaterial color={npc.accentColor ?? "#f43f97"} roughness={0.4} />
              </mesh>
            )}
            {npc.headgear === "hood" && (
              <mesh position={[0, 2.32, -0.08]} castShadow>
                <boxGeometry args={[0.88, 0.84, 0.82]} />
                <meshStandardMaterial color={npc.shirtColor} roughness={0.85} />
              </mesh>
            )}
            {/* Left Arm */}
            <mesh
              ref={(el) => {
                leftArmRefs.current[i] = el;
              }}
              position={[-0.64, 1.35, 0]}
              castShadow
            >
              <boxGeometry args={[0.32, 0.92, 0.34]} />
              <meshStandardMaterial color={npc.shirtColor} roughness={0.6} />
            </mesh>
            {/* Right Arm */}
            <mesh
              ref={(el) => {
                rightArmRefs.current[i] = el;
              }}
              position={[0.64, 1.35, 0]}
              castShadow
            >
              <boxGeometry args={[0.32, 0.92, 0.34]} />
              <meshStandardMaterial color={npc.shirtColor} roughness={0.6} />
            </mesh>
            {/* Left Leg */}
            <mesh
              ref={(el) => {
                leftLegRefs.current[i] = el;
              }}
              position={[-0.24, 0.45, 0]}
              castShadow
            >
              <boxGeometry args={[0.38, 0.9, 0.42]} />
              <meshStandardMaterial color={npc.pantsColor} roughness={0.7} />
            </mesh>
            {/* Right Leg */}
            <mesh
              ref={(el) => {
                rightLegRefs.current[i] = el;
              }}
              position={[0.24, 0.45, 0]}
              castShadow
            >
              <boxGeometry args={[0.38, 0.9, 0.42]} />
              <meshStandardMaterial color={npc.pantsColor} roughness={0.7} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
