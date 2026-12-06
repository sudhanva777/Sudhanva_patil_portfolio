"use client";

import { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import { getAsphaltTexture, getPlazaTileTexture } from "@/lib/proceduralTextures";

interface BlockPad {
  x: number;
  z: number;
  w: number;
  d: number;
}

const SIDEWALK_BLOCKS: BlockPad[] = [
  // Spawn Plaza (wide ceremonial plaza + flanking Education & Experience wings)
  { x: 0, z: 32, w: 68, d: 24 },
  // Inner & Outer Blocks Row 1 (Z: -14.5 to +10.5)
  { x: -18, z: -2, w: 20, d: 21 },
  { x: -50, z: -2, w: 28, d: 21 },
  { x: 18, z: -2, w: 20, d: 21 },
  { x: 50, z: -2, w: 28, d: 21 },
  // Inner & Outer Blocks Row 2 (Z: -44.5 to -21.5)
  { x: -18, z: -33, w: 20, d: 21 },
  { x: -50, z: -33, w: 28, d: 21 },
  { x: 18, z: -33, w: 20, d: 21 },
  { x: 50, z: -33, w: 28, d: 21 },
  // North Innovation & Research Blocks (Z: -68 to -51.5)
  { x: -18, z: -60, w: 20, d: 15 },
  { x: -50, z: -60, w: 28, d: 15 },
  { x: 18, z: -60, w: 20, d: 15 },
  { x: 50, z: -60, w: 28, d: 15 },
];

export function RoadNetwork() {
  const dashRef = useRef<THREE.InstancedMesh>(null);
  const crosswalkRef = useRef<THREE.InstancedMesh>(null);

  const asphaltTex = useMemo(() => getAsphaltTexture(), []);
  const plazaTex = useMemo(() => getPlazaTileTexture(), []);

  const dashes = useMemo(() => {
    const pts: { x: number; z: number; rotY: number }[] = [];
    // Central Blvd Z: -62 to 18
    for (let z = -60; z <= 18; z += 4.5) {
      if (Math.abs(z - 14) < 3.5 || Math.abs(z + 18) < 3.5 || Math.abs(z + 48) < 3.5)
        continue;
      pts.push({ x: 0, z, rotY: 0 });
    }
    // West & East Avenues
    for (const ax of [-32, 32]) {
      for (let z = -60; z <= 18; z += 4.5) {
        if (Math.abs(z - 14) < 3.5 || Math.abs(z + 18) < 3.5 || Math.abs(z + 48) < 3.5)
          continue;
        pts.push({ x: ax, z, rotY: 0 });
      }
    }
    // Horizontal cross avenues
    for (const az of [14, -18, -48]) {
      for (let x = -62; x <= 62; x += 4.5) {
        if (Math.abs(x) < 4 || Math.abs(x - 32) < 4 || Math.abs(x + 32) < 4)
          continue;
        pts.push({ x, z: az, rotY: Math.PI / 2 });
      }
    }
    return pts;
  }, []);

  const crosswalks = useMemo(() => {
    const stripes: { x: number; z: number; rotY: number }[] = [];
    const intersections: [number, number][] = [
      [0, 14],
      [0, -18],
      [0, -48],
      [-32, 14],
      [-32, -18],
      [-32, -48],
      [32, 14],
      [32, -18],
      [32, -48],
    ];
    for (const [ix, iz] of intersections) {
      for (let s = -2.2; s <= 2.2; s += 1.1) {
        stripes.push({ x: ix + s, z: iz + 4.4, rotY: 0 });
        stripes.push({ x: ix + s, z: iz - 4.4, rotY: 0 });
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
      {/* Base terrain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -12]} receiveShadow>
        <planeGeometry args={[280, 280]} />
        <meshStandardMaterial color="#0f1729" roughness={0.95} metalness={0.05} />
      </mesh>

      {/* Asphalt road network */}
      {/* Central Blvd */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -22]} receiveShadow>
        <planeGeometry args={[8.5, 86]} />
        <meshStandardMaterial map={asphaltTex} roughness={0.88} metalness={0.08} />
      </mesh>
      {/* West & East Avenues */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-32, 0.01, -22]} receiveShadow>
        <planeGeometry args={[7.5, 86]} />
        <meshStandardMaterial map={asphaltTex} roughness={0.88} metalness={0.08} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[32, 0.01, -22]} receiveShadow>
        <planeGeometry args={[7.5, 86]} />
        <meshStandardMaterial map={asphaltTex} roughness={0.88} metalness={0.08} />
      </mesh>
      {/* Horizontal Cross Avenues */}
      {[14, -18, -48].map((z) => (
        <mesh
          key={`road-z-${z}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.015, z]}
          receiveShadow
        >
          <planeGeometry args={[136, 7.5]} />
          <meshStandardMaterial map={asphaltTex} roughness={0.88} metalness={0.08} />
        </mesh>
      ))}

      {/* Raised district sidewalk platforms */}
      {SIDEWALK_BLOCKS.map((b, idx) => (
        <mesh
          key={`block-${idx}`}
          position={[b.x, 0.075, b.z]}
          receiveShadow
        >
          <boxGeometry args={[b.w, 0.15, b.d]} />
          <meshStandardMaterial
            map={plazaTex}
            color="#d8e1f0"
            roughness={0.78}
            metalness={0.12}
          />
        </mesh>
      ))}

      {/* Central pedestrian crossing bridge from Central Blvd to Contact Ramp */}
      <mesh position={[0, 0.075, -58]} receiveShadow>
        <boxGeometry args={[11, 0.15, 11]} />
        <meshStandardMaterial map={plazaTex} color="#cbd5e1" roughness={0.75} />
      </mesh>

      {/* Glowing edge trim along Central Blvd */}
      {[-4.25, 4.25].map((x) => (
        <mesh key={`trim-${x}`} position={[x, 0.04, -22]}>
          <boxGeometry args={[0.12, 0.04, 82]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={0.65}
          />
        </mesh>
      ))}

      {/* Instanced dashed lane dividers */}
      <instancedMesh ref={dashRef} args={[undefined, undefined, dashes.length]}>
        <boxGeometry args={[0.2, 0.02, 1.8]} />
        <meshStandardMaterial
          color="#94a3b8"
          emissive="#64748b"
          emissiveIntensity={0.25}
        />
      </instancedMesh>

      {/* Instanced crosswalk bars */}
      <instancedMesh
        ref={crosswalkRef}
        args={[undefined, undefined, crosswalks.length]}
      >
        <boxGeometry args={[0.55, 0.02, 1.9]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.6} />
      </instancedMesh>
    </group>
  );
}
