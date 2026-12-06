"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  COMPANION_PROJECT_BUILDINGS,
  FLAGSHIP_SKYSCRAPERS,
  type CompanionProjectSpec,
} from "@/lib/cityData";
import { projects, type Project } from "@/lib/data";
import {
  getSignageTexture,
  getWindowGridTexture,
} from "@/lib/proceduralTextures";
import { ProjectSkyscraper } from "./ProjectSkyscraper";

interface ProjectDistrictProps {
  activeProjectId: string | null;
  onSelectProject: (projectId: string) => void;
}

function CompanionBuilding({
  spec,
  project,
  isActive,
  onSelectProject,
}: {
  spec: CompanionProjectSpec;
  project: Project;
  isActive: boolean;
  onSelectProject: (id: string) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const ringRef = useRef<THREE.Mesh>(null);

  const facadeTex = useMemo(
    () => getWindowGridTexture(spec.accentColor, "banded", Math.round(spec.height)),
    [spec.accentColor, spec.height]
  );
  const signTex = useMemo(
    () => getSignageTexture(project.shortTitle, project.domain, spec.accentColor),
    [project.shortTitle, project.domain, spec.accentColor]
  );

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.y += delta * 0.7;
      ringRef.current.rotation.z += delta * 0.25;
    }
  });

  return (
    <group
      position={[spec.position[0], 0.15, spec.position[2]]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectProject(project.id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      <mesh position={[0, spec.height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[spec.width, spec.height, spec.depth]} />
        <meshStandardMaterial
          map={facadeTex}
          color="#17233a"
          metalness={0.62}
          roughness={0.28}
        />
      </mesh>

      {/* Distinct rooftop accent */}
      <mesh position={[0, spec.height + 0.2, 0]}>
        <boxGeometry args={[spec.width * 0.82, 0.4, spec.depth * 0.82]} />
        <meshStandardMaterial
          color={spec.accentColor}
          emissive={spec.accentColor}
          emissiveIntensity={hovered || isActive ? 1.5 : 0.7}
        />
      </mesh>

      {/* Special rotating galaxy sculpture for Spiral 3D Simulation */}
      {project.id === "spiral-galaxy-sim" && (
        <mesh ref={ringRef} position={[0, spec.height + 2.4, 0]} rotation={[0.45, 0, 0.2]}>
          <torusGeometry args={[2.2, 0.12, 10, 32]} />
          <meshStandardMaterial
            color="#c084fc"
            emissive="#a855f7"
            emissiveIntensity={1.6}
          />
        </mesh>
      )}

      {/* Exterior readable sign */}
      <mesh position={[0, spec.height * 0.65, spec.depth / 2 + 0.08]}>
        <planeGeometry args={[spec.width * 0.88, 1.75]} />
        <meshBasicMaterial map={signTex} />
      </mesh>
    </group>
  );
}

export function ProjectDistrict({
  activeProjectId,
  onSelectProject,
}: ProjectDistrictProps) {
  const projectMap = useMemo(() => {
    const map = new Map<string, Project>();
    projects.forEach((p) => map.set(p.id, p));
    return map;
  }, []);

  const systemsSign = useMemo(
    () =>
      getSignageTexture(
        "SYSTEMS & TESTING LAB",
        "FastAPI · SQLAlchemy · pytest",
        "#f59e0b"
      ),
    []
  );

  return (
    <group>
      {/* 7 Flagship Project Skyscrapers */}
      {FLAGSHIP_SKYSCRAPERS.map((spec) => {
        const project = projectMap.get(spec.projectId);
        if (!project) return null;
        return (
          <ProjectSkyscraper
            key={spec.projectId}
            spec={spec}
            project={project}
            isActive={activeProjectId === spec.projectId}
            onSelectProject={onSelectProject}
          />
        );
      })}

      {/* 5 Mid/Low-Rise Companion Project Structures for Skyline Variety */}
      {COMPANION_PROJECT_BUILDINGS.map((spec) => {
        const project = projectMap.get(spec.projectId);
        if (!project) return null;
        return (
          <CompanionBuilding
            key={spec.projectId}
            spec={spec}
            project={project}
            isActive={activeProjectId === spec.projectId}
            onSelectProject={onSelectProject}
          />
        );
      })}

      {/* Compact Systems & Testing Pavilion in Software Engineering Block */}
      <group position={[-104, 0.15, -61]}>
        <mesh position={[0, 3.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[7.2, 7.2, 7.2]} />
          <meshStandardMaterial color="#1c263b" metalness={0.55} roughness={0.35} />
        </mesh>
        <mesh position={[0, 7.4, 0]}>
          <boxGeometry args={[6.2, 0.35, 6.2]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.9}
          />
        </mesh>
        <mesh position={[0, 4.8, 3.66]}>
          <planeGeometry args={[6.2, 1.55]} />
          <meshBasicMaterial map={systemsSign} />
        </mesh>
      </group>
    </group>
  );
}
