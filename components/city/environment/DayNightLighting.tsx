"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";
import { dayNightState, useDayNightStore } from "@/hooks/useDayNightStore";

const DAY_FOG = new THREE.Color("#7cb8f7");
const DUSK_FOG = new THREE.Color("#63599c");
const NIGHT_FOG = new THREE.Color(CITY_THEME.sky.fog);

const DAY_SUN = new THREE.Color("#fffbeb");
const DUSK_SUN = new THREE.Color("#fb923c");
const NIGHT_SUN = new THREE.Color("#93c5fd");

const DAY_HEMI_SKY = new THREE.Color("#e0f2fe");
const NIGHT_HEMI_SKY = new THREE.Color(CITY_THEME.lighting.hemiSky);

export function DayNightLighting() {
  const { scene } = useThree();
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);
  const lastLabelRef = useRef<string>("Sunset");

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = useDayNightStore.getState();

    if (store.mode === "auto") {
      // Smooth 70-second scenic full cycle
      dayNightState.timeOfDay = (dayNightState.timeOfDay + dt / 70) % 1;
    } else if (store.mode === "day") {
      dayNightState.timeOfDay = THREE.MathUtils.lerp(dayNightState.timeOfDay, 0.25, Math.min(1, dt * 3));
    } else {
      dayNightState.timeOfDay = THREE.MathUtils.lerp(dayNightState.timeOfDay, 0.75, Math.min(1, dt * 3));
    }

    const t = dayNightState.timeOfDay;
    // sunHeight: +1 at noon (0.25), 0 at dawn/dusk (0, 0.5), -1 at midnight (0.75)
    const sunAngle = t * Math.PI * 2;
    const sunHeight = Math.sin(sunAngle);

    // nightFactor: 0 in full day, 1 in full night
    const nightFactor = THREE.MathUtils.clamp(0.5 - sunHeight * 0.72, 0, 1);
    dayNightState.nightFactor = nightFactor;

    // Update UI phase label smoothly without per-frame React churn
    const nextLabel: "Day" | "Sunset" | "Night" | "Dawn" =
      sunHeight > 0.35
        ? "Day"
        : sunHeight < -0.35
          ? "Night"
          : t < 0.25 || t > 0.85
            ? "Dawn"
            : "Sunset";

    if (nextLabel !== lastLabelRef.current) {
      lastLabelRef.current = nextLabel;
      store.setDisplayLabel(nextLabel);
    }

    // Smooth dusk warmth weight (peaks near sunHeight = 0)
    const duskWeight = Math.exp(-Math.pow(sunHeight / 0.34, 2));

    // Fog color interpolation
    if (scene.fog instanceof THREE.Fog) {
      const targetFog = DAY_FOG.clone()
        .lerp(NIGHT_FOG, nightFactor)
        .lerp(DUSK_FOG, duskWeight * 0.65);
      scene.fog.color.copy(targetFog);
    }

    // Primary Sun / Moon Directional Light arcing across sky
    if (dirLightRef.current) {
      const orbitR = 135;
      dirLightRef.current.position.set(
        Math.cos(sunAngle) * orbitR,
        Math.max(26, Math.abs(sunHeight) * 110 + 28),
        68
      );
      dirLightRef.current.intensity = THREE.MathUtils.lerp(2.1, 1.35, nightFactor);
      dirLightRef.current.color
        .copy(DAY_SUN)
        .lerp(NIGHT_SUN, nightFactor)
        .lerp(DUSK_SUN, duskWeight * 0.75);
    }

    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(0.35, 0.8, nightFactor);
    }

    if (hemiLightRef.current) {
      hemiLightRef.current.color.copy(DAY_HEMI_SKY).lerp(NIGHT_HEMI_SKY, nightFactor);
      hemiLightRef.current.intensity = THREE.MathUtils.lerp(1.45, 0.95, nightFactor);
    }
  });

  return (
    <>
      <fog attach="fog" args={["#63599c", 130, 420]} />
      <hemisphereLight
        ref={hemiLightRef}
        args={["#e0f2fe", CITY_THEME.lighting.hemiGround, 1.25]}
      />
      <directionalLight
        ref={dirLightRef}
        position={[75, 95, 68]}
        intensity={1.7}
        color="#fde68a"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={10}
        shadow-camera-far={380}
        shadow-camera-left={-145}
        shadow-camera-right={145}
        shadow-camera-top={145}
        shadow-camera-bottom={-145}
        shadow-bias={-0.0004}
      />
      <directionalLight
        ref={rimLightRef}
        position={[-75, 52, -85]}
        intensity={0.65}
        color={CITY_THEME.lighting.rimColor}
      />
    </>
  );
}
