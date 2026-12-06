"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { CITY_THEME } from "@/lib/cityTheme";
import { characterPose } from "@/hooks/useJourneyStore";
import {
  getCharacterFaceTexture,
  getHoodieBackTexture,
  getHoodieFrontTexture,
} from "@/lib/proceduralTextures";

export function SudhanvaCharacter() {
  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const leftForearmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const rightForearmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const leftKneeRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const rightKneeRef = useRef<THREE.Group>(null);

  const faceTex = useMemo(() => getCharacterFaceTexture(), []);
  const hoodieFrontTex = useMemo(() => getHoodieFrontTexture(), []);
  const hoodieBackTex = useMemo(() => getHoodieBackTexture(), []);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const blend = 1 - Math.exp(-11 * dt);

    if (rootRef.current) {
      rootRef.current.position.set(
        characterPose.x,
        characterPose.y,
        characterPose.z
      );
      rootRef.current.rotation.y = characterPose.yaw;
    }

    const anim = characterPose.anim;
    const speedFactor = Math.min(characterPose.speed / 6.5, 1.2);

    let bodyY = 0;
    let bodyPitch = 0;
    let headPitch = 0;
    let headYaw = 0;
    let lArmX = 0;
    let lArmZ = 0.09;
    let lForearmX = -0.12;
    let rArmX = 0;
    let rArmZ = -0.09;
    let rForearmX = -0.12;
    let rForearmZ = 0;
    let lLegX = 0;
    let lKneeX = 0;
    let rLegX = 0;
    let rKneeX = 0;

    if (anim === "walk" || anim === "turn") {
      const freq = 9.2;
      const phase = t * freq;
      const swing = Math.sin(phase) * 0.58 * Math.max(0.45, speedFactor);
      const bob = Math.abs(Math.sin(phase)) * 0.065;
      bodyY = bob;
      bodyPitch = 0.065;

      lLegX = swing;
      rLegX = -swing;
      // Natural smooth R15 knee bend on back-swing / lift
      lKneeX = Math.max(0, -Math.sin(phase - 0.35)) * 0.55;
      rKneeX = Math.max(0, Math.sin(phase - 0.35)) * 0.55;

      lArmX = -swing * 0.78;
      rArmX = swing * 0.78;
      lForearmX = -0.28 - Math.max(0, -lArmX) * 0.35;
      rForearmX = -0.28 - Math.max(0, -rArmX) * 0.35;

      headYaw = anim === "turn" ? Math.sin(t * 4) * 0.14 : 0;
    } else if (anim === "wave") {
      bodyY = Math.sin(t * 2.2) * 0.025;
      headYaw = Math.sin(t * 1.1) * 0.16;
      headPitch = -0.04;
      rArmX = -0.22;
      rArmZ = -2.25 + Math.sin(t * 6.2) * 0.22;
      rForearmX = -0.28;
      rForearmZ = -0.26 + Math.sin(t * 6.2) * 0.32;
      lArmZ = 0.13 + Math.sin(t * 2.2) * 0.04;
      lForearmX = -0.18;
    } else if (anim === "interact") {
      bodyY = Math.sin(t * 2.4) * 0.022;
      headYaw = Math.sin(t * 1.5) * 0.14;
      headPitch = -0.05;
      rArmX = -0.9 + Math.sin(t * 3.0) * 0.14;
      rArmZ = -0.26;
      rForearmX = -0.35;
      lArmX = -0.28 + Math.cos(t * 2.4) * 0.08;
      lArmZ = 0.14;
      lForearmX = -0.22;
    } else {
      bodyY = Math.sin(t * 2.1) * 0.02;
      headYaw = Math.sin(t * 0.85) * 0.14;
      lArmX = Math.sin(t * 2.1) * 0.035;
      rArmX = -Math.sin(t * 2.1) * 0.035;
      lForearmX = -0.14;
      rForearmX = -0.14;
    }

    if (bodyRef.current) {
      bodyRef.current.position.y = THREE.MathUtils.lerp(bodyRef.current.position.y, bodyY, blend);
      bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, bodyPitch, blend);
    }
    if (headRef.current) {
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, headPitch, blend);
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, headYaw, blend);
    }
    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, lArmX, blend);
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, lArmZ, blend);
    }
    if (leftForearmRef.current) {
      leftForearmRef.current.rotation.x = THREE.MathUtils.lerp(leftForearmRef.current.rotation.x, lForearmX, blend);
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, rArmX, blend);
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, rArmZ, blend);
    }
    if (rightForearmRef.current) {
      rightForearmRef.current.rotation.x = THREE.MathUtils.lerp(rightForearmRef.current.rotation.x, rForearmX, blend);
      rightForearmRef.current.rotation.z = THREE.MathUtils.lerp(rightForearmRef.current.rotation.z, rForearmZ, blend);
    }
    if (leftLegRef.current) {
      leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, lLegX, blend);
    }
    if (leftKneeRef.current) {
      leftKneeRef.current.rotation.x = THREE.MathUtils.lerp(leftKneeRef.current.rotation.x, lKneeX, blend);
    }
    if (rightLegRef.current) {
      rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, rLegX, blend);
    }
    if (rightKneeRef.current) {
      rightKneeRef.current.rotation.x = THREE.MathUtils.lerp(rightKneeRef.current.rotation.x, rKneeX, blend);
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.15, 62]} rotation={[0, Math.PI - 0.18, 0]}>
      {/* Soft Ground Contact Shadow */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.72, 24]} />
        <meshBasicMaterial color="#040b24" transparent opacity={0.48} />
      </mesh>

      <group ref={bodyRef}>
        {/* Smooth Tapered Waist / Pelvis */}
        <RoundedBox
          args={[0.9, 0.28, 0.48]}
          radius={0.1}
          smoothness={4}
          position={[0, 0.94, 0]}
          castShadow
        >
          <meshStandardMaterial color="#0f172a" roughness={0.62} />
        </RoundedBox>

        {/* Smooth Beveled Hoodie Upper Torso */}
        <RoundedBox
          args={[1.02, 0.98, 0.56]}
          radius={0.14}
          smoothness={5}
          position={[0, 1.44, 0]}
          castShadow
        >
          <meshStandardMaterial color="#141b33" roughness={0.54} metalness={0.15} />
        </RoundedBox>

        {/* Hoodie Front Emblem Plate */}
        <mesh position={[0, 1.44, 0.286]}>
          <planeGeometry args={[0.82, 0.84]} />
          <meshStandardMaterial
            map={hoodieFrontTex}
            emissive={CITY_THEME.accents.cyan}
            emissiveIntensity={0.2}
            roughness={0.5}
          />
        </mesh>

        {/* Hoodie Back S-Hexagon Emblem Plate */}
        <mesh position={[0, 1.44, -0.286]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.82, 0.84]} />
          <meshStandardMaterial
            map={hoodieBackTex}
            emissive={CITY_THEME.accents.cyan}
            emissiveIntensity={0.3}
            roughness={0.48}
          />
        </mesh>

        {/* Smooth Curved Hoodie Collar & Resting Hood Fold */}
        <mesh position={[0, 1.94, 0.01]} rotation={[Math.PI / 2 + 0.18, 0, 0]} castShadow>
          <torusGeometry args={[0.25, 0.09, 10, 20]} />
          <meshStandardMaterial color="#1b2647" roughness={0.58} />
        </mesh>
        <RoundedBox
          args={[0.72, 0.22, 0.38]}
          radius={0.1}
          smoothness={4}
          position={[0, 1.93, -0.15]}
          rotation={[0.26, 0, 0]}
          castShadow
        >
          <meshStandardMaterial color="#1b2647" roughness={0.6} />
        </RoundedBox>

        {/* Smooth Neck */}
        <mesh position={[0, 1.99, 0.02]} castShadow>
          <cylinderGeometry args={[0.17, 0.19, 0.18, 16]} />
          <meshStandardMaterial color="#df9e74" roughness={0.6} />
        </mesh>

        {/* Smooth Beveled Stylized Roblox Head */}
        <group ref={headRef} position={[0, 2.41, 0]}>
          <RoundedBox args={[0.84, 0.84, 0.84]} radius={0.22} smoothness={6} castShadow>
            <meshStandardMaterial color="#df9e74" roughness={0.58} />
          </RoundedBox>

          {/* Expressive Roblox Face */}
          <mesh position={[0, 0, 0.424]}>
            <planeGeometry args={[0.64, 0.64]} />
            <meshStandardMaterial map={faceTex} roughness={0.52} />
          </mesh>

          {/* Sculpted Smooth Layered Hair (using RoundedBox & Capsules) */}
          <RoundedBox
            args={[0.9, 0.3, 0.88]}
            radius={0.14}
            smoothness={5}
            position={[0, 0.33, -0.02]}
            castShadow
          >
            <meshStandardMaterial color="#14141c" roughness={0.65} />
          </RoundedBox>
          {/* Smooth rounded back & side hair fade */}
          <RoundedBox
            args={[0.86, 0.56, 0.24]}
            radius={0.1}
            smoothness={4}
            position={[0, 0.08, -0.34]}
            castShadow
          >
            <meshStandardMaterial color="#14141c" roughness={0.65} />
          </RoundedBox>
          <RoundedBox
            args={[0.14, 0.42, 0.68]}
            radius={0.06}
            smoothness={4}
            position={[-0.39, 0.14, -0.04]}
            castShadow
          >
            <meshStandardMaterial color="#14141c" roughness={0.65} />
          </RoundedBox>
          <RoundedBox
            args={[0.14, 0.42, 0.68]}
            radius={0.06}
            smoothness={4}
            position={[0.39, 0.14, -0.04]}
            castShadow
          >
            <meshStandardMaterial color="#14141c" roughness={0.65} />
          </RoundedBox>

          {/* Smooth Swept Capsule Hair Locks & Crown Volume */}
          {[
            { pos: [-0.22, 0.46, 0.16] as [number, number, number], rot: [0.35, 0.2, 0.32] as [number, number, number] },
            { pos: [0.02, 0.49, 0.18] as [number, number, number], rot: [0.42, -0.08, 0.1] as [number, number, number] },
            { pos: [0.24, 0.45, 0.14] as [number, number, number], rot: [0.32, -0.25, -0.3] as [number, number, number] },
            { pos: [-0.14, 0.48, -0.14] as [number, number, number], rot: [-0.35, 0.15, 0.22] as [number, number, number] },
            { pos: [0.16, 0.48, -0.16] as [number, number, number], rot: [-0.35, -0.15, -0.22] as [number, number, number] },
          ].map((lock, idx) => (
            <mesh key={`lock-${idx}`} position={lock.pos} rotation={lock.rot} castShadow>
              <capsuleGeometry args={[0.12, 0.2, 6, 12]} />
              <meshStandardMaterial color="#14141c" roughness={0.65} />
            </mesh>
          ))}
        </group>

        {/* Left R15 Smooth Arm (Shoulder Sphere + Upper + Elbow + Forearm + Hand) */}
        <group ref={leftArmRef} position={[-0.68, 1.84, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.17, 14, 14]} />
            <meshStandardMaterial color="#141b33" roughness={0.54} />
          </mesh>
          <RoundedBox
            args={[0.34, 0.42, 0.36]}
            radius={0.1}
            smoothness={4}
            position={[0, -0.2, 0]}
            castShadow
          >
            <meshStandardMaterial color="#141b33" roughness={0.54} />
          </RoundedBox>
          <group ref={leftForearmRef} position={[0, -0.4, 0]}>
            <mesh>
              <sphereGeometry args={[0.15, 12, 12]} />
              <meshStandardMaterial color="#141b33" roughness={0.54} />
            </mesh>
            <RoundedBox
              args={[0.32, 0.32, 0.34]}
              radius={0.09}
              smoothness={4}
              position={[0, -0.16, 0]}
              castShadow
            >
              <meshStandardMaterial color="#141b33" roughness={0.54} />
            </RoundedBox>
            {/* Glowing Cyan Smart Wristband */}
            <mesh position={[0, -0.3, 0]}>
              <cylinderGeometry args={[0.16, 0.16, 0.08, 16]} />
              <meshStandardMaterial
                color={CITY_THEME.accents.cyan}
                emissive={CITY_THEME.accents.cyan}
                emissiveIntensity={1.5}
              />
            </mesh>
            {/* Smooth Rounded Hand */}
            <RoundedBox
              args={[0.28, 0.24, 0.28]}
              radius={0.09}
              smoothness={4}
              position={[0, -0.42, 0]}
              castShadow
            >
              <meshStandardMaterial color="#df9e74" roughness={0.6} />
            </RoundedBox>
          </group>
        </group>

        {/* Right R15 Smooth Arm */}
        <group ref={rightArmRef} position={[0.68, 1.84, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.17, 14, 14]} />
            <meshStandardMaterial color="#141b33" roughness={0.54} />
          </mesh>
          <RoundedBox
            args={[0.34, 0.42, 0.36]}
            radius={0.1}
            smoothness={4}
            position={[0, -0.2, 0]}
            castShadow
          >
            <meshStandardMaterial color="#141b33" roughness={0.54} />
          </RoundedBox>
          <group ref={rightForearmRef} position={[0, -0.4, 0]}>
            <mesh>
              <sphereGeometry args={[0.15, 12, 12]} />
              <meshStandardMaterial color="#141b33" roughness={0.54} />
            </mesh>
            <RoundedBox
              args={[0.32, 0.32, 0.34]}
              radius={0.09}
              smoothness={4}
              position={[0, -0.16, 0]}
              castShadow
            >
              <meshStandardMaterial color="#141b33" roughness={0.54} />
            </RoundedBox>
            <RoundedBox
              args={[0.28, 0.24, 0.28]}
              radius={0.09}
              smoothness={4}
              position={[0, -0.42, 0]}
              castShadow
            >
              <meshStandardMaterial color="#df9e74" roughness={0.6} />
            </RoundedBox>
          </group>
        </group>

        {/* Left R15 Smooth Leg (Hip + Thigh + Knee + Shin + Sculpted Sneaker) */}
        <group ref={leftLegRef} position={[-0.24, 0.88, 0]}>
          <RoundedBox
            args={[0.4, 0.44, 0.44]}
            radius={0.11}
            smoothness={4}
            position={[0, -0.2, 0]}
            castShadow
          >
            <meshStandardMaterial color="#0f172a" roughness={0.66} />
          </RoundedBox>
          <group ref={leftKneeRef} position={[0, -0.42, 0]}>
            <mesh>
              <sphereGeometry args={[0.18, 12, 12]} />
              <meshStandardMaterial color="#0f172a" roughness={0.66} />
            </mesh>
            <RoundedBox
              args={[0.38, 0.32, 0.42]}
              radius={0.1}
              smoothness={4}
              position={[0, -0.16, 0]}
              castShadow
            >
              <meshStandardMaterial color="#0f172a" roughness={0.66} />
            </RoundedBox>
            {/* Sculpted Two-Tone Sneaker */}
            <RoundedBox
              args={[0.42, 0.18, 0.54]}
              radius={0.07}
              smoothness={4}
              position={[0, -0.34, 0.05]}
              castShadow
            >
              <meshStandardMaterial color="#1e293b" roughness={0.42} />
            </RoundedBox>
            <RoundedBox
              args={[0.43, 0.08, 0.55]}
              radius={0.03}
              smoothness={3}
              position={[0, -0.42, 0.05]}
            >
              <meshStandardMaterial color="#f8fafc" roughness={0.35} />
            </RoundedBox>
            <mesh position={[0, -0.35, -0.22]}>
              <boxGeometry args={[0.32, 0.06, 0.04]} />
              <meshStandardMaterial
                color={CITY_THEME.accents.rosePink}
                emissive={CITY_THEME.accents.rosePink}
                emissiveIntensity={1.1}
              />
            </mesh>
          </group>
        </group>

        {/* Right R15 Smooth Leg */}
        <group ref={rightLegRef} position={[0.24, 0.88, 0]}>
          <RoundedBox
            args={[0.4, 0.44, 0.44]}
            radius={0.11}
            smoothness={4}
            position={[0, -0.2, 0]}
            castShadow
          >
            <meshStandardMaterial color="#0f172a" roughness={0.66} />
          </RoundedBox>
          <group ref={rightKneeRef} position={[0, -0.42, 0]}>
            <mesh>
              <sphereGeometry args={[0.18, 12, 12]} />
              <meshStandardMaterial color="#0f172a" roughness={0.66} />
            </mesh>
            <RoundedBox
              args={[0.38, 0.32, 0.42]}
              radius={0.1}
              smoothness={4}
              position={[0, -0.16, 0]}
              castShadow
            >
              <meshStandardMaterial color="#0f172a" roughness={0.66} />
            </RoundedBox>
            <RoundedBox
              args={[0.42, 0.18, 0.54]}
              radius={0.07}
              smoothness={4}
              position={[0, -0.34, 0.05]}
              castShadow
            >
              <meshStandardMaterial color="#1e293b" roughness={0.42} />
            </RoundedBox>
            <RoundedBox
              args={[0.43, 0.08, 0.55]}
              radius={0.03}
              smoothness={3}
              position={[0, -0.42, 0.05]}
            >
              <meshStandardMaterial color="#f8fafc" roughness={0.35} />
            </RoundedBox>
            <mesh position={[0, -0.35, -0.22]}>
              <boxGeometry args={[0.32, 0.06, 0.04]} />
              <meshStandardMaterial
                color={CITY_THEME.accents.rosePink}
                emissive={CITY_THEME.accents.rosePink}
                emissiveIntensity={1.1}
              />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
