"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { JOURNEY_STOPS } from "@/lib/cityData";
import { characterPose, useJourneyStore } from "@/hooks/useJourneyStore";
import { cameraRigState } from "./JourneyManager";

export function CameraRig() {
  const { camera } = useThree();
  const mode = useJourneyStore((s) => s.mode);
  const activeProjectId = useJourneyStore((s) => s.activeProjectId);
  const teleportNonce = useJourneyStore((s) => s.teleportNonce);
  const orbitRef = useRef<OrbitControlsImpl>(null);

  const desiredPos = useRef(new THREE.Vector3(1.1, 3.35, 41.8));
  const desiredTarget = useRef(new THREE.Vector3(0, 4.35, 9));
  const smoothTarget = useRef(new THREE.Vector3(0, 4.35, 9));

  // Snap camera gracefully when jumping directly to a stop or restarting
  useEffect(() => {
    const store = useJourneyStore.getState();
    const stop = JOURNEY_STOPS[store.currentStopIndex];
    if (!stop) return;
    const camPos = new THREE.Vector3(
      characterPose.x + stop.cameraOffset[0],
      characterPose.y + stop.cameraOffset[1],
      characterPose.z + stop.cameraOffset[2]
    );
    const lookTarget = new THREE.Vector3(
      characterPose.x + stop.lookAtOffset[0],
      characterPose.y + stop.lookAtOffset[1],
      characterPose.z + stop.lookAtOffset[2]
    );
    camera.position.copy(camPos);
    smoothTarget.current.copy(lookTarget);
    camera.lookAt(lookTarget);
  }, [teleportNonce, camera]);

  // Reposition orbit target smoothly when entering manual exploration
  useEffect(() => {
    if (mode === "manual" && orbitRef.current) {
      orbitRef.current.target.set(
        characterPose.x,
        characterPose.y + 1.8,
        characterPose.z
      );
      orbitRef.current.update();
    }
  }, [mode]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = useJourneyStore.getState();

    // Smooth interior framing when inspecting inside a Project Skyscraper
    if (store.activeProjectId) {
      desiredPos.current.set(1.2, 203.2, 10.6);
      desiredTarget.current.set(0.8, 202.5, -2.5);
      const alpha = 1 - Math.exp(-5.0 * dt);
      camera.position.lerp(desiredPos.current, alpha);
      smoothTarget.current.lerp(desiredTarget.current, alpha);
      camera.lookAt(smoothTarget.current);
      return;
    }

    // Track camera azimuth continuously for camera-relative WASD in manual mode
    const lookDir = new THREE.Vector3();
    camera.getWorldDirection(lookDir);
    cameraRigState.azimuthYaw = Math.atan2(-lookDir.x, -lookDir.z);

    if (store.mode === "manual") {
      if (orbitRef.current) {
        const nextTarget = desiredTarget.current.set(
          characterPose.x,
          characterPose.y + 1.8,
          characterPose.z
        );
        const deltaTarget = nextTarget.clone().sub(orbitRef.current.target);
        orbitRef.current.target.addScaledVector(deltaTarget, Math.min(1, dt * 10));
        camera.position.addScaledVector(deltaTarget, Math.min(1, dt * 10));
        orbitRef.current.update();
      }
      return;
    }

    const stop = JOURNEY_STOPS[store.currentStopIndex];
    if (!stop) return;

    if (store.phase === "walking") {
      // Smooth third-person trailing follow behind Sudhanva's heading
      const backDist = 8.8;
      const height = 4.9;
      const trailX = characterPose.x - Math.sin(characterPose.yaw) * backDist;
      const trailZ = characterPose.z - Math.cos(characterPose.yaw) * backDist;
      desiredPos.current.set(trailX, characterPose.y + height, trailZ);
      desiredTarget.current.set(
        characterPose.x + Math.sin(characterPose.yaw) * 2.4,
        characterPose.y + 2.0,
        characterPose.z + Math.cos(characterPose.yaw) * 2.4
      );
    } else if (store.phase === "welcome") {
      // Wide establishing shot behind Sudhanva framing the fountain, 5 district towers, moon & blimp
      desiredPos.current.set(
        characterPose.x + 1.1,
        characterPose.y + 3.2,
        characterPose.z + 6.8
      );
      desiredTarget.current.set(
        characterPose.x,
        characterPose.y + 4.2,
        characterPose.z - 26
      );
    } else {
      // Presenting, Paused, or Completed -> frame Sudhanva + District Landmark
      desiredPos.current.set(
        characterPose.x + stop.cameraOffset[0],
        characterPose.y + stop.cameraOffset[1],
        characterPose.z + stop.cameraOffset[2]
      );
      desiredTarget.current.set(
        characterPose.x + stop.lookAtOffset[0],
        characterPose.y + stop.lookAtOffset[1],
        characterPose.z + stop.lookAtOffset[2]
      );
    }

    const posAlpha = 1 - Math.exp(-3.4 * dt);
    const lookAlpha = 1 - Math.exp(-4.8 * dt);

    camera.position.lerp(desiredPos.current, posAlpha);
    smoothTarget.current.lerp(desiredTarget.current, lookAlpha);
    camera.lookAt(smoothTarget.current);
  });

  if (mode === "manual" && !activeProjectId) {
    return (
      <OrbitControls
        ref={orbitRef}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={5}
        maxDistance={32}
        minPolarAngle={0.25}
        maxPolarAngle={Math.PI * 0.46}
      />
    );
  }

  return null;
}
