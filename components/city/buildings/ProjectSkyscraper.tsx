"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  getDistrictBillboardTexture,
  getSignageTexture,
  getWindowGridTexture,
} from "@/lib/proceduralTextures";
import type { SkyscraperVisualSpec } from "@/lib/cityData";
import type { Project } from "@/lib/data";

interface ProjectSkyscraperProps {
  spec: SkyscraperVisualSpec;
  project: Project;
  isActive: boolean;
  onSelectProject: (projectId: string) => void;
}

export function ProjectSkyscraper({
  spec,
  project,
  isActive,
  onSelectProject,
}: ProjectSkyscraperProps) {
  const [hovered, setHovered] = useState(false);
  const crownSpinRef = useRef<THREE.Mesh>(null);

  const variant =
    spec.crownStyle === "modular"
      ? "modular"
      : spec.crownStyle === "fins"
        ? "banded"
        : "curtain";

  const facadeTex = useMemo(
    () =>
      getWindowGridTexture(
        spec.accentColor,
        variant,
        Math.round(Math.abs(spec.position[0] + spec.position[2]))
      ),
    [spec.accentColor, variant, spec.position]
  );

  const signTex = useMemo(
    () =>
      getSignageTexture(
        project.shortTitle,
        project.domain,
        spec.accentColor
      ),
    [project.shortTitle, project.domain, spec.accentColor]
  );

  // District Icon Billboard for flagship anchors facing Spawn Plaza
  const districtBillboardTex = useMemo(() => {
    if (project.id === "insight-flow-agent") {
      return getDistrictBillboardTexture(
        "AI Engineering",
        "Agents · RAG · Sandboxed LLMs",
        "ai",
        "#8b5cf6"
      );
    }
    if (project.id === "ai-voice-assistant") {
      return getDistrictBillboardTexture(
        "Software Engineering",
        "APIs · Systems · Architecture",
        "software",
        "#38bdf8"
      );
    }
    return null;
  }, [project.id]);

  useFrame((_, delta) => {
    if (crownSpinRef.current) {
      crownSpinRef.current.rotation.y += delta * 0.6;
    }
  });

  const { width: w, depth: d, height: h } = spec;
  const lobbyH = 4.2;
  const lowerH = h * 0.62;
  const upperH = h - lowerH;

  const doorRotY =
    spec.facing === "east"
      ? Math.PI / 2
      : spec.facing === "west"
        ? -Math.PI / 2
        : spec.facing === "south"
          ? 0
          : Math.PI;

  const doorOffset: [number, number, number] =
    spec.facing === "east"
      ? [w / 2 + 0.08, lobbyH / 2, 0]
      : spec.facing === "west"
        ? [-w / 2 - 0.08, lobbyH / 2, 0]
        : spec.facing === "south"
          ? [0, lobbyH / 2, d / 2 + 0.08]
          : [0, lobbyH / 2, -d / 2 - 0.08];

  const signOffset: [number, number, number] =
    spec.facing === "east"
      ? [w / 2 + 0.12, h * 0.56, 0]
      : spec.facing === "west"
        ? [-w / 2 - 0.12, h * 0.56, 0]
        : spec.facing === "south"
          ? [0, h * 0.56, d / 2 + 0.12]
          : [0, h * 0.56, -d / 2 - 0.12];

  const activeBoost = isActive || hovered ? 1.55 : 0.85;

  return (
    <group
      position={[spec.position[0], 0.15, spec.position[2]]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectProject(project.id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Ground podium / plaza plinth */}
      <mesh position={[0, 0.2, 0]} receiveShadow>
        <boxGeometry args={[w + 1.2, 0.4, d + 1.2]} />
        <meshStandardMaterial color="#182238" roughness={0.6} metalness={0.3} />
      </mesh>

      {/* Main lower skyscraper shaft */}
      <mesh position={[0, lowerH / 2 + 0.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, lowerH, d]} />
        <meshStandardMaterial
          map={facadeTex}
          color={spec.primaryColor}
          metalness={0.72}
          roughness={0.22}
        />
      </mesh>

      {/* Upper architectural tier (varies silhouette by crownStyle) */}
      <mesh
        position={[0, lowerH + upperH / 2 + 0.4, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry
          args={
            spec.crownStyle === "stepped" || spec.crownStyle === "modular"
              ? [w * 0.78, upperH, d * 0.78]
              : [w * 0.9, upperH, d * 0.9]
          }
        />
        <meshStandardMaterial
          map={facadeTex}
          color={spec.primaryColor}
          metalness={0.76}
          roughness={0.18}
        />
      </mesh>

      {/* Setback Galactic Cornice & Corner Beacons */}
      <mesh position={[0, lowerH + 0.45, 0]}>
        <boxGeometry args={[w * 0.96, 0.28, d * 0.96]} />
        <meshStandardMaterial
          color={spec.accentColor}
          emissive={spec.emissiveColor}
          emissiveIntensity={activeBoost * 0.9}
        />
      </mesh>
      {[
        [-w * 0.44, -d * 0.44],
        [w * 0.44, -d * 0.44],
        [-w * 0.44, d * 0.44],
        [w * 0.44, d * 0.44],
      ].map(([bx, bz], idx) => (
        <mesh key={`sbeacon-${idx}`} position={[bx, lowerH + 0.95, bz]}>
          <cylinderGeometry args={[0.1, 0.16, 0.9, 6]} />
          <meshStandardMaterial
            color={spec.accentColor}
            emissive={spec.emissiveColor}
            emissiveIntensity={activeBoost}
          />
        </mesh>
      ))}

      {/* Twin Coruscant-Style Structural Buttress Ribs */}
      {[-1, 1].map((side) => (
        <mesh
          key={`buttress-${side}`}
          position={[side * (w / 2 + 0.28), lowerH * 0.36 + 0.4, 0]}
          castShadow
        >
          <boxGeometry args={[0.45, lowerH * 0.72, d * 0.34]} />
          <meshStandardMaterial color="#0f1b44" metalness={0.82} roughness={0.2} />
        </mesh>
      ))}

      {/* Glowing vertical architectural corner strips */}
      {[
        [-w / 2 - 0.04, -d / 2 - 0.04],
        [w / 2 + 0.04, -d / 2 - 0.04],
        [-w / 2 - 0.04, d / 2 + 0.04],
        [w / 2 + 0.04, d / 2 + 0.04],
      ].map(([cx, cz], idx) => (
        <mesh key={`strip-${idx}`} position={[cx, lowerH / 2 + 0.4, cz]}>
          <boxGeometry args={[0.16, lowerH, 0.16]} />
          <meshStandardMaterial
            color={spec.accentColor}
            emissive={spec.emissiveColor}
            emissiveIntensity={activeBoost}
          />
        </mesh>
      ))}

      {/* Crown variations */}
      {spec.crownStyle === "spire" && (
        <group position={[0, h + 0.4, 0]}>
          <mesh position={[0, 1.5, 0]} castShadow>
            <coneGeometry args={[w * 0.38, 3.0, 4]} />
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, 4.2, 0]}>
            <cylinderGeometry args={[0.08, 0.18, 4.8, 8]} />
            <meshStandardMaterial
              color={spec.accentColor}
              emissive={spec.emissiveColor}
              emissiveIntensity={1.6}
            />
          </mesh>
        </group>
      )}

      {spec.crownStyle === "stepped" && (
        <group position={[0, h + 0.4, 0]}>
          <mesh position={[0, 1.2, 0]} castShadow>
            <boxGeometry args={[w * 0.52, 2.4, d * 0.52]} />
            <meshStandardMaterial
              color={spec.primaryColor}
              metalness={0.75}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, 2.5, 0]}>
            <boxGeometry args={[w * 0.56, 0.25, d * 0.56]} />
            <meshStandardMaterial
              color={spec.accentColor}
              emissive={spec.emissiveColor}
              emissiveIntensity={1.4}
            />
          </mesh>
        </group>
      )}

      {spec.crownStyle === "beacon" && (
        <group position={[0, h + 0.4, 0]}>
          <mesh ref={crownSpinRef} position={[0, 1.6, 0]}>
            <octahedronGeometry args={[1.35, 0]} />
            <meshStandardMaterial
              color={spec.accentColor}
              emissive={spec.emissiveColor}
              emissiveIntensity={1.6}
              wireframe
            />
          </mesh>
        </group>
      )}

      {spec.crownStyle === "fins" && (
        <group position={[0, h + 0.4, 0]}>
          {[-2.4, -0.8, 0.8, 2.4].map((xOff, i) => (
            <mesh key={`fin-${i}`} position={[xOff, 1.35, 0]}>
              <boxGeometry args={[0.25, 2.7, d * 0.72]} />
              <meshStandardMaterial
                color={spec.accentColor}
                emissive={spec.emissiveColor}
                emissiveIntensity={1.1}
              />
            </mesh>
          ))}
        </group>
      )}

      {spec.crownStyle === "modular" && (
        <group position={[0, h + 0.4, 0]}>
          <mesh position={[-1.4, 1.0, -1.0]}>
            <boxGeometry args={[w * 0.42, 2.0, d * 0.42]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[1.4, 1.5, 1.0]}>
            <boxGeometry args={[w * 0.36, 3.0, d * 0.36]} />
            <meshStandardMaterial
              color={spec.accentColor}
              emissive={spec.emissiveColor}
              emissiveIntensity={0.85}
            />
          </mesh>
        </group>
      )}

      {spec.crownStyle === "sloped" && (
        <mesh position={[0, h + 1.2, 0]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[w * 0.82, 2.2, d * 0.72]} />
          <meshStandardMaterial
            color={spec.accentColor}
            emissive={spec.emissiveColor}
            emissiveIntensity={0.65}
            metalness={0.75}
            roughness={0.2}
          />
        </mesh>
      )}

      {/* Rooftop Navigation Antenna Mast */}
      <group position={[w * 0.24, h + 0.4, -d * 0.24]}>
        <mesh position={[0, 2.2, 0]}>
          <cylinderGeometry args={[0.05, 0.14, 4.4, 6]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 4.5, 0]}>
          <sphereGeometry args={[0.2, 8, 8]} />
          <meshStandardMaterial
            color={spec.accentColor}
            emissive={spec.emissiveColor}
            emissiveIntensity={1.6}
          />
        </mesh>
      </group>

      {/* Glowing glass entrance doorway */}
      <group position={doorOffset} rotation={[0, doorRotY, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.4, lobbyH - 0.6, 0.25]} />
          <meshStandardMaterial
            color="#e2e8f0"
            emissive={spec.emissiveColor}
            emissiveIntensity={activeBoost}
            roughness={0.15}
            metalness={0.4}
          />
        </mesh>
        {/* Entrance awning */}
        <mesh position={[0, lobbyH / 2 - 0.1, 0.9]}>
          <boxGeometry args={[4.4, 0.24, 1.8]} />
          <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.2} />
        </mesh>
      </group>

      {/* Large readable exterior project sign (primary facing + street-facing side) */}
      <mesh position={signOffset} rotation={[0, doorRotY, 0]}>
        <planeGeometry args={[w * 0.88, 2.2]} />
        <meshBasicMaterial map={signTex} />
      </mesh>
      {/* Secondary sign / District Icon Billboard facing South (+Z) */}
      {districtBillboardTex ? (
        <group position={[0, h * 0.48, d / 2 + 0.36]}>
          <mesh>
            <boxGeometry args={[w * 0.78, w * 0.78, 0.35]} />
            <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.2]}>
            <planeGeometry args={[w * 0.72, w * 0.72]} />
            <meshBasicMaterial map={districtBillboardTex} />
          </mesh>
        </group>
      ) : (
        <mesh position={[0, h * 0.72, d / 2 + 0.08]}>
          <planeGeometry args={[w * 0.78, 1.95]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      )}

      {/* Active/Hover ground beacon ring */}
      {(isActive || hovered) && (
        <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[w * 0.66, w * 0.74, 32]} />
          <meshBasicMaterial
            color={spec.emissiveColor}
            transparent
            opacity={isActive ? 0.9 : 0.55}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
}
