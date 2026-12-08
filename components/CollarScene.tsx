"use client";

import { Canvas } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";

export type StudioState = {
  color: string;
  material: string;
  charms: string[];
  letter: string;
};

function Charm({ type, index, total }: { type: string; index: number; total: number }) {
  const angle = -0.8 + (index / Math.max(1, total - 1 || 1)) * 1.6;
  const x = Math.sin(angle) * 1.35;
  const z = Math.cos(angle) * 1.35;
  const y = -0.15;
  const color =
    type === "flower" ? "#ED8D76" : type === "fruit" ? "#F9DF84" : type === "star" ? "#C3B0E8" : type === "planet" ? "#98C9E0" : "#F2AEC3";
  return (
    <group position={[x, y, z]} rotation={[0.2, -angle, 0]}>
      {type === "star" ? (
        <mesh>
          <octahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.2} />
        </mesh>
      ) : type === "planet" ? (
        <mesh>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshStandardMaterial color={color} roughness={0.25} />
        </mesh>
      ) : (
        <mesh>
          <torusGeometry args={[0.1, 0.045, 10, 18]} />
          <meshStandardMaterial color={color} roughness={0.4} />
        </mesh>
      )}
    </group>
  );
}

function Collar({ color, charms, letter, material }: StudioState) {
  const mat = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      color,
      roughness: material === "leather" ? 0.62 : 0.18,
      metalness: 0.02,
      clearcoat: material === "pvc" || material === "biothane" || material === "silicone" ? 1 : 0.15,
      clearcoatRoughness: 0.12,
      emissive: new THREE.Color(color),
      emissiveIntensity: 0.18,
    });
    return m;
  }, [color, material]);

  return (
    <group rotation={[0.4, 0.4, 0]}>
      <mesh material={mat} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.35, 0.16, 32, 80]} />
      </mesh>
      <mesh position={[0, 0, 1.35]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[0.28, 0.12, 0.22]} />
        <meshStandardMaterial color="#d9d2c5" metalness={0.8} roughness={0.25} />
      </mesh>
      {charms.map((c, i) => (
        <Charm key={`${c}-${i}`} type={c} index={i} total={charms.length} />
      ))}
      {letter ? (
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
          <RoundedBox args={[0.28, 0.28, 0.08]} radius={0.04} position={[0.9, 0.05, 0.9]}>
            <meshStandardMaterial color="#F9F3E5" />
          </RoundedBox>
        </Float>
      ) : null}
    </group>
  );
}

export function CollarScene({ state, className }: { state: StudioState; className?: string }) {
  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0.6, 4.2], fov: 35 }} dpr={[1, 1.7]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.15} />
        <directionalLight position={[3, 4, 2]} intensity={1.8} />
        <directionalLight position={[-3, 2, -2]} intensity={0.45} color="#c3b0e8" />
        <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
          <Collar {...state} />
        </Float>
      </Canvas>
    </div>
  );
}
