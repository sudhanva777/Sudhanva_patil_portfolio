"use client";

import { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";
import { getAsphaltTexture, getPlazaTileTexture } from "@/lib/proceduralTextures";

interface BlockPad {
  x: number;
  z: number;
  w: number;
  d: number;
}

const SIDEWALK_BLOCKS: BlockPad[] = [
  // Expansive Central Spawn Plaza + Education/Experience Wings
  { x: 0, z: 50, w: 102, d: 44 },
  // Row 1 Quadrants (Z: -23 to +17)
  { x: -32, z: -3, w: 42, d: 34 },
  { x: -88, z: -3, w: 46, d: 34 },
  { x: 32, z: -3, w: 42, d: 34 },
  { x: 88, z: -3, w: 46, d: 34 },
  // Row 2 Quadrants (Z: -75 to -33)
  { x: -32, z: -54, w: 42, d: 36 },
  { x: -88, z: -54, w: 46, d: 36 },
  { x: 32, z: -54, w: 42, d: 36 },
  { x: 88, z: -54, w: 46, d: 36 },
  // North Innovation & Research Quadrants (Z: -116 to -85)
  { x: -32, z: -101, w: 42, d: 28 },
  { x: -88, z: -101, w: 46, d: 28 },
  { x: 32, z: -101, w: 42, d: 28 },
  { x: 88, z: -101, w: 46, d: 28 },
];

export function RoadNetwork() {
  const dashRef = useRef<THREE.InstancedMesh>(null);
  const crosswalkRef = useRef<THREE.InstancedMesh>(null);

  const asphaltTex = useMemo(() => getAsphaltTexture(), []);
  const plazaTex = useMemo(() => getPlazaTileTexture(), []);

  const dashes = useMemo(() => {
    const pts: { x: number; z: number; rotY: number }[] = [];
    for (const ax of [0, -58, 58]) {
      for (let z = -108; z <= 18; z += 5.5) {
        if (Math.abs(z - 22) < 5.5 || Math.abs(z + 28) < 5.5 || Math.abs(z + 80) < 5.5)
          continue;
        pts.push({ x: ax, z, rotY: 0 });
      }
    }
    for (const az of [22, -28, -80]) {
      for (let x = -110; x <= 110; x += 5.5) {
        if (Math.abs(x) < 6.5 || Math.abs(x - 58) < 5.5 || Math.abs(x + 58) < 5.5)
          continue;
        pts.push({ x, z: az, rotY: Math.PI / 2 });
      }
    }
    return pts;
  }, []);

  const crosswalks = useMemo(() => {
    const stripes: { x: number; z: number; rotY: number }[] = [];
    const intersections: [number, number][] = [
      [0, 22],
      [0, -28],
      [0, -80],
      [-58, 22],
      [-58, -28],
      [-58, -80],
      [58, 22],
      [58, -28],
      [58, -80],
    ];
    for (const [ix, iz] of intersections) {
      for (let s = -4.0; s <= 4.0; s += 1.35) {
        stripes.push({ x: ix + s, z: iz + 6.4, rotY: 0 });
        stripes.push({ x: ix + s, z: iz - 6.4, rotY: 0 });
      }
    }
    return stripes;
  }, []);

  useEffect(() => {
    const dMesh = dashRef.current;
    if (dMesh) {
      const dummy = new THREE.Object3D();
      dashes.forEach((d, i) => {
        dummy.position.set(d.x, 0.03, d.z);
        dummy.rotation.set(0, d.rotY, 0);
        dummy.updateMatrix();
        dMesh.setMatrixAt(i, dummy.matrix);
      });
      dMesh.instanceMatrix.needsUpdate = true;
    }

    const cMesh = crosswalkRef.current;
    if (cMesh) {
      const dummy = new THREE.Object3D();
      crosswalks.forEach((c, i) => {
        dummy.position.set(c.x, 0.03, c.z);
        dummy.rotation.set(0, c.rotY, 0);
        dummy.updateMatrix();
        cMesh.setMatrixAt(i, dummy.matrix);
      });
      cMesh.instanceMatrix.needsUpdate = true;
    }
  }, [dashes, crosswalks]);

  return (
    <group>
      {/* Expansive Base Terrain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -30]} receiveShadow>
        <planeGeometry args={[420, 420]} />
        <meshStandardMaterial color={CITY_THEME.ground.baseTerrain} roughness={0.92} />
      </mesh>

      {/* Wide Multi-Lane Asphalt Roads */}
      {/* Central Grand Boulevard (12m wide) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -46]} receiveShadow>
        <planeGeometry args={[12.5, 138]} />
        <meshStandardMaterial map={asphaltTex} roughness={0.75} metalness={0.18} />
      </mesh>
      {/* West & East Avenues (10.5m wide) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-58, 0.01, -46]} receiveShadow>
        <planeGeometry args={[10.5, 138]} />
        <meshStandardMaterial map={asphaltTex} roughness={0.75} metalness={0.18} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[58, 0.01, -46]} receiveShadow>
        <planeGeometry args={[10.5, 138]} />
        <meshStandardMaterial map={asphaltTex} roughness={0.75} metalness={0.18} />
      </mesh>
      {/* Horizontal Cross Avenues */}
      {[22, -28, -80].map((z) => (
        <mesh
          key={`road-z-${z}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.015, z]}
          receiveShadow
        >
          <planeGeometry args={[230, 10.5]} />
          <meshStandardMaterial map={asphaltTex} roughness={0.75} metalness={0.18} />
        </mesh>
      ))}

      {/* Glossy Reflective Violet-Slate Sidewalks & Plazas */}
      {SIDEWALK_BLOCKS.map((b, idx) => (
        <mesh
          key={`block-${idx}`}
          position={[b.x, 0.075, b.z]}
          receiveShadow
        >
          <boxGeometry args={[b.w, 0.15, b.d]} />
          <meshStandardMaterial
            map={plazaTex}
            color="#d8deff"
            roughness={0.22}
            metalness={0.48}
          />
        </mesh>
      ))}

      {/* Central Skydeck Entry Promenade Pad */}
      <mesh position={[0, 0.075, -96]} receiveShadow>
        <boxGeometry args={[16, 0.15, 22]} />
        <meshStandardMaterial
          map={plazaTex}
          color="#d8deff"
          roughness={0.22}
          metalness={0.48}
        />
      </mesh>

      {/* Inlaid Rose-Pink & Cyan Boulevard Floor Lines (inspired by reference reflection grid!) */}
      {[-6.35, 6.35].map((x) => (
        <mesh key={`blvd-edge-${x}`} position={[x, 0.05, -46]}>
          <boxGeometry args={[0.16, 0.04, 134]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.cyan}
            emissive={CITY_THEME.accents.cyan}
            emissiveIntensity={0.85}
          />
        </mesh>
      ))}
      {[-15.5, 15.5].map((x) => (
        <mesh key={`plaza-pink-${x}`} position={[x, 0.16, 51]}>
          <boxGeometry args={[0.14, 0.03, 40]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.rosePink}
            emissive={CITY_THEME.accents.rosePink}
            emissiveIntensity={1.15}
          />
        </mesh>
      ))}
      {[34, 67].map((z) => (
        <mesh key={`plaza-pink-z-${z}`} position={[0, 0.16, z]}>
          <boxGeometry args={[31, 0.03, 0.14]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.rosePink}
            emissive={CITY_THEME.accents.rosePink}
            emissiveIntensity={1.15}
          />
        </mesh>
      ))}

      {/* Elevated Futuristic Highway Overpass Bridge (Y = 12.5m along Z = -44) */}
      <group position={[0, 12.5, -44]}>
        <mesh receiveShadow castShadow>
          <boxGeometry args={[224, 0.85, 8.8]} />
          <meshStandardMaterial color="#18275c" metalness={0.6} roughness={0.3} />
        </mesh>
        {/* Glowing Bridge Side Rails */}
        {[-4.3, 4.3].map((zRail, idx) => (
          <mesh key={`rail-${idx}`} position={[0, 0.72, zRail]}>
            <boxGeometry args={[224, 0.3, 0.18]} />
            <meshStandardMaterial
              color={CITY_THEME.accents.rosePink}
              emissive={CITY_THEME.accents.rosePink}
              emissiveIntensity={1.0}
            />
          </mesh>
        ))}
        {/* Support Piers seated cleanly on park medians */}
        {[-72, -48, -16, 16, 48, 72].map((px) => (
          <mesh key={`pier-${px}`} position={[px, -6.3, 0]} castShadow>
            <boxGeometry args={[1.6, 12.2, 2.2]} />
            <meshStandardMaterial color="#111e4a" metalness={0.65} roughness={0.35} />
          </mesh>
        ))}
      </group>

      {/* Instanced Dashed Lane Dividers */}
      <instancedMesh ref={dashRef} args={[undefined, undefined, dashes.length]}>
        <boxGeometry args={[0.24, 0.02, 2.2]} />
        <meshStandardMaterial
          color="#bae6fd"
          emissive="#38bdf8"
          emissiveIntensity={0.3}
        />
      </instancedMesh>

      {/* Instanced Crosswalks */}
      <instancedMesh
        ref={crosswalkRef}
        args={[undefined, undefined, crosswalks.length]}
      >
        <boxGeometry args={[0.7, 0.02, 2.4]} />
        <meshStandardMaterial color="#e0f2fe" roughness={0.5} />
      </instancedMesh>
    </group>
  );
}
