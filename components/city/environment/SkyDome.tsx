"use client";

import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";
import { getBlimpBannerTexture, getMoonTexture } from "@/lib/proceduralTextures";

export function SkyDome() {
  const skylineRef = useRef<THREE.InstancedMesh>(null);
  const blimpRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Group>(null);

  const moonTex = useMemo(() => getMoonTexture(), []);
  const blimpBannerTex = useMemo(() => getBlimpBannerTexture(), []);

  const skyMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTopColor: { value: new THREE.Color(CITY_THEME.sky.zenith) },
        uMidColor: { value: new THREE.Color(CITY_THEME.sky.mid) },
        uHorizonColor: { value: new THREE.Color(CITY_THEME.sky.horizon) },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPos = worldPosition.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = mix(uHorizonColor, uMidColor, smoothstep(-0.04, 0.24, h));
          col = mix(col, uTopColor, smoothstep(0.24, 0.78, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, []);

  const starPositions = useMemo(() => {
    const count = 540;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = ((i * 137.508) % 360) * (Math.PI / 180);
      const phi = 0.16 + (((i * 53) % 100) / 100) * (Math.PI * 0.42);
      const r = 275;
      positions[i * 3] = r * Math.cos(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) + 18;
      positions[i * 3 + 2] = r * Math.cos(phi) * Math.sin(theta);
    }
    return positions;
  }, []);

  const cloudClusters = useMemo(
    () => [
      { pos: [-88, 68, -140] as [number, number, number], scale: 1.8 },
      { pos: [-26, 78, -168] as [number, number, number], scale: 2.1 },
      { pos: [42, 74, -172] as [number, number, number], scale: 1.6 },
      { pos: [98, 62, -130] as [number, number, number], scale: 1.9 },
      { pos: [-115, 58, -60] as [number, number, number], scale: 1.5 },
      { pos: [112, 64, -40] as [number, number, number], scale: 1.4 },
    ],
    []
  );

  // Floating celestial moons/planetoids inspired by reference sky
  const celestialSpheres = useMemo(
    () => [
      { pos: [-38, 76, -155] as [number, number, number], r: 3.8, color: "#f9a8d4", emissive: "#f43f97" },
      { pos: [-74, 54, -142] as [number, number, number], r: 5.5, color: "#a5b4fc", emissive: "#6366f1" },
      { pos: [28, 74, -135] as [number, number, number], r: 10.5, color: "#fdba74", emissive: "#fb923c" },
    ],
    []
  );

  // Expansive outer skyline ring silhouetted against bright azure horizon haze
  const distantTowers = useMemo(() => {
    const list: { x: number; z: number; w: number; h: number; d: number }[] = [];
    const count = 88;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 165 + ((i * 29) % 45);
      const h = 24 + ((i * 31) % 64);
      const w = 10 + ((i * 9) % 10);
      const d = 10 + ((i * 13) % 10);
      list.push({
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius - 22,
        w,
        h,
        d,
      });
    }
    return list;
  }, []);

  useEffect(() => {
    const mesh = skylineRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    distantTowers.forEach((t, i) => {
      dummy.position.set(t.x, t.h / 2 - 0.5, t.z);
      dummy.scale.set(t.w, t.h, t.d);
      dummy.rotation.y = (i * 0.35) % Math.PI;
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [distantTowers]);

  useEffect(() => {
    return () => {
      skyMaterial.dispose();
    };
  }, [skyMaterial]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (blimpRef.current) {
      const angle = t * 0.06 + 0.45;
      const bx = 54 + Math.cos(angle) * 44;
      const bz = -72 + Math.sin(angle) * 34;
      const by = 56 + Math.sin(t * 0.55) * 1.4;
      blimpRef.current.position.set(bx, by, bz);
      blimpRef.current.rotation.y = -angle;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = Math.sin(t * 0.018) * 0.04;
    }
  });

  return (
    <group>
      <mesh material={skyMaterial}>
        <sphereGeometry args={[320, 32, 20]} />
      </mesh>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={starPositions.length / 3}
            array={starPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#e0f2fe"
          size={1.05}
          sizeAttenuation
          transparent
          opacity={0.78}
        />
      </points>

      {/* Luminous Full Moon */}
      <group position={[64, 88, -168]}>
        <mesh>
          <sphereGeometry args={[10.5, 24, 24]} />
          <meshStandardMaterial
            map={moonTex}
            emissive="#bae6fd"
            emissiveIntensity={0.85}
            roughness={0.8}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[13.2, 24, 24]} />
          <meshBasicMaterial
            color="#7dd3fc"
            transparent
            opacity={0.14}
            side={THREE.BackSide}
          />
        </mesh>
      </group>

      {/* Reference-inspired Floating Twilight Planetoids */}
      {celestialSpheres.map((orb, idx) => (
        <mesh key={`orb-${idx}`} position={orb.pos}>
          <sphereGeometry args={[orb.r, 18, 18]} />
          <meshStandardMaterial
            color={orb.color}
            emissive={orb.emissive}
            emissiveIntensity={0.35}
            roughness={0.65}
          />
        </mesh>
      ))}

      {/* Stylized Roblox Low-Poly Twilight Clouds */}
      <group ref={cloudsRef}>
        {cloudClusters.map((c, idx) => (
          <group key={`cloud-${idx}`} position={c.pos} scale={c.scale}>
            <mesh>
              <boxGeometry args={[14, 3.2, 7]} />
              <meshStandardMaterial
                color={CITY_THEME.sky.cloudDark}
                emissive={CITY_THEME.sky.mid}
                emissiveIntensity={0.28}
                transparent
                opacity={0.82}
                roughness={0.9}
              />
            </mesh>
            <mesh position={[-3.5, 2.0, 0.6]}>
              <boxGeometry args={[7.5, 2.6, 5.5]} />
              <meshStandardMaterial
                color={CITY_THEME.sky.cloudLight}
                emissive={CITY_THEME.sky.mid}
                emissiveIntensity={0.25}
                transparent
                opacity={0.8}
                roughness={0.9}
              />
            </mesh>
            <mesh position={[3.8, 1.4, -0.5]}>
              <boxGeometry args={[6.5, 2.2, 5.2]} />
              <meshStandardMaterial
                color={CITY_THEME.sky.cloudLight}
                emissive={CITY_THEME.sky.mid}
                emissiveIntensity={0.25}
                transparent
                opacity={0.8}
                roughness={0.9}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Stylized City Airship / Blimp */}
      <group ref={blimpRef} position={[58, 56, -72]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[3.1, 10.5, 8, 16]} />
          <meshStandardMaterial
            color={CITY_THEME.architecture.towerBody}
            metalness={0.55}
            roughness={0.3}
          />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[3.16, 3.16, 8.8, 16, 1, true]} />
          <meshStandardMaterial
            color={CITY_THEME.accents.rosePink}
            emissive={CITY_THEME.accents.rosePink}
            emissiveIntensity={0.45}
            transparent
            opacity={0.35}
          />
        </mesh>
        <mesh position={[0, 0, 3.25]}>
          <planeGeometry args={[9.4, 1.75]} />
          <meshBasicMaterial map={blimpBannerTex} />
        </mesh>
        <mesh position={[0, 0, -3.25]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[9.4, 1.75]} />
          <meshBasicMaterial map={blimpBannerTex} />
        </mesh>
        <mesh position={[0, -3.5, 0]}>
          <boxGeometry args={[4.8, 1.15, 1.5]} />
          <meshStandardMaterial
            color="#0b1436"
            emissive={CITY_THEME.accents.cyan}
            emissiveIntensity={0.55}
          />
        </mesh>
        <mesh position={[-6.8, 1.9, 0]} rotation={[0, 0, 0.35]}>
          <boxGeometry args={[2.3, 2.5, 0.24]} />
          <meshStandardMaterial color={CITY_THEME.accents.coralAmber} />
        </mesh>
      </group>

      {/* Silhouetted Distant City Skyline Ring */}
      <instancedMesh
        ref={skylineRef}
        args={[undefined, undefined, distantTowers.length]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={CITY_THEME.architecture.towerSilhouetteDark}
          roughness={0.85}
          metalness={0.22}
        />
      </instancedMesh>
    </group>
  );
}
