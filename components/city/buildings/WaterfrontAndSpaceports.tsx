"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";
import { getSignageTexture, getWindowGridTexture } from "@/lib/proceduralTextures";

export const SPACEPORT_WEST_PAD: [number, number, number] = [-95, 1.25, 42];
export const SPACEPORT_EAST_PAD: [number, number, number] = [92, 9.95, 38];

const CONTAINER_COLORS = ["#dc2626", "#2563eb", "#d97706", "#059669", "#334155", "#0284c7"];

export function WaterfrontAndSpaceports() {
  const cargoShipRef = useRef<THREE.Group>(null);
  const westRingRef = useRef<THREE.Mesh>(null);
  const eastRingRef = useRef<THREE.Mesh>(null);
  const containersRef = useRef<THREE.InstancedMesh>(null);
  const riprapRef = useRef<THREE.InstancedMesh>(null);

  const westSignTex = useMemo(
    () =>
      getSignageTexture(
        "SPACEPORT W-01",
        "Coruscant Orbit · Express Shuttles",
        CITY_THEME.accents.cyan
      ),
    []
  );
  const eastSignTex = useMemo(
    () =>
      getSignageTexture(
        "SKYPORT TERMINAL E-04",
        "Cargo Dock · Speeder Landing Bay",
        CITY_THEME.accents.rosePink
      ),
    []
  );
  const warehouseTex = useMemo(
    () => getWindowGridTexture(CITY_THEME.accents.coralAmber, "modular", 91),
    []
  );

  // Stacked quay shipping containers (instanced)
  const containerSpecs = useMemo(() => {
    const list: { pos: [number, number, number]; rotY: number; color: string }[] = [];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 2; col++) {
        const layers = row % 2 === 0 ? 2 : 1;
        for (let tier = 0; tier < layers; tier++) {
          list.push({
            pos: [108.5 + col * 2.4, 0.75 + tier * 1.35, 22 + row * 4.2],
            rotY: 0,
            color: CONTAINER_COLORS[(row * 3 + col + tier) % CONTAINER_COLORS.length],
          });
        }
      }
    }
    return list;
  }, []);

  // Low-poly canal riprap rocks along the East Harbor edge
  const riprapSpecs = useMemo(() => {
    const rocks: { pos: [number, number, number]; scale: [number, number, number]; rotY: number }[] = [];
    for (let i = 0; i < 28; i++) {
      const z = -14 + i * 2.75;
      rocks.push({
        pos: [117.6 + ((i % 3) - 1) * 0.55, 0.05 + (i % 2) * 0.15, z],
        scale: [1.4 + (i % 3) * 0.35, 0.95 + (i % 2) * 0.3, 1.8 + (i % 3) * 0.4],
        rotY: (i * 0.9) % Math.PI,
      });
    }
    return rocks;
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    if (containersRef.current) {
      containerSpecs.forEach((c, i) => {
        dummy.position.set(...c.pos);
        dummy.rotation.set(0, c.rotY, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        containersRef.current!.setMatrixAt(i, dummy.matrix);
        containersRef.current!.setColorAt(i, color.set(c.color));
      });
      containersRef.current.instanceMatrix.needsUpdate = true;
      if (containersRef.current.instanceColor) {
        containersRef.current.instanceColor.needsUpdate = true;
      }
    }

    if (riprapRef.current) {
      riprapSpecs.forEach((r, i) => {
        dummy.position.set(...r.pos);
        dummy.rotation.set(0.1 * (i % 3), r.rotY, 0);
        dummy.scale.set(...r.scale);
        dummy.updateMatrix();
        riprapRef.current!.setMatrixAt(i, dummy.matrix);
      });
      riprapRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [containerSpecs, riprapSpecs]);

  // Subtle idle motion: moored cargo ship gently bobs; spaceport landing target rings pulse
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (cargoShipRef.current) {
      cargoShipRef.current.position.y = -0.04 + Math.sin(t * 0.85) * 0.12;
      cargoShipRef.current.rotation.z = Math.sin(t * 0.65) * 0.015;
    }
    if (westRingRef.current) {
      westRingRef.current.rotation.z = t * 0.35;
    }
    if (eastRingRef.current) {
      eastRingRef.current.rotation.z = -t * 0.42;
    }
  });

  const cranePositions: { z: number; boomColor: string; rotY: number }[] = [
    { z: -4, boomColor: "#dc2626", rotY: 0 },
    { z: 14, boomColor: "#dc2626", rotY: 0.12 },
    { z: 32, boomColor: "#f59e0b", rotY: -0.08 },
    { z: 50, boomColor: "#dc2626", rotY: 0.05 },
  ];

  return (
    <group>
      {/* ================= 1. EAST WATERFRONT PORT HARBOR ================= */}
      {/* Concrete Harbor Quay Deck */}
      <mesh position={[111.5, 0.08, 22]} receiveShadow>
        <boxGeometry args={[12.5, 0.35, 78]} />
        <meshStandardMaterial color="#1e293b" roughness={0.78} metalness={0.25} />
      </mesh>
      <mesh position={[117.4, 0.28, 22]}>
        <boxGeometry args={[0.45, 0.18, 78]} />
        <meshStandardMaterial
          color={CITY_THEME.accents.coralAmber}
          emissive={CITY_THEME.accents.coralAmber}
          emissiveIntensity={0.65}
        />
      </mesh>

      {/* Rocky Riprap Shoreline */}
      <instancedMesh ref={riprapRef} args={[undefined, undefined, riprapSpecs.length]} receiveShadow>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#334155" roughness={0.92} flatShading />
      </instancedMesh>

      {/* Stacked Quay Shipping Containers */}
      <instancedMesh
        ref={containersRef}
        args={[undefined, undefined, containerSpecs.length]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[2.1, 1.32, 3.8]} />
        <meshStandardMaterial roughness={0.55} metalness={0.3} />
      </instancedMesh>

      {/* Twin Pier Logistics Warehouses */}
      {[2, 44].map((wz, idx) => (
        <group key={`wh-${idx}`} position={[109, 0.25, wz]}>
          <mesh position={[0, 2.4, 0]} castShadow receiveShadow>
            <boxGeometry args={[6.2, 4.8, 11.5]} />
            <meshStandardMaterial map={warehouseTex} color="#334155" metalness={0.45} roughness={0.45} />
          </mesh>
          <mesh position={[0, 5.05, 0]} castShadow>
            <boxGeometry args={[6.6, 0.55, 11.9]} />
            <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.35} />
          </mesh>
        </group>
      ))}

      {/* Iconic Red & Amber Roblox Harbor Gantry Cranes */}
      {cranePositions.map((c, idx) => (
        <group key={`hcrane-${idx}`} position={[115.6, 0.25, c.z]} rotation={[0, c.rotY, 0]}>
          {/* Square Lattice Base Legs */}
          {[
            [-0.95, -0.95],
            [0.95, -0.95],
            [-0.95, 0.95],
            [0.95, 0.95],
          ].map(([lx, lz], lidx) => (
            <mesh key={`cleg-${lidx}`} position={[lx, 2.9, lz]} castShadow>
              <boxGeometry args={[0.32, 5.8, 0.32]} />
              <meshStandardMaterial color={c.boomColor} roughness={0.45} metalness={0.35} />
            </mesh>
          ))}
          {/* Turret Machinery House */}
          <mesh position={[0, 6.4, 0]} castShadow>
            <boxGeometry args={[2.5, 1.6, 2.6]} />
            <meshStandardMaterial color={c.boomColor} roughness={0.4} metalness={0.4} />
          </mesh>
          {/* Glowing Beacon on Apex */}
          <mesh position={[0, 7.6, 0]}>
            <sphereGeometry args={[0.36, 8, 8]} />
            <meshStandardMaterial
              color="#ef4444"
              emissive="#ef4444"
              emissiveIntensity={1.9}
            />
          </mesh>
          {/* Sloped Crane Boom extending east over water */}
          <group position={[0.4, 7.0, 0]} rotation={[0, 0, -0.34]}>
            <mesh position={[5.6, 0, 0]} castShadow>
              <boxGeometry args={[12.0, 0.65, 0.85]} />
              <meshStandardMaterial color={c.boomColor} roughness={0.42} metalness={0.45} />
            </mesh>
            {/* Hanging Cable + Hoist Hook */}
            <mesh position={[10.8, -3.1, 0]}>
              <cylinderGeometry args={[0.06, 0.06, 5.6, 6]} />
              <meshStandardMaterial color="#0f172a" metalness={0.8} />
            </mesh>
            <mesh position={[10.8, -6.0, 0]}>
              <boxGeometry args={[0.45, 0.55, 0.45]} />
              <meshStandardMaterial color="#facc15" metalness={0.6} roughness={0.3} />
            </mesh>
          </group>
        </group>
      ))}

      {/* Floating Low-Poly Container Cargo Ship moored in East Canal */}
      <group ref={cargoShipRef} position={[129, -0.04, 18]}>
        {/* Lower Red Waterline & Dark Navy Hull */}
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[7.8, 1.1, 26]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.55} metalness={0.25} />
        </mesh>
        <mesh position={[0, 1.85, 0]} castShadow receiveShadow>
          <boxGeometry args={[8.2, 1.75, 27.5]} />
          <meshStandardMaterial color="#0f172a" roughness={0.45} metalness={0.35} />
        </mesh>
        {/* Prow Bow Taper */}
        <mesh position={[0, 1.8, -14.8]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <boxGeometry args={[5.7, 1.7, 5.7]} />
          <meshStandardMaterial color="#0f172a" roughness={0.45} metalness={0.35} />
        </mesh>
        {/* White Stern Bridge Superstructure */}
        <mesh position={[0, 4.35, 9.8]} castShadow>
          <boxGeometry args={[6.4, 3.4, 5.2]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.4} metalness={0.2} />
        </mesh>
        {/* Illuminated Cyan Ship Bridge Windows */}
        <mesh position={[0, 5.15, 7.18]}>
          <boxGeometry args={[5.6, 0.72, 0.16]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={1.45}
          />
        </mesh>
        {/* Funnel Smokestack */}
        <mesh position={[0, 6.8, 11.2]} castShadow>
          <cylinderGeometry args={[0.65, 0.85, 2.2, 10]} />
          <meshStandardMaterial color="#1e293b" metalness={0.5} />
        </mesh>
        {/* Deck Containers */}
        {[
          [-1.7, 3.3, -6.5, "#dc2626"],
          [1.7, 3.3, -6.5, "#2563eb"],
          [-1.7, 3.3, -1.0, "#f59e0b"],
          [1.7, 3.3, -1.0, "#059669"],
          [-1.7, 4.7, -1.0, "#0284c7"],
          [1.7, 4.7, -1.0, "#dc2626"],
          [-1.7, 3.3, 4.2, "#334155"],
          [1.7, 3.3, 4.2, "#f59e0b"],
        ].map(([cx, cy, cz, col], idx) => (
          <mesh key={`shipc-${idx}`} position={[cx as number, cy as number, cz as number]} castShadow>
            <boxGeometry args={[2.5, 1.35, 4.5]} />
            <meshStandardMaterial color={col as string} roughness={0.5} metalness={0.28} />
          </mesh>
        ))}
      </group>

      {/* ================= 2. WEST GALACTIC SPACEPORT TERMINAL ================= */}
      <group position={[SPACEPORT_WEST_PAD[0], 0.15, SPACEPORT_WEST_PAD[2]]}>
        {/* Octagonal Durasteel Landing Pad Base */}
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[10.5, 11.6, 1.1, 8]} />
          <meshStandardMaterial color="#1e293b" metalness={0.68} roughness={0.32} />
        </mesh>
        {/* Illuminated Landing Target Ring */}
        <mesh ref={westRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 1.13, 0]}>
          <ringGeometry args={[7.2, 8.1, 32]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.cyan}
            emissive={CITY_THEME.accents.cyan}
            emissiveIntensity={1.4}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 1.13, 0]}>
          <ringGeometry args={[3.2, 3.7, 24]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.coralAmber}
            emissive={CITY_THEME.accents.coralAmber}
            emissiveIntensity={1.25}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Spaceport Control Tower & Boarding Bridge */}
        <group position={[-13.5, 0, 0]}>
          <mesh position={[0, 6.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[5.2, 12.4, 6.2]} />
            <meshStandardMaterial color="#13224f" metalness={0.75} roughness={0.25} />
          </mesh>
          <mesh position={[0, 13.4, 0]} castShadow>
            <cylinderGeometry args={[3.8, 2.8, 2.2, 8]} />
            <meshStandardMaterial color="#1e293b" metalness={0.78} roughness={0.22} />
          </mesh>
          <mesh position={[0, 13.4, 0]}>
            <cylinderGeometry args={[3.95, 3.95, 0.85, 8]} />
            <meshStandardMaterial
              color={CITY_THEME.accents.cyan}
              emissive={CITY_THEME.accents.cyan}
              emissiveIntensity={1.2}
            />
          </mesh>
          {/* Enclosed Boarding Bridge toward Landing Pad */}
          <mesh position={[4.8, 3.2, 0]} castShadow>
            <boxGeometry args={[6.4, 1.6, 2.2]} />
            <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.35} />
          </mesh>
        </group>

        {/* Refueling Pylons & Departure Hologram Board */}
        {[-7.8, 7.8].map((pz, idx) => (
          <group key={`wfuel-${idx}`} position={[0, 0, pz]}>
            <mesh position={[0, 2.6, 0]} castShadow>
              <cylinderGeometry args={[0.75, 0.9, 5.2, 10]} />
              <meshStandardMaterial color="#0f172a" metalness={0.75} />
            </mesh>
            <mesh position={[0, 5.35, 0]}>
              <sphereGeometry args={[0.38, 8, 8]} />
              <meshStandardMaterial
                color={CITY_THEME.accents.coralAmber}
                emissive={CITY_THEME.accents.coralAmber}
                emissiveIntensity={1.5}
              />
            </mesh>
          </group>
        ))}

        {/* Holographic Spaceport Departure Board facing East */}
        <group position={[12.2, 0, -5.5]} rotation={[0, Math.PI / 2, 0]}>
          <mesh position={[0, 2.2, 0]} castShadow>
            <boxGeometry args={[0.35, 4.4, 0.35]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} />
          </mesh>
          <mesh position={[0, 4.6, 0]}>
            <boxGeometry args={[6.2, 2.1, 0.25]} />
            <meshStandardMaterial color="#0b1436" metalness={0.7} />
          </mesh>
          <mesh position={[0, 4.6, 0.14]}>
            <planeGeometry args={[5.8, 1.85]} />
            <meshBasicMaterial map={westSignTex} />
          </mesh>
        </group>
      </group>

      {/* ================= 3. EAST HARBOR CORUSCANT ELEVATED SKYPORT DECK ================= */}
      <group position={[SPACEPORT_EAST_PAD[0], 0.15, SPACEPORT_EAST_PAD[2]]}>
        {/* Angled Durasteel Support Pillars holding Elevated Deck */}
        {[
          [-5.0, -5.0],
          [5.0, -5.0],
          [-5.0, 5.0],
          [5.0, 5.0],
        ].map(([px, pz], idx) => (
          <mesh key={`epillar-${idx}`} position={[px, 4.5, pz]} castShadow>
            <boxGeometry args={[1.45, 9.0, 1.45]} />
            <meshStandardMaterial color="#142152" metalness={0.78} roughness={0.28} />
          </mesh>
        ))}
        {/* Elevated Cantilever Skyport Platform (Y = 9.8) */}
        <mesh position={[0, 9.25, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[8.8, 7.6, 1.1, 8]} />
          <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.25} />
        </mesh>
        {/* Glowing Landing Target Rings */}
        <mesh ref={eastRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 9.83, 0]}>
          <ringGeometry args={[5.8, 6.6, 32]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.rosePink}
            emissive={CITY_THEME.accents.rosePink}
            emissiveIntensity={1.45}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 9.83, 0]}>
          <ringGeometry args={[2.8, 3.3, 24]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.cyan}
            emissive={CITY_THEME.accents.cyan}
            emissiveIntensity={1.35}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Ground Departure Hologram Pylon */}
        <group position={[-10.2, 0, -2.5]} rotation={[0, -Math.PI / 2, 0]}>
          <mesh position={[0, 2.2, 0]} castShadow>
            <boxGeometry args={[0.35, 4.4, 0.35]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} />
          </mesh>
          <mesh position={[0, 4.6, 0]}>
            <boxGeometry args={[6.4, 2.1, 0.25]} />
            <meshStandardMaterial color="#0b1436" metalness={0.7} />
          </mesh>
          <mesh position={[0, 4.6, 0.14]}>
            <planeGeometry args={[6.0, 1.85]} />
            <meshBasicMaterial map={eastSignTex} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
