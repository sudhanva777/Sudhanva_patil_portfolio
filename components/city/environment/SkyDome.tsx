"use client";

import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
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
        uTopColor: { value: new THREE.Color("#0b122d") },
        uMidColor: { value: new THREE.Color("#1d2859") },
        uHorizonColor: { value: new THREE.Color("#3b2f63") },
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
          vec3 col = mix(uHorizonColor, uMidColor, smoothstep(-0.06, 0.28, h));
          col = mix(col, uTopColor, smoothstep(0.28, 0.85, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, []);

  const starPositions = useMemo(() => {
    const count = 480;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = ((i * 137.508) % 360) * (Math.PI / 180);
      const phi = 0.14 + (((i * 53) % 100) / 100) * (Math.PI * 0.42);
      const r = 185;
      positions[i * 3] = r * Math.cos(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) + 12;
      positions[i * 3 + 2] = r * Math.cos(phi) * Math.sin(theta);
    }
    return positions;
  }, []);

  const cloudClusters = useMemo(
    () => [
      { pos: [-52, 54, -90] as [number, number, number], scale: 1.3 },
      { pos: [-18, 62, -108] as [number, number, number], scale: 1.6 },
      { pos: [26, 58, -112] as [number, number, number], scale: 1.2 },
      { pos: [65, 48, -82] as [number, number, number], scale: 1.45 },
      { pos: [-78, 46, -42] as [number, number, number], scale: 1.25 },
      { pos: [74, 52, -26] as [number, number, number], scale: 1.15 },
    ],
    []
  );

  const distantTowers = useMemo(() => {
    const list: { x: number; z: number; w: number; h: number; d: number }[] = [];
    const count = 56;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 104 + ((i * 19) % 30);
      const h = 16 + ((i * 23) % 38);
      const w = 7 + ((i * 7) % 6);
      const d = 7 + ((i * 11) % 6);
      list.push({
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius - 14,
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
      // Gentle scenic orbit across the upper skyline
      const angle = t * 0.08 + 0.4;
      const bx = 34 + Math.cos(angle) * 26;
      const bz = -52 + Math.sin(angle) * 22;
      const by = 45 + Math.sin(t * 0.6) * 1.1;
      blimpRef.current.position.set(bx, by, bz);
      blimpRef.current.rotation.y = -angle;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = Math.sin(t * 0.02) * 0.04;
    }
  });

  return (
    <group>
      <mesh material={skyMaterial}>
        <sphereGeometry args={[225, 32, 20]} />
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
          color="#e2e8f0"
          size={0.95}
          sizeAttenuation
          transparent
          opacity={0.82}
        />
      </points>

      {/* Luminous Full Moon */}
      <group position={[36, 62, -108]}>
        <mesh>
          <sphereGeometry args={[8.5, 24, 24]} />
          <meshStandardMaterial
            map={moonTex}
            emissive="#dbeafe"
            emissiveIntensity={0.85}
            roughness={0.8}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[10.8, 24, 24]} />
          <meshBasicMaterial
            color="#93c5fd"
            transparent
            opacity={0.12}
            side={THREE.BackSide}
          />
        </mesh>
      </group>

      {/* Stylized Roblox Low-Poly Twilight Clouds */}
      <group ref={cloudsRef}>
        {cloudClusters.map((c, idx) => (
          <group key={`cloud-${idx}`} position={c.pos} scale={c.scale}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[14, 3.2, 7]} />
              <meshStandardMaterial
                color="#3b4475"
                emissive="#293159"
                emissiveIntensity={0.35}
                transparent
                opacity={0.85}
                roughness={0.9}
              />
            </mesh>
            <mesh position={[-3.5, 2.0, 0.6]}>
              <boxGeometry args={[7.5, 2.6, 5.5]} />
              <meshStandardMaterial
                color="#47518a"
                emissive="#333c6e"
                emissiveIntensity={0.3}
                transparent
                opacity={0.82}
                roughness={0.9}
              />
            </mesh>
            <mesh position={[3.8, 1.4, -0.5]}>
              <boxGeometry args={[6.5, 2.2, 5.2]} />
              <meshStandardMaterial
                color="#47518a"
                emissive="#333c6e"
                emissiveIntensity={0.3}
                transparent
                opacity={0.82}
                roughness={0.9}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Stylized City Airship / Blimp ("Build · Secure · Innovate") */}
      <group ref={blimpRef} position={[38, 45, -45]}>
        {/* Main hull */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[2.8, 9.5, 8, 16]} />
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.55}
            roughness={0.3}
          />
        </mesh>
        {/* Amber glowing belt */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[2.86, 2.86, 8.2, 16, 1, true]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.45}
            transparent
            opacity={0.35}
          />
        </mesh>
        {/* Dual side banners */}
        <mesh position={[0, 0, 2.95]}>
          <planeGeometry args={[8.8, 1.65]} />
          <meshBasicMaterial map={blimpBannerTex} />
        </mesh>
        <mesh position={[0, 0, -2.95]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[8.8, 1.65]} />
          <meshBasicMaterial map={blimpBannerTex} />
        </mesh>
        {/* Gondola */}
        <mesh position={[0, -3.2, 0]}>
          <boxGeometry args={[4.4, 1.1, 1.4]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive="#38bdf8"
            emissiveIntensity={0.5}
          />
        </mesh>
        {/* Tail fins */}
        <mesh position={[-6.4, 1.8, 0]} rotation={[0, 0, 0.35]}>
          <boxGeometry args={[2.2, 2.4, 0.22]} />
          <meshStandardMaterial color="#f59e0b" />
        </mesh>
        <mesh position={[-6.4, 0, 1.6]} rotation={[0.35, 0, 0]}>
          <boxGeometry args={[2.2, 0.22, 2.2]} />
          <meshStandardMaterial color="#f59e0b" />
        </mesh>
        <mesh position={[-6.4, 0, -1.6]} rotation={[-0.35, 0, 0]}>
          <boxGeometry args={[2.2, 0.22, 2.2]} />
          <meshStandardMaterial color="#f59e0b" />
        </mesh>
      </group>

      {/* Distant atmospheric skyline ring */}
      <instancedMesh
        ref={skylineRef}
        args={[undefined, undefined, distantTowers.length]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#111a33"
          roughness={0.82}
          metalness={0.25}
        />
      </instancedMesh>
    </group>
  );
}
