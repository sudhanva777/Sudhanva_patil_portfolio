"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";

export function CityParks() {
  const blossomTrunkRef = useRef<THREE.InstancedMesh>(null);
  const blossomCrownRef = useRef<THREE.InstancedMesh>(null);
  const flowerBaseRef = useRef<THREE.InstancedMesh>(null);
  const flowerBloomRef = useRef<THREE.InstancedMesh>(null);
  const kineticRing1Ref = useRef<THREE.Mesh>(null);
  const kineticRing2Ref = useRef<THREE.Mesh>(null);

  const blossomTrees = useMemo<[number, number, number][]>(
    () => [
      // West Grand Botanical Park
      [-43, 0.18, 43],
      [-23, 0.18, 43],
      [-43, 0.18, 33],
      [-24, 0.18, 33],
      // East Grand Botanical Park
      [43, 0.18, 43],
      [23, 0.18, 43],
      [43, 0.18, 33],
      [24, 0.18, 33],
      // Cyber-Botanical Underpass Gardens
      [-42, 0.18, -38],
      [-22, 0.18, -48],
      [42, 0.18, -38],
      [22, 0.18, -48],
      // North Lakeside Parks
      [-18, 0.18, -99],
      [-14, 0.18, -92],
      [18, 0.18, -98],
    ],
    []
  );

  const flowerPatches = useMemo<[number, number, number][]>(
    () => [
      [-37, 0.18, 43.5],
      [-29, 0.18, 43.5],
      [-37, 0.18, 33.5],
      [-29, 0.18, 33.5],
      [37, 0.18, 43.5],
      [29, 0.18, 43.5],
      [37, 0.18, 33.5],
      [29, 0.18, 33.5],
      [-37, 0.18, -39],
      [-27, 0.18, -47],
      [37, 0.18, -39],
      [27, 0.18, -47],
      [-16, 0.18, -95],
      [16, 0.18, -95],
    ],
    []
  );

  useEffect(() => {
    const dummy = new THREE.Object3D();

    if (blossomTrunkRef.current && blossomCrownRef.current) {
      blossomTrees.forEach(([x, y, z], i) => {
        const s = 0.85 + ((i * 19) % 30) / 100;
        dummy.position.set(x, y + 0.9 * s, z);
        dummy.rotation.set(0, i * 0.8, 0);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        blossomTrunkRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x, y + 2.35 * s, z);
        dummy.updateMatrix();
        blossomCrownRef.current!.setMatrixAt(i, dummy.matrix);
      });
      blossomTrunkRef.current.instanceMatrix.needsUpdate = true;
      blossomCrownRef.current.instanceMatrix.needsUpdate = true;
    }

    if (flowerBaseRef.current && flowerBloomRef.current) {
      flowerPatches.forEach(([x, y, z], i) => {
        dummy.position.set(x, y + 0.14, z);
        dummy.rotation.set(0, (i * 0.5) % Math.PI, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        flowerBaseRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x, y + 0.32, z);
        dummy.updateMatrix();
        flowerBloomRef.current!.setMatrixAt(i, dummy.matrix);
      });
      flowerBaseRef.current.instanceMatrix.needsUpdate = true;
      flowerBloomRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [blossomTrees, flowerPatches]);

  useFrame((_, delta) => {
    if (kineticRing1Ref.current) {
      kineticRing1Ref.current.rotation.y += delta * 0.65;
      kineticRing1Ref.current.rotation.x += delta * 0.25;
    }
    if (kineticRing2Ref.current) {
      kineticRing2Ref.current.rotation.y -= delta * 0.55;
      kineticRing2Ref.current.rotation.z += delta * 0.3;
    }
  });

  return (
    <group>
      {/* 1. West Grand Botanical Park (-33, 38) */}
      <group position={[-33, 0.16, 38]}>
        {/* Manicured Teal-Emerald Grass Lawn */}
        <mesh receiveShadow>
          <boxGeometry args={[24, 0.08, 15]} />
          <meshStandardMaterial color="#0f4c4c" roughness={0.85} />
        </mesh>
        {/* Cross Stone Footpaths */}
        <mesh position={[0, 0.05, 0]} receiveShadow>
          <boxGeometry args={[24, 0.04, 2.2]} />
          <meshStandardMaterial color="#2a3570" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.05, 0]} receiveShadow>
          <boxGeometry args={[2.2, 0.04, 15]} />
          <meshStandardMaterial color="#2a3570" roughness={0.4} />
        </mesh>
        {/* Reflecting Pond with Glowing Rim */}
        <mesh position={[-5.2, 0.08, 0]}>
          <cylinderGeometry args={[3.0, 3.2, 0.12, 16]} />
          <meshStandardMaterial color="#18275c" />
        </mesh>
        <mesh position={[-5.2, 0.15, 0]}>
          <cylinderGeometry args={[2.65, 2.65, 0.06, 16]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.cyan}
            emissive={CITY_THEME.accents.cyan}
            emissiveIntensity={0.8}
            roughness={0.1}
          />
        </mesh>
        {/* Park Gazebo Pavilion */}
        <group position={[5.2, 0.06, 0]}>
          {[
            [-1.7, -1.7],
            [1.7, -1.7],
            [-1.7, 1.7],
            [1.7, 1.7],
          ].map(([px, pz], idx) => (
            <mesh key={`gz-${idx}`} position={[px, 1.4, pz]} castShadow>
              <boxGeometry args={[0.24, 2.8, 0.24]} />
              <meshStandardMaterial color="#3b4d8f" />
            </mesh>
          ))}
          <mesh position={[0, 3.05, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[3.2, 1.4, 4]} />
            <meshStandardMaterial color="#1e2d66" metalness={0.4} />
          </mesh>
          <mesh position={[0, 2.4, 0]}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshStandardMaterial
              color="#fef08a"
              emissive={CITY_THEME.accents.coralAmber}
              emissiveIntensity={1.9}
            />
          </mesh>
        </group>
      </group>

      {/* 2. East Grand Botanical Park (33, 38) */}
      <group position={[33, 0.16, 38]}>
        <mesh receiveShadow>
          <boxGeometry args={[24, 0.08, 15]} />
          <meshStandardMaterial color="#0f4c4c" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.05, 0]} receiveShadow>
          <boxGeometry args={[24, 0.04, 2.2]} />
          <meshStandardMaterial color="#2a3570" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.05, 0]} receiveShadow>
          <boxGeometry args={[2.2, 0.04, 15]} />
          <meshStandardMaterial color="#2a3570" roughness={0.4} />
        </mesh>
        {/* Reflecting Pond */}
        <mesh position={[5.2, 0.08, 0]}>
          <cylinderGeometry args={[3.0, 3.2, 0.12, 16]} />
          <meshStandardMaterial color="#18275c" />
        </mesh>
        <mesh position={[5.2, 0.15, 0]}>
          <cylinderGeometry args={[2.65, 2.65, 0.06, 16]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.cyan}
            emissive={CITY_THEME.accents.cyan}
            emissiveIntensity={0.8}
            roughness={0.1}
          />
        </mesh>
        {/* Kinetic Sculpture Plinth */}
        <group position={[-5.2, 0.06, 0]}>
          <mesh position={[0, 0.65, 0]} castShadow>
            <cylinderGeometry args={[1.3, 1.5, 1.3, 8]} />
            <meshStandardMaterial color="#142152" metalness={0.6} />
          </mesh>
          <mesh ref={kineticRing1Ref} position={[0, 2.3, 0]}>
            <torusGeometry args={[1.15, 0.1, 8, 24]} />
            <meshStandardMaterial
              color={CITY_THEME.accents.rosePink}
              emissive={CITY_THEME.accents.rosePink}
              emissiveIntensity={1.4}
            />
          </mesh>
        </group>
      </group>

      {/* 3. West & East Cyber-Botanical Underpass Gardens (-32, -43) & (32, -43) */}
      {[-32, 32].map((gx, idx) => (
        <group key={`underpass-park-${idx}`} position={[gx, 0.16, -43]}>
          <mesh receiveShadow>
            <boxGeometry args={[22, 0.08, 12]} />
            <meshStandardMaterial color="#10444a" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <boxGeometry args={[20, 0.04, 2.0]} />
            <meshStandardMaterial color="#2a3570" />
          </mesh>
          <mesh position={[0, 0.5, 0]} castShadow>
            <boxGeometry args={[2.2, 0.9, 2.2]} />
            <meshStandardMaterial color="#142152" metalness={0.6} />
          </mesh>
          {idx === 0 && (
            <mesh ref={kineticRing2Ref} position={[0, 2.0, 0]}>
              <octahedronGeometry args={[0.85, 0]} />
              <meshStandardMaterial
                color={CITY_THEME.accents.cyan}
                emissive={CITY_THEME.accents.cyan}
                emissiveIntensity={1.4}
                wireframe
              />
            </mesh>
          )}
        </group>
      ))}

      {/* 4. North Lakeside Reflecting Park (-16, -96) & (16, -96) */}
      {[-16, 16].map((lx, idx) => (
        <group key={`lake-${idx}`} position={[lx, 0.16, -96]}>
          <mesh receiveShadow>
            <boxGeometry args={[11, 0.08, 10]} />
            <meshStandardMaterial color="#0f4c4c" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[7.5, 0.08, 6.2]} />
            <meshStandardMaterial
              color={CITY_THEME.accents.cyan}
              emissive={CITY_THEME.accents.cyan}
              emissiveIntensity={0.65}
              roughness={0.12}
            />
          </mesh>
          {/* Stepping-stone wooden bridge across pond */}
          <mesh position={[0, 0.2, 0]} castShadow>
            <boxGeometry args={[8.4, 0.14, 1.4]} />
            <meshStandardMaterial color="#4a3135" roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Instanced Rose-Blossom Park Trees */}
      <instancedMesh
        ref={blossomTrunkRef}
        args={[undefined, undefined, blossomTrees.length]}
        castShadow
      >
        <boxGeometry args={[0.42, 1.8, 0.42]} />
        <meshStandardMaterial color="#4a3135" roughness={0.9} />
      </instancedMesh>
      <instancedMesh
        ref={blossomCrownRef}
        args={[undefined, undefined, blossomTrees.length]}
        castShadow
      >
        <boxGeometry args={[2.1, 1.55, 2.1]} />
        <meshStandardMaterial
          color="#f472b6"
          emissive="#be185d"
          emissiveIntensity={0.22}
          roughness={0.7}
        />
      </instancedMesh>

      {/* Instanced Flowerbed Planters */}
      <instancedMesh
        ref={flowerBaseRef}
        args={[undefined, undefined, flowerPatches.length]}
        receiveShadow
      >
        <boxGeometry args={[2.4, 0.28, 1.4]} />
        <meshStandardMaterial color="#1e2b60" roughness={0.6} />
      </instancedMesh>
      <instancedMesh
        ref={flowerBloomRef}
        args={[undefined, undefined, flowerPatches.length]}
      >
        <boxGeometry args={[2.1, 0.22, 1.1]} />
        <meshStandardMaterial
          color="#fb7185"
          emissive={CITY_THEME.accents.rosePink}
          emissiveIntensity={0.45}
        />
      </instancedMesh>
    </group>
  );
}
