"use client";

import { useEffect, useState } from "react";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";

interface ProfilePortraitFrameProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  width: number;
  height: number;
  accentColor?: string;
}

export function ProfilePortraitFrame({
  position,
  rotation = [0, 0, 0],
  width,
  height,
  accentColor = CITY_THEME.accents.cyan,
}: ProfilePortraitFrameProps) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(
      "/images/profile.jpg",
      (loaded) => {
        if (!active) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.needsUpdate = true;
        setTexture(loaded);
      },
      undefined,
      () => {
        /* fallback solid frame if image fails to load */
      }
    );

    return () => {
      active = false;
      setTexture((prev) => {
        prev?.dispose();
        return null;
      });
    };
  }, []);

  return (
    <group position={position} rotation={rotation}>
      {/* Illuminated Backing Frame */}
      <mesh position={[0, 0, -0.06]} castShadow>
        <boxGeometry args={[width + 0.8, height + 0.8, 0.35]} />
        <meshStandardMaterial
          color="#0b1436"
          emissive={accentColor}
          emissiveIntensity={0.32}
          metalness={0.75}
          roughness={0.2}
        />
      </mesh>
      {/* Glowing Outer Rim */}
      <mesh position={[0, 0, 0.04]}>
        <boxGeometry args={[width + 0.36, height + 0.36, 0.08]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.15}
        />
      </mesh>
      {/* Sudhanva's Actual Photo Display */}
      <mesh position={[0, 0, 0.14]}>
        <planeGeometry args={[width, height]} />
        {texture ? (
          <meshBasicMaterial map={texture} />
        ) : (
          <meshStandardMaterial color="#1e293b" />
        )}
      </mesh>
    </group>
  );
}
