"use client";

import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BUS_STOPS } from "@/lib/cityData";
import { CITY_THEME } from "@/lib/cityTheme";
import { getBannerFlagTexture, getSignageTexture } from "@/lib/proceduralTextures";

export function StreetProps() {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const foliageLowerRef = useRef<THREE.InstancedMesh>(null);
  const foliageUpperRef = useRef<THREE.InstancedMesh>(null);
  const poleRef = useRef<THREE.InstancedMesh>(null);
  const lanternCapRef = useRef<THREE.InstancedMesh>(null);
  const lanternGlowRef = useRef<THREE.InstancedMesh>(null);
  const benchRef = useRef<THREE.InstancedMesh>(null);
  const planterRef = useRef<THREE.InstancedMesh>(null);
  const hedgeRef = useRef<THREE.InstancedMesh>(null);
  const scooterRef = useRef<THREE.InstancedMesh>(null);
  const firefliesRef = useRef<THREE.Points>(null);

  const bannerTex = useMemo(() => getBannerFlagTexture(CITY_THEME.accents.cyan), []);
  const mapTotemTex = useMemo(
    () => getSignageTexture("CITY MAP", "Explore 8 Districts", CITY_THEME.accents.cyan),
    []
  );

  // Spacious park trees & avenue foliage well clear of roads and doorways
  const trees = useMemo(() => {
    const coords: [number, number, number][] = [
      // Spawn Plaza Park Perimeter
      [-22, 0.15, 65],
      [22, 0.15, 65],
      [-24, 0.15, 36],
      [24, 0.15, 36],
      [-48, 0.15, 38],
      [48, 0.15, 38],
      [-48, 0.15, 66],
      [48, 0.15, 66],
      // Park Buffers along Central & Side Avenues
      [-14, 0.15, 11],
      [14, 0.15, 11],
      [-14, 0.15, -17],
      [14, 0.15, -17],
      [-14, 0.15, -39],
      [14, 0.15, -39],
      [-14, 0.15, -70],
      [14, 0.15, -70],
      [-14, 0.15, -94],
      [14, 0.15, -94],
      // Outer Parks
      [-68, 0.15, 11],
      [-68, 0.15, -17],
      [-68, 0.15, -38],
      [-68, 0.15, -70],
      [68, 0.15, 11],
      [68, 0.15, -17],
      [68, 0.15, -38],
      [68, 0.15, -70],
      [46, 0.15, -94],
      [-46, 0.15, -94],
    ];
    return coords;
  }, []);

  const lamps = useMemo(() => {
    const items: { x: number; z: number }[] = [
      { x: -12, z: 62 },
      { x: 12, z: 62 },
      { x: -12, z: 48 },
      { x: 12, z: 48 },
      { x: -12, z: 34 },
      { x: 12, z: 34 },
    ];
    for (const z of [14, -4, -20, -37, -64, -90]) {
      items.push({ x: -7.8, z });
      items.push({ x: 7.8, z });
    }
    for (const z of [14, -14, -38, -68]) {
      items.push({ x: -51.5, z });
      items.push({ x: 51.5, z });
    }
    return items;
  }, []);

  const benches = useMemo(
    () => [
      { x: -18.5, z: 50, rotY: Math.PI / 2 },
      { x: 18.5, z: 50, rotY: -Math.PI / 2 },
      { x: -18.5, z: 38, rotY: Math.PI / 2 },
      { x: 18.5, z: 38, rotY: -Math.PI / 2 },
      { x: -16, z: -12, rotY: Math.PI / 2 },
      { x: 16, z: -12, rotY: -Math.PI / 2 },
      { x: -16, z: -64, rotY: Math.PI / 2 },
      { x: 16, z: -64, rotY: -Math.PI / 2 },
    ],
    []
  );

  const hedges = useMemo<[number, number, number][]>(
    () => [
      [-15.5, 0.15, 60],
      [15.5, 0.15, 60],
      [-15.5, 0.15, 48],
      [15.5, 0.15, 48],
      [-15.5, 0.15, 36],
      [15.5, 0.15, 36],
      [-10.2, 0.15, 10],
      [10.2, 0.15, 10],
      [-10.2, 0.15, -16],
      [10.2, 0.15, -16],
      [-10.2, 0.15, -40],
      [10.2, 0.15, -40],
      [-10.2, 0.15, -66],
      [10.2, 0.15, -66],
    ],
    []
  );

  const scooterDocks = useMemo<[number, number, number][]>(
    () => [
      [-10.8, 0.15, 58],
      [10.8, 0.15, 58],
      [-51.0, 0.15, -15],
      [51.0, 0.15, -65],
    ],
    []
  );

  const fireflyPositions = useMemo(() => {
    const count = 160;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = -55 + ((i * 29) % 110);
      arr[i * 3 + 1] = 1.2 + ((i * 17) % 70) / 10;
      arr[i * 3 + 2] = -95 + ((i * 41) % 165);
    }
    return arr;
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();

    if (trunkRef.current && foliageLowerRef.current && foliageUpperRef.current) {
      trees.forEach(([x, y, z], i) => {
        const scale = 0.95 + ((i * 13) % 30) / 100;
        dummy.position.set(x, y + 1.0 * scale, z);
        dummy.rotation.set(0, (i * 0.7) % Math.PI, 0);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        trunkRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x, y + 2.45 * scale, z);
        dummy.updateMatrix();
        foliageLowerRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x, y + 3.6 * scale, z);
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
        dummy.position.set(l.x, 2.5, l.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        poleRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(l.x, 5.4, l.z);
        dummy.updateMatrix();
        lanternCapRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(l.x, 4.95, l.z);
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

    if (planterRef.current && hedgeRef.current) {
      hedges.forEach(([x, y, z], i) => {
        dummy.position.set(x, y + 0.25, z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        planterRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x, y + 0.65, z);
        dummy.updateMatrix();
        hedgeRef.current!.setMatrixAt(i, dummy.matrix);
      });
      planterRef.current.instanceMatrix.needsUpdate = true;
      hedgeRef.current.instanceMatrix.needsUpdate = true;
    }

    if (scooterRef.current) {
      scooterDocks.forEach(([x, y, z], i) => {
        dummy.position.set(x, y + 0.42, z);
        dummy.rotation.set(0, Math.PI / 2, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        scooterRef.current!.setMatrixAt(i, dummy.matrix);
      });
      scooterRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [trees, lamps, benches, hedges, scooterDocks]);

  useFrame(({ clock }) => {
    if (firefliesRef.current) {
      firefliesRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.9) * 0.45;
    }
  });

  return (
    <group>
      {/* Stylized Roblox Blocky Trees */}
      <instancedMesh
        ref={trunkRef}
        args={[undefined, undefined, trees.length]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.48, 2.0, 0.48]} />
        <meshStandardMaterial color="#4a3135" roughness={0.9} />
      </instancedMesh>

      <instancedMesh
        ref={foliageLowerRef}
        args={[undefined, undefined, trees.length]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[2.2, 1.6, 2.2]} />
        <meshStandardMaterial color="#0f766e" roughness={0.72} />
      </instancedMesh>

      <instancedMesh
        ref={foliageUpperRef}
        args={[undefined, undefined, trees.length]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[1.8, 1.35, 1.8]} />
        <meshStandardMaterial color="#14b8a6" roughness={0.68} />
      </instancedMesh>

      {/* Roblox Warm Lantern Streetlights */}
      <instancedMesh ref={poleRef} args={[undefined, undefined, lamps.length]} castShadow>
        <boxGeometry args={[0.24, 5.0, 0.24]} />
        <meshStandardMaterial color="#162354" metalness={0.65} roughness={0.35} />
      </instancedMesh>

      <instancedMesh ref={lanternCapRef} args={[undefined, undefined, lamps.length]}>
        <boxGeometry args={[0.74, 0.2, 0.74]} />
        <meshStandardMaterial color="#0b1436" metalness={0.7} roughness={0.3} />
      </instancedMesh>

      <instancedMesh ref={lanternGlowRef} args={[undefined, undefined, lamps.length]}>
        <boxGeometry args={[0.52, 0.64, 0.52]} />
        <meshStandardMaterial
          color="#fed7aa"
          emissive={CITY_THEME.accents.coralAmber}
          emissiveIntensity={2.0}
        />
      </instancedMesh>

      {/* Vertical "S" Dev City Plaza Banners */}
      {[
        [-12, 55],
        [12, 55],
        [-12, 41],
        [12, 41],
      ].map(([bx, bz], i) => (
        <group key={`banner-${i}`} position={[bx, 0.15, bz]}>
          <mesh position={[0, 3.0, 0]} castShadow>
            <boxGeometry args={[0.18, 6.0, 0.18]} />
            <meshStandardMaterial color="#273c7a" metalness={0.7} />
          </mesh>
          <mesh position={[0, 3.8, 0.12]}>
            <planeGeometry args={[1.25, 2.5]} />
            <meshBasicMaterial map={bannerTex} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}

      {/* Park & Plaza Benches */}
      <instancedMesh
        ref={benchRef}
        args={[undefined, undefined, benches.length]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[2.3, 0.45, 0.75]} />
        <meshStandardMaterial color="#2e3f7f" roughness={0.55} metalness={0.3} />
      </instancedMesh>

      {/* Futuristic Public Transit Bus Stop Shelters */}
      {BUS_STOPS.map((stop) => (
        <group key={stop.id} position={stop.position} rotation={[0, stop.rotY, 0]}>
          {/* Base pad */}
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[5.4, 0.16, 2.2]} />
            <meshStandardMaterial color="#18275c" roughness={0.5} />
          </mesh>
          {/* Back glass wall */}
          <mesh position={[0, 1.5, -0.85]}>
            <boxGeometry args={[4.8, 2.6, 0.12]} />
            <meshStandardMaterial
              color="#38bdf8"
              transparent
              opacity={0.32}
              metalness={0.6}
            />
          </mesh>
          {/* Canopy roof */}
          <mesh position={[0, 2.85, 0]} castShadow>
            <boxGeometry args={[5.2, 0.22, 2.1]} />
            <meshStandardMaterial color="#0f1b47" metalness={0.7} />
          </mesh>
          {/* Glowing cyan transit strip */}
          <mesh position={[0, 2.85, 1.08]}>
            <boxGeometry args={[5.0, 0.12, 0.06]} />
            <meshStandardMaterial
              color={CITY_THEME.accents.cyan}
              emissive={CITY_THEME.accents.cyan}
              emissiveIntensity={1.4}
            />
          </mesh>
          {/* Shelter bench */}
          <mesh position={[0, 0.52, -0.3]}>
            <boxGeometry args={[3.2, 0.32, 0.55]} />
            <meshStandardMaterial color="#3b4d8f" />
          </mesh>
        </group>
      ))}

      {/* Avenue Planter Hedgerows */}
      <instancedMesh ref={planterRef} args={[undefined, undefined, hedges.length]}>
        <boxGeometry args={[1.4, 0.5, 2.8]} />
        <meshStandardMaterial color="#18275c" roughness={0.55} />
      </instancedMesh>
      <instancedMesh ref={hedgeRef} args={[undefined, undefined, hedges.length]}>
        <boxGeometry args={[1.15, 0.55, 2.5]} />
        <meshStandardMaterial color="#14b8a6" roughness={0.7} />
      </instancedMesh>

      {/* City E-Scooter / Micromobility Docks */}
      <instancedMesh ref={scooterRef} args={[undefined, undefined, scooterDocks.length]}>
        <boxGeometry args={[2.2, 0.85, 0.65]} />
        <meshStandardMaterial
          color="#162861"
          emissive={CITY_THEME.accents.cyan}
          emissiveIntensity={0.45}
        />
      </instancedMesh>

      {/* City Wayfinding Map Totems at Primary Crosswalks */}
      {[
        [-10.4, 0.15, 29],
        [10.4, 0.15, 29],
        [-10.4, 0.15, -21],
        [10.4, 0.15, -21],
      ].map(([tx, ty, tz], idx) => (
        <group key={`totem-${idx}`} position={[tx, ty, tz]}>
          <mesh position={[0, 1.5, 0]} castShadow>
            <boxGeometry args={[1.4, 3.0, 0.35]} />
            <meshStandardMaterial color="#0b1436" metalness={0.7} />
          </mesh>
          <mesh position={[0, 1.9, 0.19]}>
            <planeGeometry args={[1.25, 0.7]} />
            <meshBasicMaterial map={mapTotemTex} />
          </mesh>
        </group>
      ))}

      {/* Ambient Floating Park Light Motes / Fireflies */}
      <points ref={firefliesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={fireflyPositions.length / 3}
            array={fireflyPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#bae6fd"
          size={0.35}
          sizeAttenuation
          transparent
          opacity={0.7}
        />
      </points>
    </group>
  );
}
