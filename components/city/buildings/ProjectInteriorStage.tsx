"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { projects } from "@/lib/data";
import { getPlazaTileTexture, getSignageTexture } from "@/lib/proceduralTextures";

export function ProjectInteriorStage({ projectId }: { projectId: string | null }) {
  const holoRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const project = useMemo(
    () => projects.find((p) => p.id === projectId) ?? null,
    [projectId]
  );

  const tileTex = useMemo(() => getPlazaTileTexture(), []);

  const accent = useMemo(() => {
    if (!project) return "#38bdf8";
    switch (project.domain) {
      case "Network Security":
        return "#f59e0b";
      case "AI Engineering":
        return "#8b5cf6";
      case "Backend & Systems":
        return "#38bdf8";
      case "Data Science":
        return "#10b981";
      default:
        return "#14b8a6";
    }
  }, [project]);

  const signTex = useMemo(() => {
    if (!project) return null;
    return getSignageTexture(project.shortTitle, project.domain, accent);
  }, [project, accent]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (holoRef.current) {
      holoRef.current.rotation.y += delta * 0.65;
      holoRef.current.position.y = 2.6 + Math.sin(t * 2.0) * 0.16;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.45;
    }
  });

  if (!project || !signTex) return null;

  return (
    <group position={[0, 200, 0]}>
      {/* Interior Gallery Floor */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[20, 0.3, 16]} />
        <meshStandardMaterial map={tileTex} color="#1e293b" roughness={0.45} metalness={0.25} />
      </mesh>

      {/* Ceiling & Back Architectural Glass Wall */}
      <mesh position={[0, 8.2, 0]}>
        <boxGeometry args={[20, 0.3, 16]} />
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </mesh>
      <mesh position={[0, 4.1, -7.8]}>
        <boxGeometry args={[20, 8.2, 0.35]} />
        <meshStandardMaterial color="#111a33" metalness={0.5} roughness={0.3} />
      </mesh>
      <mesh position={[-9.8, 4.1, 0]}>
        <boxGeometry args={[0.35, 8.2, 16]} />
        <meshStandardMaterial color="#16213e" metalness={0.45} roughness={0.35} />
      </mesh>
      <mesh position={[9.8, 4.1, 0]}>
        <boxGeometry args={[0.35, 8.2, 16]} />
        <meshStandardMaterial color="#16213e" metalness={0.45} roughness={0.35} />
      </mesh>

      {/* Illuminated Architectural Columns */}
      {[-7.2, 7.2].map((cx, i) => (
        <group key={`int-col-${i}`} position={[cx, 4.1, -6.2]}>
          <mesh>
            <boxGeometry args={[0.75, 8.0, 0.75]} />
            <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.4]}>
            <boxGeometry args={[0.14, 7.2, 0.08]} />
            <meshStandardMaterial
              color={accent}
              emissive={accent}
              emissiveIntensity={1.4}
            />
          </mesh>
        </group>
      ))}

      {/* Back Wall Illuminated Project Banner */}
      <mesh position={[-2.2, 5.1, -7.52]}>
        <planeGeometry args={[9.2, 2.3]} />
        <meshBasicMaterial map={signTex} />
      </mesh>

      {/* Hologram Display Pedestal (positioned cleanly on left side of viewport) */}
      <group position={[-2.4, 0.15, -1.6]}>
        <mesh position={[0, 0.55, 0]}>
          <cylinderGeometry args={[1.65, 1.95, 1.1, 8]} />
          <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.22} />
        </mesh>
        <mesh position={[0, 1.12, 0]}>
          <cylinderGeometry args={[1.45, 1.45, 0.08, 24]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={1.6}
          />
        </mesh>

        {/* Rotating Hologram Ring */}
        <mesh ref={ringRef} position={[0, 2.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.55, 0.06, 10, 32]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={1.5}
          />
        </mesh>

        {/* Domain-Specific 3D Hologram Core */}
        <group ref={holoRef} position={[0, 2.6, 0]}>
          {project.domain === "Network Security" ? (
            <>
              <mesh>
                <octahedronGeometry args={[0.95, 0]} />
                <meshStandardMaterial
                  color={accent}
                  emissive={accent}
                  emissiveIntensity={1.2}
                  wireframe
                />
              </mesh>
              <mesh>
                <boxGeometry args={[0.65, 0.65, 0.65]} />
                <meshStandardMaterial
                  color="#fb7185"
                  emissive="#f43f5e"
                  emissiveIntensity={1.5}
                />
              </mesh>
            </>
          ) : project.domain === "AI Engineering" ? (
            <>
              <mesh>
                <icosahedronGeometry args={[0.9, 1]} />
                <meshStandardMaterial
                  color={accent}
                  emissive={accent}
                  emissiveIntensity={1.3}
                  wireframe
                />
              </mesh>
              <mesh>
                <sphereGeometry args={[0.42, 16, 16]} />
                <meshStandardMaterial
                  color="#38bdf8"
                  emissive="#38bdf8"
                  emissiveIntensity={1.8}
                />
              </mesh>
            </>
          ) : (
            <>
              {/* Stacked Server / Data Nodes */}
              {[-0.45, 0, 0.45].map((yOff, idx) => (
                <mesh key={`srv-${idx}`} position={[0, yOff, 0]}>
                  <boxGeometry args={[1.3, 0.28, 1.0]} />
                  <meshStandardMaterial
                    color={accent}
                    emissive={accent}
                    emissiveIntensity={0.85}
                    metalness={0.6}
                  />
                </mesh>
              ))}
            </>
          )}
        </group>
      </group>

      {/* Interior Stage Lighting */}
      <pointLight position={[-2.4, 5.5, 1.5]} intensity={24} distance={22} color={accent} />
      <pointLight position={[3, 6, 3]} intensity={14} distance={22} color="#e2e8f0" />
    </group>
  );
}
