"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  BUILDING_COLLIDERS,
  CITY_BOUNDS,
  JOURNEY_STOPS,
} from "@/lib/cityData";
import {
  characterPose,
  useJourneyStore,
} from "@/hooks/useJourneyStore";
import { useKeyboardControls } from "@/hooks/useKeyboardControls";

export const cameraRigState = {
  azimuthYaw: 0,
};

function shortestAngleDiff(current: number, target: number): number {
  let diff = (target - current) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

function resolveGroundElevation(x: number, z: number): number {
  // Contact Skydeck elevated surface
  if (Math.abs(x) <= 10.8 && z <= -116 && z >= -132) {
    return 3.2;
  }
  // Sloped ramp from Z=-104 (0.15) to Z=-116 (3.2)
  if (Math.abs(x) <= 3.1 && z < -104 && z > -116) {
    const t = (-104 - z) / 12.0;
    return THREE.MathUtils.lerp(0.15, 3.2, Math.max(0, Math.min(1, t)));
  }
  return 0.15;
}

function collidesWithBuildings(x: number, z: number, radius = 0.65): boolean {
  if (
    x < CITY_BOUNDS.minX ||
    x > CITY_BOUNDS.maxX ||
    z < CITY_BOUNDS.minZ ||
    z > CITY_BOUNDS.maxZ
  ) {
    return true;
  }
  // Prevent stepping off the elevated Skydeck drop-off except down the ramp
  if (z < -115.6 && Math.abs(x) > 3.0 && Math.abs(x) > 10.2) {
    return true;
  }
  if (z < -115.6 && z > -116.5 && Math.abs(x) > 3.0) {
    return true;
  }
  for (const b of BUILDING_COLLIDERS) {
    if (
      x + radius > b.minX &&
      x - radius < b.maxX &&
      z + radius > b.minZ &&
      z - radius < b.maxZ
    ) {
      return true;
    }
  }
  return false;
}

export function JourneyManager() {
  const phase = useJourneyStore((s) => s.phase);
  const mode = useJourneyStore((s) => s.mode);
  const currentStopIndex = useJourneyStore((s) => s.currentStopIndex);
  const teleportNonce = useJourneyStore((s) => s.teleportNonce);
  const projectOpenedManually = useJourneyStore((s) => s.projectOpenedManually);

  const subWaypointRef = useRef(0);
  const dwellElapsedRef = useRef(0);
  const lastProgressSentRef = useRef(0);
  const keysRef = useKeyboardControls(mode === "manual");

  // Reset sub-waypoint index when changing guided stop
  useEffect(() => {
    subWaypointRef.current = 0;
    dwellElapsedRef.current = 0;
    lastProgressSentRef.current = 0;
    useJourneyStore.getState().setDwellProgress(0);
  }, [currentStopIndex, teleportNonce]);

  // Open project interior showcase slightly after Sudhanva arrives at a Project Skyscraper
  useEffect(() => {
    if (phase !== "presenting" || mode !== "guided") return;
    const stop = JOURNEY_STOPS[currentStopIndex];
    if (!stop?.projectId) return;

    const timer = window.setTimeout(() => {
      const latest = useJourneyStore.getState();
      if (
        latest.phase === "presenting" &&
        latest.mode === "guided" &&
        latest.currentStopIndex === currentStopIndex
      ) {
        latest.openProjectShowcase(stop.projectId!, false);
      }
    }, 850);

    return () => window.clearTimeout(timer);
  }, [phase, mode, currentStopIndex]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = useJourneyStore.getState();
    const stop = JOURNEY_STOPS[store.currentStopIndex];

    // 1. Intro or Welcome state
    if (store.phase === "intro" || store.phase === "welcome") {
      const diff = shortestAngleDiff(characterPose.yaw, stop.arrivalYaw);
      characterPose.yaw += diff * Math.min(1, dt * 6);
      characterPose.speed = 0;
      characterPose.anim = "wave";
      return;
    }

    // 2. Manual exploration mode (WASD / Arrow keys / Touch Joystick)
    if (store.mode === "manual") {
      if (store.activeProjectId) {
        characterPose.speed = 0;
        characterPose.anim = "interact";
        return;
      }

      const keys = keysRef.current;
      const joy = store.mobileMove;
      let inputX = (keys.right ? 1 : 0) - (keys.left ? 1 : 0) + joy.x;
      let inputZ = (keys.backward ? 1 : 0) - (keys.forward ? 1 : 0) - joy.y;

      const len = Math.hypot(inputX, inputZ);
      if (len > 0.05) {
        inputX /= Math.max(1, len);
        inputZ /= Math.max(1, len);

        // Rotate input vector by camera azimuth so W moves forward in view direction
        const sinA = Math.sin(cameraRigState.azimuthYaw);
        const cosA = Math.cos(cameraRigState.azimuthYaw);
        const worldDX = inputX * cosA + inputZ * sinA;
        const worldDZ = -inputX * sinA + inputZ * cosA;

        const speed = keys.sprint ? 11.5 : 7.8;
        const nextX = characterPose.x + worldDX * speed * dt;
        const nextZ = characterPose.z + worldDZ * speed * dt;

        // Axis-separated sliding collision
        if (!collidesWithBuildings(nextX, characterPose.z)) {
          characterPose.x = nextX;
        }
        if (!collidesWithBuildings(characterPose.x, nextZ)) {
          characterPose.z = nextZ;
        }

        characterPose.y = resolveGroundElevation(
          characterPose.x,
          characterPose.z
        );

        const targetYaw = Math.atan2(worldDX, worldDZ);
        const diff = shortestAngleDiff(characterPose.yaw, targetYaw);
        characterPose.yaw += diff * Math.min(1, dt * 12);
        characterPose.speed = speed;
        characterPose.anim = "walk";
      } else {
        characterPose.speed = 0;
        characterPose.anim = "idle";
      }
      return;
    }

    // 3. Guided Walking Mode
    if (store.phase === "walking" && stop) {
      const pts = stop.pathPoints;
      const subIdx = Math.min(subWaypointRef.current, pts.length - 1);
      const target = pts[subIdx];

      const dx = target[0] - characterPose.x;
      const dy = target[1] - characterPose.y;
      const dz = target[2] - characterPose.z;
      const horizDist = Math.hypot(dx, dz);

      if (horizDist < 0.28) {
        characterPose.x = target[0];
        characterPose.y = target[1];
        characterPose.z = target[2];

        if (subIdx < pts.length - 1) {
          subWaypointRef.current = subIdx + 1;
        } else {
          // Arrived at destination stop
          characterPose.speed = 0;
          characterPose.anim = stop.arrivalAnimation;
          if (stop.id === "contact-skydeck") {
            store.setPhase("completed");
          } else {
            store.setPhase("presenting");
          }
        }
        return;
      }

      const walkSpeed = 8.4;
      const step = Math.min(horizDist, walkSpeed * dt);
      const nx = dx / horizDist;
      const nz = dz / horizDist;

      characterPose.x += nx * step;
      characterPose.z += nz * step;
      characterPose.y += dy * Math.min(1, (step / Math.max(horizDist, 0.001)) * 1.1);

      const desiredYaw = Math.atan2(nx, nz);
      const angleDiff = shortestAngleDiff(characterPose.yaw, desiredYaw);
      characterPose.yaw += angleDiff * Math.min(1, dt * 10);
      characterPose.speed = walkSpeed;
      characterPose.anim = Math.abs(angleDiff) > 0.45 ? "turn" : "walk";
      return;
    }

    // 4. Guided Presenting Mode -> smooth yaw alignment + auto-advance dwell timer
    if (store.phase === "presenting" && stop) {
      const diff = shortestAngleDiff(characterPose.yaw, stop.arrivalYaw);
      characterPose.yaw += diff * Math.min(1, dt * 7);
      characterPose.speed = 0;
      characterPose.anim = stop.arrivalAnimation;

      if (!projectOpenedManually) {
        dwellElapsedRef.current += dt * 1000;
        const progress = Math.min(1, dwellElapsedRef.current / stop.dwellMs);
        if (Math.abs(progress - lastProgressSentRef.current) > 0.04 || progress >= 1) {
          lastProgressSentRef.current = progress;
          store.setDwellProgress(progress);
        }
        if (dwellElapsedRef.current >= stop.dwellMs) {
          dwellElapsedRef.current = 0;
          store.nextStop();
        }
      }
      return;
    }

    // 5. Completed or Paused
    if (store.phase === "completed" && stop) {
      const diff = shortestAngleDiff(characterPose.yaw, stop.arrivalYaw);
      characterPose.yaw += diff * Math.min(1, dt * 6);
      characterPose.speed = 0;
      characterPose.anim = "wave";
    } else {
      characterPose.speed = 0;
      characterPose.anim = "idle";
    }
  });

  return null;
}
