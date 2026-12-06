"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";

type DroidArchetype =
  | "astromech"
  | "delivery_bot"
  | "protocol"
  | "security"
  | "maintenance"
  | "probe";

interface DroidSpec {
  id: string;
  archetype: DroidArchetype;
  primary: string;
  trim: string;
  eyeColor: string;
  path?: [number, number, number][];
  staticPos?: [number, number, number];
  staticYaw?: number;
  speed: number;
  phase: number;
}

const DROIDS: DroidSpec[] = [
  // 1. Astromech Service Droids (R2-inspired cylindrical domed units)
  {
    id: "astro-plaza",
    archetype: "astromech",
    primary: "#f8fafc",
    trim: "#2563eb",
    eyeColor: "#38bdf8",
    path: [[-5.5, 0.15, 52], [-14, 0.15, 52], [-14, 0.15, 36], [-5.5, 0.15, 36]],
    speed: 2.3,
    phase: 0.2,
  },
  {
    id: "astro-spaceport-w",
    archetype: "astromech",
    primary: "#f1f5f9",
    trim: "#dc2626",
    eyeColor: "#38bdf8",
    path: [[-84, 0.15, 32], [-84, 0.15, 52], [-102, 0.15, 52], [-84, 0.15, 52]],
    speed: 2.1,
    phase: 1.5,
  },
  {
    id: "astro-net",
    archetype: "astromech",
    primary: "#e2e8f0",
    trim: "#06b6d4",
    eyeColor: "#38bdf8",
    path: [[-75, 0.15, 10], [-75, 0.15, -10], [-65, 0.15, -10], [-65, 0.15, 10]],
    speed: 2.0,
    phase: 2.8,
  },
  {
    id: "astro-ai",
    archetype: "astromech",
    primary: "#f8fafc",
    trim: "#7c3aed",
    eyeColor: "#a78bfa",
    path: [[22, 0.15, 10], [22, 0.15, -12], [11, 0.15, -12], [11, 0.15, 10]],
    speed: 2.2,
    phase: 4.1,
  },

  // 2. Wheeled Delivery Bots
  {
    id: "delbot-1",
    archetype: "delivery_bot",
    primary: "#1e293b",
    trim: CITY_THEME.accents.coralAmber,
    eyeColor: "#fb923c",
    path: [[-9.5, 0.15, 29], [-9.5, 0.15, -22], [9.5, 0.15, -22], [9.5, 0.15, 29]],
    speed: 3.1,
    phase: 0.5,
  },
  {
    id: "delbot-2",
    archetype: "delivery_bot",
    primary: "#334155",
    trim: CITY_THEME.accents.cyan,
    eyeColor: "#38bdf8",
    path: [[-48, 0.15, 28], [-12, 0.15, 28], [-12, 0.15, 14], [-48, 0.15, 14]],
    speed: 2.8,
    phase: 2.0,
  },
  {
    id: "delbot-3",
    archetype: "delivery_bot",
    primary: "#1e293b",
    trim: CITY_THEME.accents.emerald,
    eyeColor: "#34d399",
    path: [[12, 0.15, -36], [48, 0.15, -36], [48, 0.15, -72], [12, 0.15, -72]],
    speed: 2.9,
    phase: 3.7,
  },

  // 3. Humanoid Protocol Droids
  {
    id: "proto-plaza",
    archetype: "protocol",
    primary: "#eab308",
    trim: "#ca8a04",
    eyeColor: "#fef08a",
    staticPos: [5.5, 0.15, 55],
    staticYaw: -0.45,
    speed: 0,
    phase: 0.4,
  },
  {
    id: "proto-skydeck",
    archetype: "protocol",
    primary: "#cbd5e1",
    trim: "#64748b",
    eyeColor: "#38bdf8",
    staticPos: [-4.2, 0.15, -110],
    staticYaw: 0.35,
    speed: 0,
    phase: 1.9,
  },
  {
    id: "proto-spaceport-e",
    archetype: "protocol",
    primary: "#eab308",
    trim: "#f59e0b",
    eyeColor: "#fef08a",
    staticPos: [84, 0.15, 36],
    staticYaw: -Math.PI / 2,
    speed: 0,
    phase: 3.1,
  },

  // 4. Security Patrol Droids
  {
    id: "sec-1",
    archetype: "security",
    primary: "#0f172a",
    trim: "#f43f97",
    eyeColor: "#ef4444",
    path: [[-22, 0.15, -12], [-44, 0.15, -12], [-44, 0.15, 12], [-22, 0.15, 12]],
    speed: 2.4,
    phase: 0.8,
  },
  {
    id: "sec-2",
    archetype: "security",
    primary: "#1e293b",
    trim: "#38bdf8",
    eyeColor: "#ef4444",
    path: [[-9.5, 0.15, -92], [-9.5, 0.15, -118], [9.5, 0.15, -118], [9.5, 0.15, -92]],
    speed: 2.2,
    phase: 2.3,
  },
  {
    id: "sec-3",
    archetype: "security",
    primary: "#0f172a",
    trim: "#fb923c",
    eyeColor: "#ef4444",
    path: [[105, 0.25, -4], [105, 0.25, 48]],
    speed: 2.1,
    phase: 3.9,
  },

  // 5. Industrial Maintenance & Construction Droids
  {
    id: "maint-harbor",
    archetype: "maintenance",
    primary: "#f59e0b",
    trim: "#334155",
    eyeColor: "#fde047",
    path: [[108, 0.25, 12], [112, 0.25, 18], [108, 0.25, 38]],
    speed: 1.7,
    phase: 0.6,
  },
  {
    id: "maint-north",
    archetype: "maintenance",
    primary: "#ea580c",
    trim: "#1e293b",
    eyeColor: "#38bdf8",
    path: [[-54, 0.15, -94], [-42, 0.15, -94], [-42, 0.15, -112]],
    speed: 1.8,
    phase: 2.7,
  },

  // 6. Floating Spherical Probe / Assistant Droids
  {
    id: "probe-1",
    archetype: "probe",
    primary: "#1e293b",
    trim: CITY_THEME.accents.cyan,
    eyeColor: "#38bdf8",
    path: [[-15, 2.8, 48], [15, 2.8, 48], [15, 2.8, 28], [-15, 2.8, 28]],
    speed: 2.7,
    phase: 0.1,
  },
  {
    id: "probe-2",
    archetype: "probe",
    primary: "#0f172a",
    trim: CITY_THEME.accents.rosePink,
    eyeColor: "#f43f97",
    path: [[-88, 3.2, 46], [-102, 3.2, 46], [-102, 3.2, 36]],
    speed: 2.5,
    phase: 1.8,
  },
  {
    id: "probe-3",
    archetype: "probe",
    primary: "#1e293b",
    trim: CITY_THEME.accents.violet,
    eyeColor: "#a78bfa",
    path: [[22, 3.0, -92], [44, 3.0, -92], [44, 3.0, -112]],
    speed: 2.6,
    phase: 3.4,
  },
];

export function DroidFleet() {
  const rootRefs = useRef<(THREE.Group | null)[]>([]);
  const headRefs = useRef<(THREE.Group | null)[]>([]);

  const states = useMemo(
    () =>
      DROIDS.map((d) => {
        const start = d.path?.[0] ?? d.staticPos ?? [0, 0.15, 0];
        return {
          x: start[0],
          y: start[1],
          z: start[2],
          yaw: d.staticYaw ?? 0,
          wpIdx: 1,
          pauseTimer: 0,
        };
      }),
    []
  );

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();

    DROIDS.forEach((d, i) => {
      const grp = rootRefs.current[i];
      if (!grp) return;
      const st = states[i];

      if (d.path && d.path.length > 1) {
        if (st.pauseTimer > 0) {
          st.pauseTimer -= dt;
        } else {
          const target = d.path[st.wpIdx % d.path.length];
          const dx = target[0] - st.x;
          const dz = target[2] - st.z;
          const dist = Math.hypot(dx, dz);

          if (dist < 0.35) {
            st.wpIdx = (st.wpIdx + 1) % d.path.length;
            if ((st.wpIdx + i) % 2 === 0) st.pauseTimer = 0.8;
          } else {
            const step = Math.min(dist, d.speed * dt);
            st.x += (dx / dist) * step;
            st.z += (dz / dist) * step;
            st.yaw = Math.atan2(dx, dz);
          }
        }
      }

      const hoverOffset =
        d.archetype === "probe" ? Math.sin(t * 2.6 + d.phase) * 0.25 : 0;
      grp.position.set(st.x, st.y + hoverOffset, st.z);
      grp.rotation.y =
        d.archetype === "protocol"
          ? st.yaw + Math.sin(t * 1.1 + d.phase) * 0.22
          : st.yaw;

      const head = headRefs.current[i];
      if (head) {
        head.rotation.y = Math.sin(t * 1.9 + d.phase) * 0.55;
      }
    });
  });

  return (
    <group>
      {DROIDS.map((d, i) => (
        <group
          key={d.id}
          ref={(el) => {
            rootRefs.current[i] = el;
          }}
        >
          {/* 1. Astromech Cylindrical Droid */}
          {d.archetype === "astromech" && (
            <>
              <mesh position={[0, 0.62, 0]} castShadow>
                <cylinderGeometry args={[0.36, 0.36, 0.85, 12]} />
                <meshStandardMaterial color={d.primary} roughness={0.35} metalness={0.4} />
              </mesh>
              <mesh position={[0, 0.62, 0.33]}>
                <boxGeometry args={[0.28, 0.52, 0.08]} />
                <meshStandardMaterial color={d.trim} roughness={0.4} />
              </mesh>
              {/* Side Twin Strut Legs */}
              {[-0.42, 0.42].map((lx) => (
                <mesh key={`aleg-${lx}`} position={[lx, 0.42, 0]} castShadow>
                  <boxGeometry args={[0.14, 0.82, 0.32]} />
                  <meshStandardMaterial color={d.trim} metalness={0.45} />
                </mesh>
              ))}
              {/* Rotating Dome Head */}
              <group
                ref={(el) => {
                  headRefs.current[i] = el;
                }}
                position={[0, 1.05, 0]}
              >
                <mesh castShadow>
                  <sphereGeometry args={[0.36, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
                  <meshStandardMaterial color={d.trim} metalness={0.65} roughness={0.25} />
                </mesh>
                <mesh position={[0, 0.16, 0.32]}>
                  <sphereGeometry args={[0.08, 8, 8]} />
                  <meshStandardMaterial
                    color={d.eyeColor}
                    emissive={d.eyeColor}
                    emissiveIntensity={1.9}
                  />
                </mesh>
              </group>
            </>
          )}

          {/* 2. Wheeled Delivery Bot */}
          {d.archetype === "delivery_bot" && (
            <>
              <mesh position={[0, 0.48, 0]} castShadow>
                <boxGeometry args={[0.82, 0.55, 1.05]} />
                <meshStandardMaterial color={d.primary} metalness={0.6} roughness={0.3} />
              </mesh>
              <mesh position={[0, 0.82, -0.1]} castShadow>
                <boxGeometry args={[0.68, 0.32, 0.72]} />
                <meshStandardMaterial
                  color={d.trim}
                  emissive={d.trim}
                  emissiveIntensity={0.45}
                />
              </mesh>
              <mesh position={[0, 0.56, 0.54]}>
                <boxGeometry args={[0.56, 0.14, 0.06]} />
                <meshStandardMaterial
                  color={d.eyeColor}
                  emissive={d.eyeColor}
                  emissiveIntensity={1.8}
                />
              </mesh>
              {[-0.44, 0.44].map((wx) =>
                [-0.32, 0.32].map((wz) => (
                  <mesh
                    key={`dwheel-${wx}-${wz}`}
                    position={[wx, 0.18, wz]}
                    rotation={[0, 0, Math.PI / 2]}
                  >
                    <cylinderGeometry args={[0.18, 0.18, 0.12, 8]} />
                    <meshStandardMaterial color="#090d16" />
                  </mesh>
                ))
              )}
            </>
          )}

          {/* 3. Protocol Humanoid Droid */}
          {d.archetype === "protocol" && (
            <>
              {[-0.18, 0.18].map((lx) => (
                <mesh key={`pleg-${lx}`} position={[lx, 0.45, 0]} castShadow>
                  <boxGeometry args={[0.22, 0.9, 0.24]} />
                  <meshStandardMaterial color={d.primary} metalness={0.85} roughness={0.22} />
                </mesh>
              ))}
              <mesh position={[0, 1.32, 0]} castShadow>
                <boxGeometry args={[0.66, 0.82, 0.34]} />
                <meshStandardMaterial color={d.primary} metalness={0.85} roughness={0.22} />
              </mesh>
              <mesh position={[0, 1.35, 0.18]}>
                <cylinderGeometry args={[0.12, 0.12, 0.04, 10]} />
                <meshStandardMaterial color={d.trim} metalness={0.9} />
              </mesh>
              {[-0.45, 0.45].map((ax) => (
                <mesh key={`parm-${ax}`} position={[ax, 1.3, 0.08]} rotation={[-0.25, 0, 0]} castShadow>
                  <boxGeometry args={[0.18, 0.72, 0.2]} />
                  <meshStandardMaterial color={d.primary} metalness={0.85} roughness={0.22} />
                </mesh>
              ))}
              <group
                ref={(el) => {
                  headRefs.current[i] = el;
                }}
                position={[0, 1.98, 0]}
              >
                <mesh castShadow>
                  <boxGeometry args={[0.38, 0.44, 0.36]} />
                  <meshStandardMaterial color={d.primary} metalness={0.85} roughness={0.2} />
                </mesh>
                {[-0.09, 0.09].map((ex) => (
                  <mesh key={`peye-${ex}`} position={[ex, 0.04, 0.19]}>
                    <sphereGeometry args={[0.045, 8, 8]} />
                    <meshStandardMaterial
                      color={d.eyeColor}
                      emissive={d.eyeColor}
                      emissiveIntensity={2.0}
                    />
                  </mesh>
                ))}
              </group>
            </>
          )}

          {/* 4. Security Patrol Droid */}
          {d.archetype === "security" && (
            <>
              {[-0.22, 0.22].map((lx) => (
                <mesh key={`sleg-${lx}`} position={[lx, 0.5, 0]} castShadow>
                  <boxGeometry args={[0.26, 1.0, 0.3]} />
                  <meshStandardMaterial color={d.primary} metalness={0.75} roughness={0.25} />
                </mesh>
              ))}
              <mesh position={[0, 1.48, 0]} castShadow>
                <boxGeometry args={[0.88, 0.96, 0.48]} />
                <meshStandardMaterial color={d.primary} metalness={0.78} roughness={0.25} />
              </mesh>
              <mesh position={[0, 1.5, 0.25]}>
                <boxGeometry args={[0.48, 0.16, 0.05]} />
                <meshStandardMaterial
                  color={d.trim}
                  emissive={d.trim}
                  emissiveIntensity={1.4}
                />
              </mesh>
              {[-0.56, 0.56].map((ax) => (
                <mesh key={`sarm-${ax}`} position={[ax, 1.44, 0]} castShadow>
                  <boxGeometry args={[0.22, 0.85, 0.24]} />
                  <meshStandardMaterial color={d.primary} metalness={0.75} />
                </mesh>
              ))}
              <group
                ref={(el) => {
                  headRefs.current[i] = el;
                }}
                position={[0, 2.2, 0]}
              >
                <mesh castShadow>
                  <boxGeometry args={[0.46, 0.42, 0.42]} />
                  <meshStandardMaterial color={d.primary} metalness={0.8} />
                </mesh>
                <mesh position={[0, 0.04, 0.22]}>
                  <boxGeometry args={[0.36, 0.1, 0.04]} />
                  <meshStandardMaterial
                    color={d.eyeColor}
                    emissive={d.eyeColor}
                    emissiveIntensity={2.1}
                  />
                </mesh>
              </group>
            </>
          )}

          {/* 5. Maintenance / Construction Droid */}
          {d.archetype === "maintenance" && (
            <>
              <mesh position={[0, 0.65, 0]} castShadow>
                <boxGeometry args={[0.85, 0.92, 0.78]} />
                <meshStandardMaterial color={d.primary} metalness={0.55} roughness={0.35} />
              </mesh>
              <mesh position={[0, 1.32, 0]} castShadow>
                <cylinderGeometry args={[0.28, 0.34, 0.42, 8]} />
                <meshStandardMaterial color={d.trim} metalness={0.65} />
              </mesh>
              <mesh position={[0, 1.62, 0]}>
                <sphereGeometry args={[0.14, 8, 8]} />
                <meshStandardMaterial
                  color={d.eyeColor}
                  emissive={d.eyeColor}
                  emissiveIntensity={2.0}
                />
              </mesh>
              {[-0.52, 0.52].map((cx) => (
                <mesh key={`mclaw-${cx}`} position={[cx, 0.72, 0.42]} castShadow>
                  <boxGeometry args={[0.14, 0.18, 0.65]} />
                  <meshStandardMaterial color={d.trim} metalness={0.7} />
                </mesh>
              ))}
            </>
          )}

          {/* 6. Floating Spherical Probe Droid */}
          {d.archetype === "probe" && (
            <group
              ref={(el) => {
                headRefs.current[i] = el;
              }}
            >
              <mesh castShadow>
                <sphereGeometry args={[0.42, 12, 10]} />
                <meshStandardMaterial color={d.primary} metalness={0.82} roughness={0.2} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.52, 0.045, 8, 20]} />
                <meshStandardMaterial
                  color={d.trim}
                  emissive={d.trim}
                  emissiveIntensity={1.5}
                />
              </mesh>
              <mesh position={[0, 0, 0.42]}>
                <sphereGeometry args={[0.11, 8, 8]} />
                <meshStandardMaterial
                  color={d.eyeColor}
                  emissive={d.eyeColor}
                  emissiveIntensity={2.2}
                />
              </mesh>
              <mesh position={[0, -0.42, 0]}>
                <cylinderGeometry args={[0.04, 0.02, 0.55, 6]} />
                <meshStandardMaterial color="#64748b" metalness={0.8} />
              </mesh>
            </group>
          )}
        </group>
      ))}
    </group>
  );
}
