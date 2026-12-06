"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";

export function WorldLandscape() {
  const outerTreesRef = useRef<THREE.InstancedMesh>(null);
  const outerFoliageRef = useRef<THREE.InstancedMesh>(null);

  // Stylized low-poly terraced hills & coastal ridges surrounding the island city
  const outerHills = useMemo(
    () => [
      { pos: [-195, 7, -45] as [number, number, number], scale: [55, 16, 130] as [number, number, number], color: "#122959" },
      { pos: [-185, 11, -135] as [number, number, number], scale: [65, 24, 95] as [number, number, number], color: "#15326b" },
      { pos: [195, 8, -35] as [number, number, number], scale: [58, 18, 140] as [number, number, number], color: "#122959" },
      { pos: [188, 12, -140] as [number, number, number], scale: [68, 26, 90] as [number, number, number], color: "#15326b" },
      { pos: [-80, 10, -210] as [number, number, number], scale: [120, 22, 55] as [number, number, number], color: "#142e63" },
      { pos: [75, 11, -212] as [number, number, number], scale: [125, 24, 58] as [number, number, number], color: "#142e63" },
      { pos: [-165, 6, 95] as [number, number, number], scale: [75, 14, 70] as [number, number, number], color: "#112652" },
      { pos: [165, 6, 95] as [number, number, number], scale: [75, 14, 70] as [number, number, number], color: "#112652" },
    ],
    []
  );

  // Outer perimeter forest clusters beyond the waterfront canal
  const outerTrees = useMemo(() => {
    const items: { x: number; y: number; z: number; s: number }[] = [];
    for (let i = 0; i < 64; i++) {
      const side = i % 4;
      const offset = -140 + ((i * 37) % 280);
      let x = 0;
      let z = 0;
      if (side === 0) {
        x = -152 - ((i * 11) % 35);
        z = offset - 25;
      } else if (side === 1) {
        x = 152 + ((i * 13) % 35);
        z = offset - 25;
      } else if (side === 2) {
        x = offset;
        z = -172 - ((i * 7) % 24);
      } else {
        x = offset;
        z = 104 + ((i * 9) % 24);
      }
      items.push({ x, y: 0.2, z, s: 1.25 + ((i * 17) % 45) / 100 });
    }
    return items;
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    if (outerTreesRef.current && outerFoliageRef.current) {
      outerTrees.forEach((t, i) => {
        dummy.position.set(t.x, t.y + 1.2 * t.s, t.z);
        dummy.rotation.set(0, (i * 0.6) % Math.PI, 0);
        dummy.scale.set(t.s, t.s, t.s);
        dummy.updateMatrix();
        outerTreesRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(t.x, t.y + 3.0 * t.s, t.z);
        dummy.updateMatrix();
        outerFoliageRef.current!.setMatrixAt(i, dummy.matrix);
      });
      outerTreesRef.current.instanceMatrix.needsUpdate = true;
      outerFoliageRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [outerTrees]);

  return (
    <group>
      {/* Expansive Outer World Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.45, -35]} receiveShadow>
        <planeGeometry args={[760, 760]} />
        <meshStandardMaterial color="#0b183d" roughness={0.94} />
      </mesh>

      {/* Luminous Encircling City Waterfront Canal */}
      {/* West Canal */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-129, -0.18, -32]}>
        <planeGeometry args={[22, 260]} />
        <meshStandardMaterial
          color="#0ea5e9"
          emissive="#0284c7"
          emissiveIntensity={0.42}
          roughness={0.14}
          metalness={0.75}
        />
      </mesh>
      {/* East Canal */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[129, -0.18, -32]}>
        <planeGeometry args={[22, 260]} />
        <meshStandardMaterial
          color="#0ea5e9"
          emissive="#0284c7"
          emissiveIntensity={0.42}
          roughness={0.14}
          metalness={0.75}
        />
      </mesh>
      {/* North Canal */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.18, -152]}>
        <planeGeometry args={[280, 22]} />
        <meshStandardMaterial
          color="#0ea5e9"
          emissive="#0284c7"
          emissiveIntensity={0.42}
          roughness={0.14}
          metalness={0.75}
        />
      </mesh>
      {/* South Bay */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.18, 92]}>
        <planeGeometry args={[280, 24]} />
        <meshStandardMaterial
          color="#0ea5e9"
          emissive="#0284c7"
          emissiveIntensity={0.42}
          roughness={0.14}
          metalness={0.75}
        />
      </mesh>

      {/* Waterfront Glowing Embankment Curbs */}
      {[
        { pos: [-117.5, 0.18, -32] as [number, number, number], size: [1.4, 0.6, 236] as [number, number, number] },
        { pos: [117.5, 0.18, -32] as [number, number, number], size: [1.4, 0.6, 236] as [number, number, number] },
        { pos: [0, 0.18, -140.5] as [number, number, number], size: [236, 0.6, 1.4] as [number, number, number] },
        { pos: [0, 0.18, 79.5] as [number, number, number], size: [236, 0.6, 1.4] as [number, number, number] },
      ].map((curb, idx) => (
        <mesh key={`curb-${idx}`} position={curb.pos} receiveShadow>
          <boxGeometry args={curb.size} />
          <meshStandardMaterial
            color="#1c306e"
            emissive={CITY_THEME.accents.cyan}
            emissiveIntensity={0.22}
          />
        </mesh>
      ))}

      {/* Outer Avenue Canal Bridges connecting city roads to the outer greenbelts */}
      {[
        { pos: [-129, 0.45, 22] as [number, number, number], rotY: 0 },
        { pos: [129, 0.45, 22] as [number, number, number], rotY: 0 },
        { pos: [-129, 0.45, -28] as [number, number, number], rotY: 0 },
        { pos: [129, 0.45, -28] as [number, number, number], rotY: 0 },
        { pos: [-129, 0.45, -80] as [number, number, number], rotY: 0 },
        { pos: [129, 0.45, -80] as [number, number, number], rotY: 0 },
      ].map((b, i) => (
        <group key={`bridge-${i}`} position={b.pos} rotation={[0, b.rotY, 0]}>
          <mesh receiveShadow>
            <boxGeometry args={[28, 0.65, 11.5]} />
            <meshStandardMaterial color="#1f2e66" metalness={0.5} roughness={0.35} />
          </mesh>
          {[-5.5, 5.5].map((rz, idx) => (
            <mesh key={`br-${idx}`} position={[0, 0.65, rz]}>
              <boxGeometry args={[28, 0.35, 0.25]} />
              <meshStandardMaterial
                color={CITY_THEME.accents.rosePink}
                emissive={CITY_THEME.accents.rosePink}
                emissiveIntensity={0.95}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Outer Greenbelt Landmasses beyond the Canal */}
      {[
        { pos: [-198, -0.1, -32] as [number, number, number], size: [116, 0.4, 340] as [number, number, number] },
        { pos: [198, -0.1, -32] as [number, number, number], size: [116, 0.4, 340] as [number, number, number] },
        { pos: [0, -0.1, -210] as [number, number, number], size: [400, 0.4, 94] as [number, number, number] },
        { pos: [0, -0.1, 148] as [number, number, number], size: [400, 0.4, 88] as [number, number, number] },
      ].map((land, i) => (
        <mesh key={`land-${i}`} position={land.pos} receiveShadow>
          <boxGeometry args={land.size} />
          <meshStandardMaterial color="#10254d" roughness={0.88} />
        </mesh>
      ))}

      {/* Stylized Terraced Low-Poly Horizon Hills */}
      {outerHills.map((h, i) => (
        <mesh key={`hill-${i}`} position={h.pos} scale={h.scale}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={h.color} roughness={0.85} />
        </mesh>
      ))}

      {/* Outer Greenbelt Forest Trees */}
      <instancedMesh ref={outerTreesRef} args={[undefined, undefined, outerTrees.length]}>
        <boxGeometry args={[0.5, 2.4, 0.5]} />
        <meshStandardMaterial color="#4a3135" roughness={0.9} />
      </instancedMesh>
      <instancedMesh ref={outerFoliageRef} args={[undefined, undefined, outerTrees.length]}>
        <boxGeometry args={[2.5, 2.2, 2.5]} />
        <meshStandardMaterial color="#0f766e" roughness={0.75} />
      </instancedMesh>
    </group>
  );
}
