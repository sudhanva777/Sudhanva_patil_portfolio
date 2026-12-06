"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";
import {
  getDistrictBillboardTexture,
  getKioskScreenTexture,
  getSignageTexture,
} from "@/lib/proceduralTextures";
import type { JourneyStopId } from "@/lib/cityData";
import { ProfilePortraitFrame } from "./ProfilePortraitFrame";

interface DistrictClickProps {
  onSelectStop: (stopId: JourneyStopId) => void;
}

const PLAZA_KIOSKS: {
  id: string;
  stopId: JourneyStopId;
  pos: [number, number, number];
  rotY: number;
  title: string;
  subtitle: string;
  accent: string;
}[] = [
  {
    id: "kiosk-edu",
    stopId: "education",
    pos: [-12.0, 0.15, 53.5],
    rotY: Math.PI / 2,
    title: "M.Tech. RVCE",
    subtitle: "Computer Network Eng.",
    accent: CITY_THEME.accents.cyan,
  },
  {
    id: "kiosk-exp",
    stopId: "experience",
    pos: [12.0, 0.15, 53.5],
    rotY: -Math.PI / 2,
    title: "Inventeron AI",
    subtitle: "Forecasting Internship",
    accent: CITY_THEME.accents.emerald,
  },
  {
    id: "kiosk-sec",
    stopId: "network-security",
    pos: [-13.2, 0.15, 42.0],
    rotY: Math.PI / 2,
    title: "Network Security",
    subtitle: "IDS · DDoS · eBPF · Auth",
    accent: CITY_THEME.accents.rosePink,
  },
  {
    id: "kiosk-ai",
    stopId: "project-insightflow",
    pos: [13.2, 0.15, 42.0],
    rotY: -Math.PI / 2,
    title: "InsightFlow AI",
    subtitle: "Sandboxed LLM Execution",
    accent: CITY_THEME.accents.violet,
  },
];

export function SpawnPlaza({ onSelectStop }: DistrictClickProps) {
  const ringRef = useRef<THREE.Mesh>(null);
  const jetRef = useRef<THREE.Mesh>(null);

  const signTex = useMemo(
    () =>
      getSignageTexture(
        "SPAWN PLAZA",
        "Click Start Journey or Explore Kiosks",
        CITY_THEME.accents.rosePink
      ),
    []
  );

  const kioskTextures = useMemo(() => {
    const map = new Map<string, THREE.CanvasTexture>();
    PLAZA_KIOSKS.forEach((k) => {
      map.set(k.id, getKioskScreenTexture(k.title, k.subtitle, k.accent));
    });
    return map;
  }, []);

  const pylonBillboards = useMemo(
    () => [
      {
        pos: [-17.5, 0.15, 47] as [number, number, number],
        rotY: 0.45,
        tex: getDistrictBillboardTexture("Network & AI", "M.Tech. Portfolio", "network", CITY_THEME.accents.cyan),
        frame: CITY_THEME.accents.rosePink,
        stopId: "network-engineering" as JourneyStopId,
      },
      {
        pos: [17.5, 0.15, 47] as [number, number, number],
        rotY: -0.45,
        tex: getDistrictBillboardTexture("AI & Security", "Flagship Projects", "security", CITY_THEME.accents.rosePink),
        frame: CITY_THEME.accents.rosePink,
        stopId: "project-ai-security" as JourneyStopId,
      },
    ],
    []
  );

  useFrame(({ clock }, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.y += delta * 0.55;
    }
    if (jetRef.current) {
      const s = 1 + Math.sin(clock.getElapsedTime() * 3.5) * 0.08;
      jetRef.current.scale.set(1, s, 1);
    }
  });

  return (
    <group>
      {/* Ceremonial Stepped Fountain Terrace at Z = 44 */}
      <group
        position={[0, 0.15, 44]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectStop("spawn-plaza");
        }}
      >
        <mesh position={[0, 0.12, 0]} receiveShadow>
          <boxGeometry args={[14.4, 0.24, 14.4]} />
          <meshStandardMaterial color="#1f285e" roughness={0.28} metalness={0.45} />
        </mesh>
        <mesh position={[0, 0.28, 0]} receiveShadow>
          <boxGeometry args={[11.6, 0.24, 11.6]} />
          <meshStandardMaterial color="#2a3578" roughness={0.25} metalness={0.45} />
        </mesh>
        {/* Glowing step edge trim */}
        <mesh position={[0, 0.2, 5.82]}>
          <boxGeometry args={[11.6, 0.06, 0.1]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.rosePink}
            emissive={CITY_THEME.accents.rosePink}
            emissiveIntensity={1.2}
          />
        </mesh>

        {/* Tiered Glowing Cyan Fountain */}
        <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[3.4, 3.7, 0.6, 8]} />
          <meshStandardMaterial color="#142152" roughness={0.4} metalness={0.5} />
        </mesh>
        <mesh position={[0, 0.92, 0]}>
          <cylinderGeometry args={[3.0, 3.0, 0.08, 24]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.cyan}
            emissive={CITY_THEME.accents.cyan}
            emissiveIntensity={1.25}
            roughness={0.1}
            metalness={0.5}
          />
        </mesh>
        <mesh position={[0, 1.45, 0]} castShadow>
          <cylinderGeometry args={[1.45, 1.65, 0.95, 8]} />
          <meshStandardMaterial color="#142152" metalness={0.55} roughness={0.35} />
        </mesh>
        <mesh position={[0, 1.96, 0]}>
          <cylinderGeometry args={[1.22, 1.22, 0.08, 16]} />
          <meshStandardMaterial
            color="#bae6fd"
            emissive={CITY_THEME.accents.cyan}
            emissiveIntensity={1.35}
          />
        </mesh>
        <mesh ref={jetRef} position={[0, 2.75, 0]}>
          <cylinderGeometry args={[0.2, 0.38, 1.65, 12]} />
          <meshStandardMaterial
            color="#e0f2fe"
            emissive={CITY_THEME.accents.cyan}
            emissiveIntensity={1.7}
            transparent
            opacity={0.85}
          />
        </mesh>
        <mesh ref={ringRef} position={[0, 3.9, 0]} rotation={[0.3, 0, 0.15]}>
          <torusGeometry args={[1.55, 0.08, 10, 32]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.rosePink}
            emissive={CITY_THEME.accents.rosePink}
            emissiveIntensity={1.6}
          />
        </mesh>
      </group>

      {/* Interactive Terminal Kiosks lining Spawn Plaza (inspired by Image 1!) */}
      {PLAZA_KIOSKS.map((k) => {
        const tex = kioskTextures.get(k.id);
        return (
          <group
            key={k.id}
            position={k.pos}
            rotation={[0, k.rotY, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectStop(k.stopId);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "auto";
            }}
          >
            {/* Console Desk Base */}
            <mesh position={[0, 0.55, 0]} castShadow>
              <boxGeometry args={[1.9, 1.1, 1.35]} />
              <meshStandardMaterial color="#182557" metalness={0.55} roughness={0.35} />
            </mesh>
            {/* Glowing Coral-Amber Console Button Pad */}
            <mesh position={[0, 1.14, 0.28]}>
              <boxGeometry args={[1.35, 0.12, 0.48]} />
              <meshStandardMaterial
                color={CITY_THEME.accents.coralAmber}
                emissive={CITY_THEME.accents.coralAmber}
                emissiveIntensity={1.15}
              />
            </mesh>
            {/* Angled Interactive Screen */}
            <group position={[0, 1.68, -0.25]} rotation={[-0.35, 0, 0]}>
              <mesh castShadow>
                <boxGeometry args={[2.0, 1.28, 0.14]} />
                <meshStandardMaterial color="#0b1436" metalness={0.7} />
              </mesh>
              {tex && (
                <mesh position={[0, 0, 0.08]}>
                  <planeGeometry args={[1.86, 1.14]} />
                  <meshBasicMaterial map={tex} />
                </mesh>
              )}
            </group>
          </group>
        );
      })}

      {/* Glowing Billboard Pylons flanking the Plaza Promenade */}
      {pylonBillboards.map((p, idx) => (
        <group
          key={`pylon-${idx}`}
          position={p.pos}
          rotation={[0, p.rotY, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectStop(p.stopId);
          }}
        >
          <mesh position={[0, 5.5, 0]} castShadow>
            <cylinderGeometry args={[0.32, 0.42, 11.0, 10]} />
            <meshStandardMaterial color="#142152" metalness={0.7} />
          </mesh>
          <mesh position={[0, 11.5, 0]} castShadow>
            <boxGeometry args={[5.8, 5.8, 0.45]} />
            <meshStandardMaterial
              color={p.frame}
              emissive={p.frame}
              emissiveIntensity={0.45}
              metalness={0.6}
            />
          </mesh>
          <mesh position={[0, 11.5, 0.26]}>
            <planeGeometry args={[5.3, 5.3]} />
            <meshBasicMaterial map={p.tex} />
          </mesh>
        </group>
      ))}

      {/* Low Plaza Welcome Placard beside Sudhanva */}
      <group position={[-6.8, 0.15, 60]} rotation={[0, 0.48, 0]}>
        <mesh position={[0, 1.0, 0]} castShadow>
          <boxGeometry args={[0.25, 2.0, 0.25]} />
          <meshStandardMaterial color="#142152" metalness={0.7} />
        </mesh>
        <mesh position={[0, 2.15, 0]} castShadow>
          <boxGeometry args={[3.6, 0.95, 0.16]} />
          <meshStandardMaterial color="#0b1436" metalness={0.7} />
        </mesh>
        <mesh position={[0, 2.15, 0.09]}>
          <planeGeometry args={[3.4, 0.85]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      </group>

      {/* Sudhanva's Actual Photo Display Totem facing Visitors on Spawn Plaza */}
      <group position={[6.8, 0.15, 60]} rotation={[0, -0.48, 0]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[1.4, 1.1, 0.6]} />
          <meshStandardMaterial color="#142152" metalness={0.75} roughness={0.25} />
        </mesh>
        <ProfilePortraitFrame
          position={[0, 2.55, 0.12]}
          width={2.6}
          height={3.0}
          accentColor={CITY_THEME.accents.rosePink}
        />
      </group>
    </group>
  );
}
