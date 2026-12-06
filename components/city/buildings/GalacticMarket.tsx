"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";
import { getSignageTexture } from "@/lib/proceduralTextures";

interface MarketStallSpec {
  id: string;
  pos: [number, number, number];
  rotY: number;
  accent: string;
  title: string;
  subtitle: string;
}

const MARKET_STALLS: MarketStallSpec[] = [
  {
    id: "stall-ws",
    pos: [-18, 0.15, 11.5],
    rotY: Math.PI / 2,
    accent: CITY_THEME.accents.cyan,
    title: "DROID & NET SUPPLY",
    subtitle: "eBPF · Telemetry · Power Cells",
  },
  {
    id: "stall-es",
    pos: [18, 0.15, 11.5],
    rotY: -Math.PI / 2,
    accent: CITY_THEME.accents.coralAmber,
    title: "GALACTIC COMPUTE",
    subtitle: "Agent Cores · Holo-Displays",
  },
  {
    id: "stall-wm",
    pos: [-18, 0.15, -16.5],
    rotY: Math.PI / 2,
    accent: CITY_THEME.accents.rosePink,
    title: "CRYPTO BAZAAR",
    subtitle: "Zero-Trust · Shield Nodes",
  },
  {
    id: "stall-em",
    pos: [18, 0.15, -16.5],
    rotY: -Math.PI / 2,
    accent: CITY_THEME.accents.emerald,
    title: "STARPORT CAFÉ",
    subtitle: "Fuel Brew · Pilot Rations",
  },
];

const INDUSTRIAL_PIPE_ARCHES: {
  id: string;
  xCenter: number;
  zPos: number;
  span: number;
  height: number;
  pipeColor: string;
  trimColor: string;
}[] = [
  {
    id: "pipe-w1",
    xCenter: -36,
    zPos: 12.5,
    span: 24,
    height: 11.5,
    pipeColor: "#ef4444",
    trimColor: CITY_THEME.accents.cyan,
  },
  {
    id: "pipe-w2",
    xCenter: -36,
    zPos: -17.5,
    span: 24,
    height: 12.5,
    pipeColor: "#dc2626",
    trimColor: CITY_THEME.accents.coralAmber,
  },
  {
    id: "pipe-e1",
    xCenter: 36,
    zPos: 12.5,
    span: 24,
    height: 11.5,
    pipeColor: "#ef4444",
    trimColor: CITY_THEME.accents.rosePink,
  },
  {
    id: "pipe-e2",
    xCenter: 36,
    zPos: -17.5,
    span: 24,
    height: 12.5,
    pipeColor: "#dc2626",
    trimColor: CITY_THEME.accents.cyan,
  },
];

export function GalacticMarket() {
  const stallSigns = useMemo(() => {
    const map = new Map<string, THREE.CanvasTexture>();
    MARKET_STALLS.forEach((s) => {
      map.set(s.id, getSignageTexture(s.title, s.subtitle, s.accent));
    });
    return map;
  }, []);

  return (
    <group>
      {/* Sci-Fi Commercial Stalls with Robotic Vendors & Holographic Signs */}
      {MARKET_STALLS.map((s) => {
        const tex = stallSigns.get(s.id);
        return (
          <group key={s.id} position={s.pos} rotation={[0, s.rotY, 0]}>
            {/* Booth Floor Deck */}
            <mesh position={[0, 0.08, 0]} receiveShadow>
              <boxGeometry args={[5.4, 0.16, 3.6]} />
              <meshStandardMaterial color="#182238" metalness={0.5} roughness={0.4} />
            </mesh>
            {/* Front Vendor Counter */}
            <mesh position={[0, 0.62, 1.15]} castShadow>
              <boxGeometry args={[4.4, 0.95, 0.72]} />
              <meshStandardMaterial color="#13224f" metalness={0.65} roughness={0.3} />
            </mesh>
            <mesh position={[0, 1.12, 1.15]}>
              <boxGeometry args={[4.5, 0.12, 0.78]} />
              <meshStandardMaterial
                color={s.accent}
                emissive={s.accent}
                emissiveIntensity={1.15}
              />
            </mesh>
            {/* Corner Canopy Struts */}
            {[
              [-2.2, -1.2],
              [2.2, -1.2],
              [-2.2, 1.2],
              [2.2, 1.2],
            ].map(([px, pz], idx) => (
              <mesh key={`strut-${idx}`} position={[px, 1.85, pz]} castShadow>
                <cylinderGeometry args={[0.1, 0.12, 3.4, 6]} />
                <meshStandardMaterial color="#334155" metalness={0.75} />
              </mesh>
            ))}
            {/* Sloped Cyberpunk Canopy Roof */}
            <mesh position={[0, 3.55, 0]} rotation={[0.12, 0, 0]} castShadow>
              <boxGeometry args={[5.2, 0.22, 3.4]} />
              <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.25} />
            </mesh>
            <mesh position={[0, 3.52, 1.72]}>
              <boxGeometry args={[5.25, 0.18, 0.14]} />
              <meshStandardMaterial
                color={s.accent}
                emissive={s.accent}
                emissiveIntensity={1.5}
              />
            </mesh>
            {/* Overhead Holographic Market Sign */}
            {tex && (
              <group position={[0, 4.45, 0.2]}>
                <mesh>
                  <boxGeometry args={[4.4, 1.15, 0.18]} />
                  <meshStandardMaterial color="#0b1436" metalness={0.7} />
                </mesh>
                <mesh position={[0, 0, 0.1]}>
                  <planeGeometry args={[4.1, 0.96]} />
                  <meshBasicMaterial map={tex} />
                </mesh>
              </group>
            )}
            {/* Stylized Robotic Vendor behind Counter */}
            <group position={[0, 0.18, 0.1]}>
              <mesh position={[0, 1.1, 0]} castShadow>
                <boxGeometry args={[0.82, 0.9, 0.45]} />
                <meshStandardMaterial color="#334155" metalness={0.78} roughness={0.22} />
              </mesh>
              <mesh position={[0, 1.78, 0]} castShadow>
                <boxGeometry args={[0.48, 0.46, 0.44]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.82} roughness={0.2} />
              </mesh>
              <mesh position={[0, 1.8, 0.23]}>
                <boxGeometry args={[0.36, 0.12, 0.05]} />
                <meshStandardMaterial
                  color={s.accent}
                  emissive={s.accent}
                  emissiveIntensity={1.8}
                />
              </mesh>
            </group>
            {/* Supply Cargo Crates beside Booth */}
            <mesh position={[2.25, 0.52, -0.5]} castShadow>
              <boxGeometry args={[0.75, 0.75, 0.75]} />
              <meshStandardMaterial color="#b45309" roughness={0.55} />
            </mesh>
          </group>
        );
      })}

      {/* Overhead Coruscant / Roblox Red Industrial Pipe Bridges spanning Midtown Districts */}
      {INDUSTRIAL_PIPE_ARCHES.map((arch) => (
        <group key={arch.id} position={[arch.xCenter, 0.15, arch.zPos]}>
          {/* Twin Vertical Pipe Columns */}
          {[-arch.span / 2, arch.span / 2].map((px, idx) => (
            <group key={`pcol-${idx}`} position={[px, 0, 0]}>
              <mesh position={[0, arch.height / 2, 0]} castShadow>
                <cylinderGeometry args={[0.42, 0.48, arch.height, 10]} />
                <meshStandardMaterial color={arch.pipeColor} roughness={0.45} metalness={0.38} />
              </mesh>
              {/* Pipe Support Base Collar */}
              <mesh position={[0, 0.4, 0]}>
                <boxGeometry args={[1.3, 0.8, 1.3]} />
                <meshStandardMaterial color="#1e293b" metalness={0.7} />
              </mesh>
              {/* Industrial Flange Rings */}
              {[arch.height * 0.45, arch.height * 0.85].map((fy, fidx) => (
                <mesh key={`fl-${fidx}`} position={[0, fy, 0]}>
                  <cylinderGeometry args={[0.56, 0.56, 0.28, 10]} />
                  <meshStandardMaterial color="#0f172a" metalness={0.8} />
                </mesh>
              ))}
            </group>
          ))}
          {/* Horizontal Upper Pipe Span */}
          <mesh
            position={[0, arch.height, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <cylinderGeometry args={[0.42, 0.42, arch.span + 0.8, 10]} />
            <meshStandardMaterial color={arch.pipeColor} roughness={0.45} metalness={0.38} />
          </mesh>
          {/* Parallel Glowing Coolant Conduit Tube */}
          <mesh position={[0, arch.height - 0.78, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.14, 0.14, arch.span, 8]} />
            <meshStandardMaterial
              color={arch.trimColor}
              emissive={arch.trimColor}
              emissiveIntensity={1.4}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
