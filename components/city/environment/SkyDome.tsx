"use client";

import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";
import { dayNightState } from "@/hooks/useDayNightStore";
import { getBlimpBannerTexture, getMoonTexture } from "@/lib/proceduralTextures";

const DAY_TOP = new THREE.Color("#1d6fe8");
const DAY_MID = new THREE.Color("#4fa3ff");
const DAY_HORIZON = new THREE.Color("#bae6fd");

const DUSK_TOP = new THREE.Color("#1b2566");
const DUSK_MID = new THREE.Color("#5c448f");
const DUSK_HORIZON = new THREE.Color("#f59e0b");

const NIGHT_TOP = new THREE.Color(CITY_THEME.sky.zenith);
const NIGHT_MID = new THREE.Color(CITY_THEME.sky.mid);
const NIGHT_HORIZON = new THREE.Color(CITY_THEME.sky.horizon);

export function SkyDome() {
  const skylineRef = useRef<THREE.InstancedMesh>(null);
  const blimpRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Group>(null);
  const starsMatRef = useRef<THREE.PointsMaterial>(null);
  const sunDiscRef = useRef<THREE.Mesh>(null);
  const moonGroupRef = useRef<THREE.Group>(null);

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
    const count = 600;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = ((i * 137.508) % 360) * (Math.PI / 180);
      const phi = 0.14 + (((i * 53) % 100) / 100) * (Math.PI * 0.44);
      const r = 300;
      positions[i * 3] = r * Math.cos(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) + 18;
      positions[i * 3 + 2] = r * Math.cos(phi) * Math.sin(theta);
    }
    return positions;
  }, []);

  const cloudClusters = useMemo(
    () => [
      { pos: [-98, 72, -155] as [number, number, number], scale: 2.0 },
      { pos: [-26, 84, -182] as [number, number, number], scale: 2.3 },
      { pos: [48, 78, -185] as [number, number, number], scale: 1.8 },
      { pos: [110, 68, -140] as [number, number, number], scale: 2.1 },
      { pos: [-128, 62, -62] as [number, number, number], scale: 1.7 },
      { pos: [122, 66, -42] as [number, number, number], scale: 1.6 },
    ],
    []
  );

  // Far Coruscant-scale distant skyline spires circling the metropolis
  const distantTowers = useMemo(() => {
    const list: { x: number; z: number; w: number; h: number; d: number }[] = [];
    const count = 110;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 175 + ((i * 31) % 62);
      const h = 32 + ((i * 37) % 92);
      const w = 11 + ((i * 9) % 12);
      const d = 11 + ((i * 13) % 12);
      list.push({
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius - 26,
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
    const elapsed = clock.getElapsedTime();
    const tod = dayNightState.timeOfDay;
    const sunAngle = tod * Math.PI * 2;
    const sunHeight = Math.sin(sunAngle);
    const nf = dayNightState.nightFactor;
    const dusk = Math.exp(-Math.pow(sunHeight / 0.34, 2));

    // Dynamic Sky Shader Colors (Day -> Sunset -> Cobalt-Azure Night)
    skyMaterial.uniforms.uTopColor.value
      .copy(DAY_TOP)
      .lerp(NIGHT_TOP, nf)
      .lerp(DUSK_TOP, dusk * 0.6);
    skyMaterial.uniforms.uMidColor.value
      .copy(DAY_MID)
      .lerp(NIGHT_MID, nf)
      .lerp(DUSK_MID, dusk * 0.65);
    skyMaterial.uniforms.uHorizonColor.value
      .copy(DAY_HORIZON)
      .lerp(NIGHT_HORIZON, nf)
      .lerp(DUSK_HORIZON, dusk * 0.55);

    if (starsMatRef.current) {
      starsMatRef.current.opacity = Math.max(0, (nf - 0.25) / 0.75) * 0.85;
    }

    // Sun & Moon arc across the horizon
    if (sunDiscRef.current) {
      const sy = Math.sin(sunAngle) * 140;
      const sx = Math.cos(sunAngle) * 165;
      sunDiscRef.current.position.set(sx, sy, -210);
      sunDiscRef.current.visible = sy > -15;
    }
    if (moonGroupRef.current) {
      const my = -Math.sin(sunAngle) * 120 + 20;
      const mx = -Math.cos(sunAngle) * 155;
      moonGroupRef.current.position.set(mx, my, -200);
      moonGroupRef.current.visible = nf > 0.25 && my > -10;
    }

    if (blimpRef.current) {
      const angle = elapsed * 0.055 + 0.45;
      const bx = 56 + Math.cos(angle) * 48;
      const bz = -78 + Math.sin(angle) * 38;
      const by = 64 + Math.sin(elapsed * 0.55) * 1.4;
      blimpRef.current.position.set(bx, by, bz);
      blimpRef.current.rotation.y = -angle;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = Math.sin(elapsed * 0.015) * 0.04;
    }
  });

  return (
    <group>
      <mesh material={skyMaterial}>
        <sphereGeometry args={[360, 32, 20]} />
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
          ref={starsMatRef}
          color="#e0f2fe"
          size={1.1}
          sizeAttenuation
          transparent
          opacity={0.4}
        />
      </points>

      {/* Luminous Sun */}
      <mesh ref={sunDiscRef} position={[90, 95, -210]}>
        <sphereGeometry args={[12, 24, 24]} />
        <meshBasicMaterial color="#fef08a" />
      </mesh>

      {/* Luminous Moon */}
      <group ref={moonGroupRef} position={[-64, 92, -200]}>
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
          <sphereGeometry args={[13.6, 24, 24]} />
          <meshBasicMaterial
            color="#7dd3fc"
            transparent
            opacity={0.14}
            side={THREE.BackSide}
          />
        </mesh>
      </group>

      {/* Stylized Roblox Low-Poly Clouds */}
      <group ref={cloudsRef}>
        {cloudClusters.map((c, idx) => (
          <group key={`cloud-${idx}`} position={c.pos} scale={c.scale}>
            <mesh>
              <boxGeometry args={[14, 3.2, 7]} />
              <meshStandardMaterial
                color="#dbeafe"
                emissive={CITY_THEME.sky.mid}
                emissiveIntensity={0.22}
                transparent
                opacity={0.85}
                roughness={0.9}
              />
            </mesh>
            <mesh position={[-3.5, 2.0, 0.6]}>
              <boxGeometry args={[7.5, 2.6, 5.5]} />
              <meshStandardMaterial
                color="#e0f2fe"
                emissive={CITY_THEME.sky.mid}
                emissiveIntensity={0.2}
                transparent
                opacity={0.82}
                roughness={0.9}
              />
            </mesh>
            <mesh position={[3.8, 1.4, -0.5]}>
              <boxGeometry args={[6.5, 2.2, 5.2]} />
              <meshStandardMaterial
                color="#e0f2fe"
                emissive={CITY_THEME.sky.mid}
                emissiveIntensity={0.2}
                transparent
                opacity={0.82}
                roughness={0.9}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Orbiting Airship / Blimp */}
      <group ref={blimpRef} position={[56, 64, -78]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[3.1, 10.5, 8, 16]} />
          <meshStandardMaterial
            color={CITY_THEME.architecture.towerBody}
            metalness={0.55}
            roughness={0.3}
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

      {/* Enormous Distant Galactic Skyline Silhouettes */}
      <instancedMesh
        ref={skylineRef}
        args={[undefined, undefined, distantTowers.length]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={CITY_THEME.architecture.towerSilhouetteDark}
          roughness={0.82}
          metalness={0.25}
        />
      </instancedMesh>
    </group>
  );
}
