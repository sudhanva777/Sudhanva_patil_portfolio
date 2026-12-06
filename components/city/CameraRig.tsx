"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { JOURNEY_STOPS } from "@/lib/cityData";
import { characterPose, useJourneyStore } from "@/hooks/useJourneyStore";
import { cameraRigState } from "./JourneyManager";

const INTRO_DURATION_S = 7.5;

export function CameraRig() {
  const { camera } = useThree();
  const mode = useJourneyStore((s) => s.mode);
  const phase = useJourneyStore((s) => s.phase);
  const activeProjectId = useJourneyStore((s) => s.activeProjectId);
  const teleportNonce = useJourneyStore((s) => s.teleportNonce);
  const orbitRef = useRef<OrbitControlsImpl>(null);

  const desiredPos = useRef(new THREE.Vector3(-68, 62, 86));
  const desiredTarget = useRef(new THREE.Vector3(0, 14, -40));
  const smoothTarget = useRef(new THREE.Vector3(0, 14, -40));
  const introElapsedRef = useRef(0);

  const introPosCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-68, 62, 86),
        new THREE.Vector3(52, 36, 12),
        new THREE.Vector3(20, 13, 24),
        new THREE.Vector3(-8, 5.4, 52),
        new THREE.Vector3(1.5, 3.75, 70.2),
      ]),
    []
  );

  const introLookCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 14, -40),
        new THREE.Vector3(0, 12, -44),
        new THREE.Vector3(0, 3.5, 22),
        new THREE.Vector3(0, 4.5, 42),
        new THREE.Vector3(0, 5.35, 24),
      ]),
    []
  );

  useEffect(() => {
    if (phase === "intro") {
      introElapsedRef.current = 0;
    }
  }, [phase]);

  // Snap camera gracefully when jumping directly to a stop or skipping intro
  useEffect(() => {
    const store = useJourneyStore.getState();
    if (store.phase === "intro") return;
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

    // 1. Cinematic Opening Aerial Flyover Sequence
    if (store.phase === "intro") {
      introElapsedRef.current += dt;
      const rawT = Math.min(1, introElapsedRef.current / INTRO_DURATION_S);
      // Smooth ease-in-out
      const t = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

      introPosCurve.getPointAt(t, desiredPos.current);
      introLookCurve.getPointAt(t, desiredTarget.current);

      camera.position.lerp(desiredPos.current, 1 - Math.exp(-6.0 * dt));
      smoothTarget.current.lerp(desiredTarget.current, 1 - Math.exp(-6.0 * dt));
      camera.lookAt(smoothTarget.current);

      if (rawT >= 1) {
        store.setPhase("welcome");
      }
      return;
    }

    // 2. Smooth interior framing when inspecting inside a Project Skyscraper
    if (store.activeProjectId) {
      desiredPos.current.set(1.2, 203.2, 10.6);
      desiredTarget.current.set(0.8, 202.5, -2.5);
      const alpha = 1 - Math.exp(-5.0 * dt);
      camera.position.lerp(desiredPos.current, alpha);
      smoothTarget.current.lerp(desiredTarget.current, alpha);
      camera.lookAt(smoothTarget.current);
      return;
    }

    const lookDir = new THREE.Vector3();
    camera.getWorldDirection(lookDir);
    cameraRigState.azimuthYaw = Math.atan2(-lookDir.x, -lookDir.z);

    // 3. Manual Exploration Mode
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
      const backDist = 10.5;
      const height = 5.6;
      const trailX = characterPose.x - Math.sin(characterPose.yaw) * backDist;
      const trailZ = characterPose.z - Math.cos(characterPose.yaw) * backDist;
      desiredPos.current.set(trailX, characterPose.y + height, trailZ);
      desiredTarget.current.set(
        characterPose.x + Math.sin(characterPose.yaw) * 3.0,
        characterPose.y + 2.2,
        characterPose.z + Math.cos(characterPose.yaw) * 3.0
      );
    } else if (store.phase === "welcome") {
      desiredPos.current.set(
        characterPose.x + 1.5,
        characterPose.y + 3.6,
        characterPose.z + 8.2
      );
      desiredTarget.current.set(
        characterPose.x,
        characterPose.y + 5.2,
        characterPose.z - 38
      );
    } else {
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
        maxDistance={42}
        minPolarAngle={0.22}
        maxPolarAngle={Math.PI * 0.46}
      />
    );
  }

  return null;
}
