"use client";

import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getBannerFlagTexture } from "@/lib/proceduralTextures";

interface VehicleSpec {
  axis: "x" | "z";
  laneCoord: number;
  min: number;
  max: number;
  speed: number;
  dir: 1 | -1;
  color: string;
  phase: number;
}

const CITY_VEHICLES: VehicleSpec[] = [
  { axis: "x", laneCoord: 15.6, min: -60, max: 60, speed: 9.5, dir: 1, color: "#38bdf8", phase: 0.1 },
  { axis: "x", laneCoord: 12.4, min: -60, max: 60, speed: 8.8, dir: -1, color: "#818cf8", phase: 0.55 },
  { axis: "x", laneCoord: -16.4, min: -60, max: 60, speed: 10.2, dir: 1, color: "#f59e0b", phase: 0.3 },
  { axis: "x", laneCoord: -46.4, min: -60, max: 60, speed: 9.0, dir: -1, color: "#14b8a6", phase: 0.72 },
  { axis: "z", laneCoord: -33.6, min: -60, max: 18, speed: 8.5, dir: 1, color: "#a78bfa", phase: 0.2 },
  { axis: "z", laneCoord: 33.6, min: -60, max: 18, speed: 9.2, dir: -1, color: "#38bdf8", phase: 0.65 },
];

export function StreetProps() {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const foliageLowerRef = useRef<THREE.InstancedMesh>(null);
  const foliageUpperRef = useRef<THREE.InstancedMesh>(null);
  const poleRef = useRef<THREE.InstancedMesh>(null);
  const lanternCapRef = useRef<THREE.InstancedMesh>(null);
  const lanternGlowRef = useRef<THREE.InstancedMesh>(null);
  const benchRef = useRef<THREE.InstancedMesh>(null);
  const vehicleRefs = useRef<(THREE.Group | null)[]>([]);

  const bannerTex = useMemo(() => getBannerFlagTexture("#38bdf8"), []);

  const trees = useMemo(() => {
    const coords: [number, number, number][] = [
      // Flanking Spawn Plaza & Fountain Terrace
      [-11.5, 0.15, 38],
      [11.5, 0.15, 38],
      [-13.5, 0.15, 23],
      [13.5, 0.15, 23],
      [-31, 0.15, 23],
      [31, 0.15, 23],
      [-31, 0.15, 38],
      [31, 0.15, 38],
      // Avenue borders (kept well clear of roads and doorways)
      [-8.8, 0.15, 7],
      [8.8, 0.15, 7],
      [-8.8, 0.15, -11],
      [8.8, 0.15, -11],
      [-8.8, 0.15, -24],
      [8.8, 0.15, -24],
      [-8.8, 0.15, -41],
      [8.8, 0.15, -41],
      [-8.8, 0.15, -55],
      [8.8, 0.15, -65],
      // West & East Avenues
      [-37.5, 0.15, 7],
      [-37.5, 0.15, -11],
      [-37.5, 0.15, -24],
      [-37.5, 0.15, -41],
      [37.5, 0.15, 7],
      [37.5, 0.15, -11],
      [37.5, 0.15, -24],
      [37.5, 0.15, -41],
      [26, 0.15, -54],
      [26, 0.15, -65],
      [-26, 0.15, -54],
    ];
    return coords;
  }, []);

  const lamps = useMemo(() => {
    const items: { x: number; z: number; rotY: number }[] = [];
    // Spawn plaza lantern posts
    items.push({ x: -8.5, z: 36, rotY: Math.PI / 2 });
    items.push({ x: 8.5, z: 36, rotY: -Math.PI / 2 });
    items.push({ x: -8.5, z: 29, rotY: Math.PI / 2 });
    items.push({ x: 8.5, z: 29, rotY: -Math.PI / 2 });
    const zPositions = [20, 5, -9, -23, -39, -54];
    for (const z of zPositions) {
      items.push({ x: -5.2, z, rotY: Math.PI / 2 });
      items.push({ x: 5.2, z, rotY: -Math.PI / 2 });
    }
    for (const z of [5, -10, -24, -40]) {
      items.push({ x: -27.2, z, rotY: -Math.PI / 2 });
      items.push({ x: 27.2, z, rotY: Math.PI / 2 });
    }
    return items;
  }, []);

  const benches = useMemo(() => {
    return [
      { x: -11.5, z: 33, rotY: Math.PI / 2 },
      { x: 11.5, z: 33, rotY: -Math.PI / 2 },
      { x: -10.5, z: -12, rotY: Math.PI / 2 },
      { x: 10.5, z: -12, rotY: -Math.PI / 2 },
      { x: -10.5, z: -42, rotY: Math.PI / 2 },
      { x: 10.5, z: -42, rotY: -Math.PI / 2 },
    ];
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();

    if (trunkRef.current && foliageLowerRef.current && foliageUpperRef.current) {
      trees.forEach(([x, y, z], i) => {
        const scale = 0.92 + ((i * 13) % 32) / 100;
        dummy.position.set(x, y + 0.95 * scale, z);
        dummy.rotation.set(0, (i * 0.7) % Math.PI, 0);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        trunkRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x, y + 2.35 * scale, z);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        foliageLowerRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x, y + 3.45 * scale, z);
        dummy.scale.set(scale * 0.72, scale * 0.72, scale * 0.72);
        dummy.updateMatrix();
        foliageUpperRef.current!.setMatrixAt(i, dummy.matrix);
      });
      trunkRef.current.instanceMatrix.needsUpdate = true;
      foliageLowerRef.current.instanceMatrix.needsUpdate = true;
      foliageUpperRef.current.instanceMatrix.needsUpdate = true;
    }

    if (poleRef.current && lanternCapRef.current && lanternGlowRef.current) {
      lamps.forEach((l, i) => {
        dummy.position.set(l.x, 2.35, l.z);
        dummy.rotation.set(0, l.rotY, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        poleRef.current!.setMatrixAt(i, dummy.matrix);

        // Classic Roblox square lantern cap + glowing warm box
        dummy.position.set(l.x, 5.15, l.z);
        dummy.updateMatrix();
        lanternCapRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(l.x, 4.75, l.z);
        dummy.updateMatrix();
        lanternGlowRef.current!.setMatrixAt(i, dummy.matrix);
      });
      poleRef.current.instanceMatrix.needsUpdate = true;
      lanternCapRef.current.instanceMatrix.needsUpdate = true;
      lanternGlowRef.current.instanceMatrix.needsUpdate = true;
    }

    if (benchRef.current) {
      benches.forEach((b, i) => {
        dummy.position.set(b.x, 0.42, b.z);
        dummy.rotation.set(0, b.rotY, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        benchRef.current!.setMatrixAt(i, dummy.matrix);
      });
      benchRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [trees, lamps, benches]);

  // Animate low-poly Roblox city vehicles along outer avenues
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    CITY_VEHICLES.forEach((v, idx) => {
      const grp = vehicleRefs.current[idx];
      if (!grp) return;
      const span = v.max - v.min;
      const travel = ((t * v.speed + v.phase * span) % span);
      const coord = v.dir === 1 ? v.min + travel : v.max - travel;
      if (v.axis === "x") {
        grp.position.set(coord, 0.45, v.laneCoord);
        grp.rotation.y = v.dir === 1 ? Math.PI / 2 : -Math.PI / 2;
      } else {
        grp.position.set(v.laneCoord, 0.45, coord);
        grp.rotation.y = v.dir === 1 ? 0 : Math.PI;
      }
    });
  });

  return (
    <group>
      {/* Stylized Roblox blocky trees */}
      <instancedMesh
        ref={trunkRef}
        args={[undefined, undefined, trees.length]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.45, 1.9, 0.45]} />
        <meshStandardMaterial color="#5c3d2e" roughness={0.9} />
      </instancedMesh>

      <instancedMesh
        ref={foliageLowerRef}
        args={[undefined, undefined, trees.length]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[2.1, 1.55, 2.1]} />
        <meshStandardMaterial color="#15803d" roughness={0.72} />
      </instancedMesh>

      <instancedMesh
        ref={foliageUpperRef}
        args={[undefined, undefined, trees.length]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[1.75, 1.3, 1.75]} />
        <meshStandardMaterial color="#22c55e" roughness={0.68} />
      </instancedMesh>

      {/* Roblox-style Lantern Streetlights */}
      <instancedMesh
        ref={poleRef}
        args={[undefined, undefined, lamps.length]}
        castShadow
      >
        <boxGeometry args={[0.24, 4.7, 0.24]} />
        <meshStandardMaterial color="#1e293b" metalness={0.65} roughness={0.35} />
      </instancedMesh>

      <instancedMesh
        ref={lanternCapRef}
        args={[undefined, undefined, lamps.length]}
      >
        <boxGeometry args={[0.72, 0.18, 0.72]} />
        <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.3} />
      </instancedMesh>

      <instancedMesh
        ref={lanternGlowRef}
        args={[undefined, undefined, lamps.length]}
      >
        <boxGeometry args={[0.52, 0.62, 0.52]} />
        <meshStandardMaterial
          color="#fef08a"
          emissive="#f59e0b"
          emissiveIntensity={2.1}
        />
      </instancedMesh>

      {/* Vertical "S" Dev City Plaza Banners */}
      {[
        [-8.5, 32.5],
        [8.5, 32.5],
        [-8.5, 23.0],
        [8.5, 23.0],
      ].map(([bx, bz], i) => (
        <group key={`banner-${i}`} position={[bx, 0.15, bz]}>
          <mesh position={[0, 2.8, 0]} castShadow>
            <boxGeometry args={[0.18, 5.6, 0.18]} />
            <meshStandardMaterial color="#334155" metalness={0.7} />
          </mesh>
          <mesh position={[0, 3.6, 0.12]}>
            <planeGeometry args={[1.15, 2.3]} />
            <meshBasicMaterial map={bannerTex} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}

      {/* Park & avenue benches */}
      <instancedMesh
        ref={benchRef}
        args={[undefined, undefined, benches.length]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[2.2, 0.45, 0.72]} />
        <meshStandardMaterial color="#475569" roughness={0.6} metalness={0.3} />
      </instancedMesh>

      {/* Stylized Low-Poly Roblox Vehicles Cruising City Avenues */}
      {CITY_VEHICLES.map((v, idx) => (
        <group
          key={`veh-${idx}`}
          ref={(el) => {
            vehicleRefs.current[idx] = el;
          }}
        >
          {/* Chassis */}
          <mesh position={[0, 0.15, 0]} castShadow>
            <boxGeometry args={[1.65, 0.6, 3.3]} />
            <meshStandardMaterial color={v.color} metalness={0.45} roughness={0.35} />
          </mesh>
          {/* Cabin */}
          <mesh position={[0, 0.65, -0.15]} castShadow>
            <boxGeometry args={[1.38, 0.55, 1.75]} />
            <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.2} />
          </mesh>
          {/* Headlights */}
          <mesh position={[-0.5, 0.15, 1.66]}>
            <boxGeometry args={[0.32, 0.16, 0.05]} />
            <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={2.2} />
          </mesh>
          <mesh position={[0.5, 0.15, 1.66]}>
            <boxGeometry args={[0.32, 0.16, 0.05]} />
            <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={2.2} />
          </mesh>
          {/* Taillights */}
          <mesh position={[-0.5, 0.15, -1.66]}>
            <boxGeometry args={[0.32, 0.16, 0.05]} />
            <meshStandardMaterial color="#fb7185" emissive="#f43f5e" emissiveIntensity={1.8} />
          </mesh>
          <mesh position={[0.5, 0.15, -1.66]}>
            <boxGeometry args={[0.32, 0.16, 0.05]} />
            <meshStandardMaterial color="#fb7185" emissive="#f43f5e" emissiveIntensity={1.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
