"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";

type VehicleKind = "car" | "taxi" | "bus" | "van" | "hover";

interface StreetVehicleSpec {
  id: string;
  kind: VehicleKind;
  axis: "x" | "z";
  laneCoord: number;
  min: number;
  max: number;
  dir: 1 | -1;
  baseSpeed: number;
  initialPos: number;
  color: string;
  elevation?: number;
  busStopCoord?: number;
}

const INTERSECTIONS: [number, number][] = [
  [0, 22],
  [0, -28],
  [0, -80],
  [-58, 22],
  [58, 22],
  [58, -28],
];

// Cross-street stop lines along NS (Z) and EW (X)
const NS_CROSS_LINES = [22, -28, -80];
const EW_CROSS_LINES = [-58, 0, 58];

const VEHICLES: StreetVehicleSpec[] = [
  // Public Transit Buses (stop briefly at designated shelters)
  { id: "bus-1", kind: "bus", axis: "z", laneCoord: -3.2, min: -108, max: 18, dir: 1, baseSpeed: 8.5, initialPos: -45, color: "#38bdf8", busStopCoord: 6 },
  { id: "bus-2", kind: "bus", axis: "z", laneCoord: 3.2, min: -108, max: 18, dir: -1, baseSpeed: 8.5, initialPos: 5, color: "#8b5cf6", busStopCoord: -14 },
  { id: "bus-3", kind: "bus", axis: "z", laneCoord: -55.5, min: -106, max: 18, dir: 1, baseSpeed: 8.2, initialPos: -75, color: "#14b8a6", busStopCoord: -10 },

  // Futuristic Cars & Autonomous Taxis on Central & Side Avenues
  { id: "car-1", kind: "car", axis: "z", laneCoord: -3.2, min: -108, max: 18, dir: 1, baseSpeed: 12.5, initialPos: -90, color: "#f43f97" },
  { id: "taxi-1", kind: "taxi", axis: "z", laneCoord: 3.2, min: -108, max: 18, dir: -1, baseSpeed: 12.0, initialPos: -50, color: "#fbbf24" },
  { id: "car-2", kind: "car", axis: "z", laneCoord: -60.5, min: -106, max: 18, dir: -1, baseSpeed: 11.8, initialPos: -15, color: "#60a5fa" },
  { id: "taxi-2", kind: "taxi", axis: "z", laneCoord: 55.5, min: -106, max: 18, dir: 1, baseSpeed: 11.6, initialPos: -65, color: "#fbbf24" },
  { id: "car-3", kind: "car", axis: "z", laneCoord: 60.5, min: -106, max: 18, dir: -1, baseSpeed: 12.2, initialPos: -10, color: "#38bdf8" },

  // East-West Cross Avenues (Cars, Taxis & Delivery Vans)
  { id: "car-4", kind: "car", axis: "x", laneCoord: 24.5, min: -108, max: 108, dir: 1, baseSpeed: 13.0, initialPos: -65, color: "#38bdf8" },
  { id: "van-1", kind: "van", axis: "x", laneCoord: 19.5, min: -108, max: 108, dir: -1, baseSpeed: 10.2, initialPos: 45, color: "#fb923c" },
  { id: "taxi-3", kind: "taxi", axis: "x", laneCoord: -25.5, min: -108, max: 108, dir: 1, baseSpeed: 12.4, initialPos: -20, color: "#fbbf24" },
  { id: "van-2", kind: "van", axis: "x", laneCoord: -30.5, min: -108, max: 108, dir: -1, baseSpeed: 10.5, initialPos: 75, color: "#a78bfa" },
  { id: "car-5", kind: "car", axis: "x", laneCoord: -77.5, min: -108, max: 108, dir: 1, baseSpeed: 12.8, initialPos: -85, color: "#f43f97" },
  { id: "van-3", kind: "van", axis: "x", laneCoord: -82.5, min: -108, max: 108, dir: -1, baseSpeed: 10.6, initialPos: 25, color: "#14b8a6" },

  // Hover Vehicles cruising Elevated Highway Overpass (Y = 13.35m, Z = -46.2 / -41.8)
  { id: "hover-1", kind: "hover", axis: "x", laneCoord: -46.2, min: -108, max: 108, dir: 1, baseSpeed: 18.0, initialPos: -70, color: "#38bdf8", elevation: 13.45 },
  { id: "hover-2", kind: "hover", axis: "x", laneCoord: -41.8, min: -108, max: 108, dir: -1, baseSpeed: 17.5, initialPos: 50, color: "#f43f97", elevation: 13.45 },
  { id: "hover-3", kind: "hover", axis: "x", laneCoord: -46.2, min: -108, max: 108, dir: 1, baseSpeed: 18.0, initialPos: 35, color: "#a78bfa", elevation: 13.45 },
  { id: "hover-4", kind: "hover", axis: "x", laneCoord: -41.8, min: -108, max: 108, dir: -1, baseSpeed: 17.5, initialPos: -40, color: "#fb923c", elevation: 13.45 },
];

export function TrafficSystem() {
  const vehicleRefs = useRef<(THREE.Group | null)[]>([]);
  const nsBulbRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const ewBulbRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([]);

  const states = useMemo(
    () =>
      VEHICLES.map((v) => ({
        pos: v.initialPos,
        speed: v.baseSpeed,
        busTimer: 0,
        busVisitedCooldown: 0,
      })),
    []
  );

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();

    // 20-second traffic light cycle:
    // 0..8s: NS green, EW red
    // 8..10s: NS amber, EW red
    // 10..18s: NS red, EW green
    // 18..20s: NS red, EW amber
    const cycle = t % 20;
    const nsGreen = cycle < 8;
    const nsAmber = cycle >= 8 && cycle < 10;
    const ewGreen = cycle >= 10 && cycle < 18;
    const ewAmber = cycle >= 18;

    const nsColor = nsGreen ? "#10b981" : nsAmber ? "#fbbf24" : "#f43f5e";
    const ewColor = ewGreen ? "#10b981" : ewAmber ? "#fbbf24" : "#f43f5e";

    nsBulbRefs.current.forEach((mat) => {
      if (mat) {
        mat.color.set(nsColor);
        mat.emissive.set(nsColor);
      }
    });
    ewBulbRefs.current.forEach((mat) => {
      if (mat) {
        mat.color.set(ewColor);
        mat.emissive.set(ewColor);
      }
    });

    VEHICLES.forEach((v, idx) => {
      const st = states[idx];
      const grp = vehicleRefs.current[idx];
      if (!grp) return;

      if (st.busVisitedCooldown > 0) {
        st.busVisitedCooldown -= dt;
      }

      // Check bus stop dwell
      if (v.kind === "bus" && v.busStopCoord !== undefined) {
        if (st.busTimer > 0) {
          st.busTimer -= dt;
          st.speed = THREE.MathUtils.lerp(st.speed, 0, Math.min(1, dt * 8));
        } else if (
          st.busVisitedCooldown <= 0 &&
          Math.abs(st.pos - v.busStopCoord) < 1.2
        ) {
          st.busTimer = 3.0;
          st.busVisitedCooldown = 12.0;
        }
      }

      // Check red/amber intersection stop line (street vehicles only)
      let shouldStop = st.busTimer > 0;
      if (v.kind !== "hover" && !shouldStop) {
        const isNS = v.axis === "z";
        const hasRed = isNS ? !nsGreen : !ewGreen;
        if (hasRed) {
          const lines = isNS ? NS_CROSS_LINES : EW_CROSS_LINES;
          for (const line of lines) {
            const stopLine = line - v.dir * 8.2;
            const distToStop = (stopLine - st.pos) * v.dir;
            if (distToStop > 0.2 && distToStop < 6.5) {
              shouldStop = true;
              break;
            }
          }
        }
      }

      const targetSpeed = shouldStop ? 0 : v.baseSpeed;
      st.speed = THREE.MathUtils.lerp(st.speed, targetSpeed, Math.min(1, dt * 5.5));
      st.pos += st.speed * v.dir * dt;

      if (v.dir === 1 && st.pos > v.max) st.pos = v.min;
      if (v.dir === -1 && st.pos < v.min) st.pos = v.max;

      const yPos =
        v.kind === "hover"
          ? (v.elevation ?? 13.45) + Math.sin(t * 3.5 + idx) * 0.14
          : 0.45;

      if (v.axis === "x") {
        grp.position.set(st.pos, yPos, v.laneCoord);
        grp.rotation.y = v.dir === 1 ? Math.PI / 2 : -Math.PI / 2;
      } else {
        grp.position.set(v.laneCoord, yPos, st.pos);
        grp.rotation.y = v.dir === 1 ? 0 : Math.PI;
      }
    });
  });

  return (
    <group>
      {/* Animated Intersection Traffic Signals */}
      {INTERSECTIONS.map(([ix, iz], idx) => (
        <group key={`sig-${idx}`}>
          {/* NW corner pole controlling NS & EW traffic */}
          <group position={[ix - 7.0, 0.15, iz - 7.0]}>
            <mesh position={[0, 2.7, 0]} castShadow>
              <boxGeometry args={[0.24, 5.4, 0.24]} />
              <meshStandardMaterial color="#0f1b47" metalness={0.7} />
            </mesh>
            <mesh position={[1.4, 5.2, 0]}>
              <boxGeometry args={[3.0, 0.2, 0.2]} />
              <meshStandardMaterial color="#0f1b47" metalness={0.7} />
            </mesh>
            {/* NS signal lamp */}
            <mesh position={[2.2, 4.95, 0.14]}>
              <boxGeometry args={[0.42, 0.65, 0.25]} />
              <meshStandardMaterial
                ref={(m) => {
                  nsBulbRefs.current[idx] = m;
                }}
                color="#10b981"
                emissive="#10b981"
                emissiveIntensity={2.0}
              />
            </mesh>
            {/* EW signal lamp */}
            <mesh position={[0.14, 4.95, 1.4]}>
              <boxGeometry args={[0.25, 0.65, 0.42]} />
              <meshStandardMaterial
                ref={(m) => {
                  ewBulbRefs.current[idx] = m;
                }}
                color="#f43f5e"
                emissive="#f43f5e"
                emissiveIntensity={2.0}
              />
            </mesh>
          </group>
        </group>
      ))}

      {/* Reusable Stylized Roblox Vehicles */}
      {VEHICLES.map((v, idx) => {
        const isBus = v.kind === "bus";
        const isVan = v.kind === "van";
        const isHover = v.kind === "hover";
        const isTaxi = v.kind === "taxi";
        const bodyLen = isBus ? 6.4 : isVan ? 4.2 : 3.5;
        const bodyWidth = isBus ? 2.0 : 1.72;

        return (
          <group
            key={v.id}
            ref={(el) => {
              vehicleRefs.current[idx] = el;
            }}
          >
            {/* Main Lower Chassis */}
            <mesh position={[0, isBus ? 0.55 : 0.18, 0]} castShadow>
              <boxGeometry
                args={[bodyWidth, isBus ? 1.5 : isVan ? 1.15 : 0.58, bodyLen]}
              />
              <meshStandardMaterial
                color={v.color}
                metalness={0.5}
                roughness={0.32}
              />
            </mesh>

            {/* Upper Cabin / Window Band */}
            {!isBus && !isVan && (
              <mesh position={[0, 0.68, -0.15]} castShadow>
                <boxGeometry args={[bodyWidth * 0.82, 0.52, bodyLen * 0.52]} />
                <meshStandardMaterial
                  color="#0a1333"
                  metalness={0.75}
                  roughness={0.18}
                />
              </mesh>
            )}

            {isBus && (
              <>
                <mesh position={[0, 0.85, 0]}>
                  <boxGeometry args={[bodyWidth + 0.04, 0.55, bodyLen * 0.84]} />
                  <meshStandardMaterial
                    color="#bae6fd"
                    emissive="#38bdf8"
                    emissiveIntensity={0.45}
                  />
                </mesh>
                <mesh position={[0, 1.38, bodyLen / 2 + 0.02]}>
                  <planeGeometry args={[1.3, 0.28]} />
                  <meshBasicMaterial color={CITY_THEME.accents.cyan} />
                </mesh>
              </>
            )}

            {isTaxi && (
              <mesh position={[0, 1.04, -0.1]}>
                <boxGeometry args={[0.55, 0.18, 0.35]} />
                <meshStandardMaterial
                  color="#fef08a"
                  emissive="#fbbf24"
                  emissiveIntensity={1.9}
                />
              </mesh>
            )}

            {isHover && (
              <>
                <mesh position={[-0.7, -0.12, 0]}>
                  <boxGeometry args={[0.32, 0.12, bodyLen * 0.78]} />
                  <meshStandardMaterial
                    color={CITY_THEME.accents.cyan}
                    emissive={CITY_THEME.accents.cyan}
                    emissiveIntensity={2.0}
                  />
                </mesh>
                <mesh position={[0.7, -0.12, 0]}>
                  <boxGeometry args={[0.32, 0.12, bodyLen * 0.78]} />
                  <meshStandardMaterial
                    color={CITY_THEME.accents.cyan}
                    emissive={CITY_THEME.accents.cyan}
                    emissiveIntensity={2.0}
                  />
                </mesh>
              </>
            )}

            {/* Headlights (+Z front) */}
            <mesh position={[-bodyWidth * 0.32, 0.22, bodyLen / 2 + 0.02]}>
              <boxGeometry args={[0.34, 0.16, 0.05]} />
              <meshStandardMaterial
                color="#fef08a"
                emissive="#fef08a"
                emissiveIntensity={2.2}
              />
            </mesh>
            <mesh position={[bodyWidth * 0.32, 0.22, bodyLen / 2 + 0.02]}>
              <boxGeometry args={[0.34, 0.16, 0.05]} />
              <meshStandardMaterial
                color="#fef08a"
                emissive="#fef08a"
                emissiveIntensity={2.2}
              />
            </mesh>

            {/* Taillights (-Z rear) */}
            <mesh position={[-bodyWidth * 0.32, 0.22, -bodyLen / 2 - 0.02]}>
              <boxGeometry args={[0.34, 0.16, 0.05]} />
              <meshStandardMaterial
                color={CITY_THEME.accents.rosePink}
                emissive={CITY_THEME.accents.rosePink}
                emissiveIntensity={1.9}
              />
            </mesh>
            <mesh position={[bodyWidth * 0.32, 0.22, -bodyLen / 2 - 0.02]}>
              <boxGeometry args={[0.34, 0.16, 0.05]} />
              <meshStandardMaterial
                color={CITY_THEME.accents.rosePink}
                emissive={CITY_THEME.accents.rosePink}
                emissiveIntensity={1.9}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
