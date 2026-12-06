"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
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
  const rightArmRef = useRef<THREE.Group>(null);
  const rightForearmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);

  const faceTex = useMemo(() => getCharacterFaceTexture(), []);
  const hoodieFrontTex = useMemo(() => getHoodieFrontTexture(), []);
  const hoodieBackTex = useMemo(() => getHoodieBackTexture(), []);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const blend = 1 - Math.exp(-10 * dt);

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
    let lArmZ = 0.08;
    let rArmX = 0;
    let rArmZ = -0.08;
    let rForearmZ = 0;
    let lLegX = 0;
    let rLegX = 0;

    if (anim === "walk" || anim === "turn") {
      const freq = 9.5;
      const swing = Math.sin(t * freq) * 0.65 * Math.max(0.45, speedFactor);
      const bob = Math.abs(Math.sin(t * freq)) * 0.075;
      bodyY = bob;
      bodyPitch = 0.08;
      lLegX = swing;
      rLegX = -swing;
      lArmX = -swing * 0.82;
      rArmX = swing * 0.82;
      headYaw = anim === "turn" ? Math.sin(t * 4) * 0.16 : 0;
    } else if (anim === "wave") {
      bodyY = Math.sin(t * 2.2) * 0.025;
      headYaw = Math.sin(t * 1.1) * 0.18;
      headPitch = -0.05;
      rArmX = -0.25;
      rArmZ = -2.28 + Math.sin(t * 6.5) * 0.24;
      rForearmZ = -0.3 + Math.sin(t * 6.5) * 0.34;
      lArmZ = 0.14 + Math.sin(t * 2.2) * 0.05;
    } else if (anim === "interact") {
      bodyY = Math.sin(t * 2.4) * 0.022;
      headYaw = Math.sin(t * 1.5) * 0.15;
      headPitch = -0.06;
      rArmX = -0.95 + Math.sin(t * 3.2) * 0.16;
      rArmZ = -0.3;
      lArmX = -0.32 + Math.cos(t * 2.6) * 0.1;
      lArmZ = 0.16;
    } else {
      bodyY = Math.sin(t * 2.1) * 0.02;
      headYaw = Math.sin(t * 0.85) * 0.16;
      lArmX = Math.sin(t * 2.1) * 0.04;
      rArmX = -Math.sin(t * 2.1) * 0.04;
    }

    if (bodyRef.current) {
      bodyRef.current.position.y = THREE.MathUtils.lerp(
        bodyRef.current.position.y,
        bodyY,
        blend
      );
      bodyRef.current.rotation.x = THREE.MathUtils.lerp(
        bodyRef.current.rotation.x,
        bodyPitch,
        blend
      );
    }
    if (headRef.current) {
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        headPitch,
        blend
      );
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        headYaw,
        blend
      );
    }
    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
        leftArmRef.current.rotation.x,
        lArmX,
        blend
      );
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
        leftArmRef.current.rotation.z,
        lArmZ,
        blend
      );
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.x,
        rArmX,
        blend
      );
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.z,
        rArmZ,
        blend
      );
    }
    if (rightForearmRef.current) {
      rightForearmRef.current.rotation.z = THREE.MathUtils.lerp(
        rightForearmRef.current.rotation.z,
        rForearmZ,
        blend
      );
    }
    if (leftLegRef.current) {
      leftLegRef.current.rotation.x = THREE.MathUtils.lerp(
        leftLegRef.current.rotation.x,
        lLegX,
        blend
      );
    }
    if (rightLegRef.current) {
      rightLegRef.current.rotation.x = THREE.MathUtils.lerp(
        rightLegRef.current.rotation.x,
        rLegX,
        blend
      );
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.15, 35]} rotation={[0, Math.PI - 0.22, 0]}>
      {/* Ground contact shadow disc */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.7, 20]} />
        <meshBasicMaterial color="#020617" transparent opacity={0.48} />
      </mesh>

      <group ref={bodyRef}>
        {/* Torso (Chunky Roblox R6-inspired modern dark hoodie) */}
        <RoundedBox
          args={[1.04, 1.08, 0.56]}
          radius={0.07}
          smoothness={3}
          position={[0, 1.42, 0]}
          castShadow
        >
          <meshStandardMaterial color="#141b2d" roughness={0.58} metalness={0.14} />
        </RoundedBox>

        {/* Hoodie Front Emblem Plate */}
        <mesh position={[0, 1.42, 0.285]}>
          <planeGeometry args={[0.96, 1.0]} />
          <meshStandardMaterial
            map={hoodieFrontTex}
            emissive="#0284c7"
            emissiveIntensity={0.18}
            roughness={0.52}
          />
        </mesh>

        {/* Hoodie Back S-Hexagon Emblem Plate (clearly visible in third-person follow!) */}
        <mesh position={[0, 1.42, -0.285]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.96, 1.0]} />
          <meshStandardMaterial
            map={hoodieBackTex}
            emissive="#0284c7"
            emissiveIntensity={0.28}
            roughness={0.5}
          />
        </mesh>

        {/* Sculpted Resting Hoodie Collar Fold behind neck */}
        <RoundedBox
          args={[0.76, 0.26, 0.42]}
          radius={0.08}
          smoothness={2}
          position={[0, 1.94, -0.14]}
          rotation={[0.25, 0, 0]}
          castShadow
        >
          <meshStandardMaterial color="#1a243d" roughness={0.62} />
        </RoundedBox>

        {/* Neck */}
        <mesh position={[0, 1.98, 0.02]} castShadow>
          <cylinderGeometry args={[0.18, 0.2, 0.16, 12]} />
          <meshStandardMaterial color="#df9e74" roughness={0.65} />
        </mesh>

        {/* Head Assembly */}
        <group ref={headRef} position={[0, 2.4, 0]}>
          <RoundedBox args={[0.84, 0.82, 0.84]} radius={0.14} smoothness={4} castShadow>
            <meshStandardMaterial color="#df9e74" roughness={0.62} />
          </RoundedBox>

          {/* Expressive Roblox Face Plane */}
          <mesh position={[0, 0, 0.425]}>
            <planeGeometry args={[0.72, 0.72]} />
            <meshStandardMaterial map={faceTex} roughness={0.55} />
          </mesh>

          {/* Distinctive Spiky Tousled Black Roblox Hair */}
          <RoundedBox
            args={[0.9, 0.26, 0.9]}
            radius={0.07}
            smoothness={3}
            position={[0, 0.34, -0.02]}
            castShadow
          >
            <meshStandardMaterial color="#141418" roughness={0.75} />
          </RoundedBox>
          {/* Back & side hair shell */}
          <mesh position={[0, 0.06, -0.39]} castShadow>
            <boxGeometry args={[0.86, 0.62, 0.14]} />
            <meshStandardMaterial color="#141418" roughness={0.75} />
          </mesh>
          <mesh position={[-0.41, 0.14, -0.05]} castShadow>
            <boxGeometry args={[0.1, 0.44, 0.72]} />
            <meshStandardMaterial color="#141418" roughness={0.75} />
          </mesh>
          <mesh position={[0.41, 0.14, -0.05]} castShadow>
            <boxGeometry args={[0.1, 0.44, 0.72]} />
            <meshStandardMaterial color="#141418" roughness={0.75} />
          </mesh>
          {/* Stylized spiky crown tufts */}
          {[
            { pos: [-0.24, 0.5, 0.18] as [number, number, number], rot: [0.3, 0.2, 0.35] as [number, number, number], size: [0.24, 0.22, 0.28] as [number, number, number] },
            { pos: [0.02, 0.54, 0.16] as [number, number, number], rot: [0.35, -0.1, 0.08] as [number, number, number], size: [0.28, 0.26, 0.32] as [number, number, number] },
            { pos: [0.26, 0.49, 0.14] as [number, number, number], rot: [0.28, -0.25, -0.32] as [number, number, number], size: [0.24, 0.22, 0.28] as [number, number, number] },
            { pos: [-0.12, 0.52, -0.16] as [number, number, number], rot: [-0.3, 0.15, 0.25] as [number, number, number], size: [0.3, 0.24, 0.3] as [number, number, number] },
            { pos: [0.16, 0.52, -0.18] as [number, number, number], rot: [-0.32, -0.15, -0.22] as [number, number, number], size: [0.28, 0.24, 0.3] as [number, number, number] },
          ].map((tuft, idx) => (
            <mesh
              key={`tuft-${idx}`}
              position={tuft.pos}
              rotation={tuft.rot}
              castShadow
            >
              <boxGeometry args={tuft.size} />
              <meshStandardMaterial color="#141418" roughness={0.75} />
            </mesh>
          ))}
        </group>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.72, 1.88, 0]}>
          <RoundedBox
            args={[0.38, 0.72, 0.4]}
            radius={0.07}
            smoothness={2}
            position={[0, -0.32, 0]}
            castShadow
          >
            <meshStandardMaterial color="#141b2d" roughness={0.58} />
          </RoundedBox>
          <RoundedBox
            args={[0.32, 0.28, 0.34]}
            radius={0.05}
            smoothness={2}
            position={[0, -0.78, 0]}
            castShadow
          >
            <meshStandardMaterial color="#df9e74" roughness={0.65} />
          </RoundedBox>
          {/* Glowing Cyan Wristband */}
          <mesh position={[0, -0.64, 0]}>
            <boxGeometry args={[0.37, 0.09, 0.37]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={1.4}
            />
          </mesh>
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.72, 1.88, 0]}>
          <RoundedBox
            args={[0.38, 0.46, 0.4]}
            radius={0.07}
            smoothness={2}
            position={[0, -0.19, 0]}
            castShadow
          >
            <meshStandardMaterial color="#141b2d" roughness={0.58} />
          </RoundedBox>
          <group ref={rightForearmRef} position={[0, -0.42, 0]}>
            <RoundedBox
              args={[0.36, 0.3, 0.38]}
              radius={0.05}
              smoothness={2}
              position={[0, -0.13, 0]}
              castShadow
            >
              <meshStandardMaterial color="#141b2d" roughness={0.58} />
            </RoundedBox>
            <RoundedBox
              args={[0.32, 0.28, 0.34]}
              radius={0.05}
              smoothness={2}
              position={[0, -0.36, 0]}
              castShadow
            >
              <meshStandardMaterial color="#df9e74" roughness={0.65} />
            </RoundedBox>
          </group>
        </group>

        {/* Left Leg */}
        <group ref={leftLegRef} position={[-0.26, 0.88, 0]}>
          <RoundedBox
            args={[0.44, 0.68, 0.48]}
            radius={0.06}
            smoothness={2}
            position={[0, -0.34, 0]}
            castShadow
          >
            <meshStandardMaterial color="#0f172a" roughness={0.72} />
          </RoundedBox>
          {/* Chunky Roblox Sneaker + White Sole */}
          <RoundedBox
            args={[0.46, 0.2, 0.56]}
            radius={0.05}
            smoothness={2}
            position={[0, -0.76, 0.04]}
            castShadow
          >
            <meshStandardMaterial color="#1e293b" roughness={0.45} />
          </RoundedBox>
          <mesh position={[0, -0.84, 0.04]}>
            <boxGeometry args={[0.47, 0.08, 0.57]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.4} />
          </mesh>
        </group>

        {/* Right Leg */}
        <group ref={rightLegRef} position={[0.26, 0.88, 0]}>
          <RoundedBox
            args={[0.44, 0.68, 0.48]}
            radius={0.06}
            smoothness={2}
            position={[0, -0.34, 0]}
            castShadow
          >
            <meshStandardMaterial color="#0f172a" roughness={0.72} />
          </RoundedBox>
          <RoundedBox
            args={[0.46, 0.2, 0.56]}
            radius={0.05}
            smoothness={2}
            position={[0, -0.76, 0.04]}
            castShadow
          >
            <meshStandardMaterial color="#1e293b" roughness={0.45} />
          </RoundedBox>
          <mesh position={[0, -0.84, 0.04]}>
            <boxGeometry args={[0.47, 0.08, 0.57]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.4} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
