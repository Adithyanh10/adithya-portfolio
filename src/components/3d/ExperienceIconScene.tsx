"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { Group } from "three";
import { experience } from "@/data/experience";

function MilestoneModel({ index, reducedMotion }: { index: number; reducedMotion: boolean }) {
  const model = useRef<Group>(null);
  const progress = useRef(0);

  useFrame((_, delta) => {
    if (!model.current) return;
    progress.current = reducedMotion ? 1 : Math.min(1, progress.current + delta * 1.8);
    const eased = 1 - Math.pow(1 - progress.current, 3);
    model.current.scale.setScalar(0.55 + eased * 0.45);
    if (!reducedMotion) {
      model.current.rotation.y += delta * 0.42;
      model.current.rotation.x += (0.16 - model.current.rotation.x) * delta * 2;
    }
  });

  const accent = experience[index]?.accent ?? "#ff5470";
  const material = <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.82} metalness={0.42} roughness={0.2} />;

  return <group ref={model}>
    {index === 0 && <group>
      <mesh position={[0, 0.55, 0]}>{material}<boxGeometry args={[0.95, 0.38, 0.72]} /></mesh>
      <mesh position={[0, 0, 0]}>{material}<boxGeometry args={[1.3, 0.42, 0.95]} /></mesh>
      <mesh position={[0, -0.55, 0]}>{material}<boxGeometry args={[0.78, 0.38, 0.62]} /></mesh>
    </group>}
    {index === 1 && <group>
      <mesh>{material}<icosahedronGeometry args={[0.52, 1]} /></mesh>
      {[[0, 0.95, 0], [0.85, 0.42, 0], [0.85, -0.42, 0], [0, -0.95, 0], [-0.85, -0.42, 0], [-0.85, 0.42, 0]].map(([x, y, z], node) =>
        <mesh key={node} position={[x, y, z]}>{material}<sphereGeometry args={[0.16, 20, 20]} /></mesh>,
      )}
      <mesh rotation={[0, 0, Math.PI / 3]}>{material}<torusGeometry args={[0.96, 0.018, 8, 64]} /></mesh>
    </group>}
    {index === 2 && <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>{material}<torusGeometry args={[0.82, 0.11, 20, 72]} /></mesh>
      <mesh position={[0, 0, 0.08]}>{material}<sphereGeometry args={[0.42, 32, 32]} /></mesh>
      <mesh position={[0, 0, 0.45]}>{material}<sphereGeometry args={[0.16, 24, 24]} /></mesh>
    </group>}
    {index === 3 && <group>
      <mesh>{material}<cylinderGeometry args={[0.56, 0.56, 1.25, 8]} /></mesh>
      <mesh position={[0, 0.72, 0]}>{material}<torusGeometry args={[0.46, 0.08, 12, 48]} /></mesh>
      <mesh position={[0, -0.72, 0]}>{material}<torusGeometry args={[0.46, 0.08, 12, 48]} /></mesh>
    </group>}
    {index === 4 && <group>
      <mesh>{material}<dodecahedronGeometry args={[0.58, 0]} /></mesh>
      {[[0.95, 0, 0], [-0.95, 0, 0], [0, 0.95, 0], [0, -0.95, 0], [0, 0, 0.95], [0, 0, -0.95]].map(([x, y, z], node) =>
        <mesh key={node} position={[x, y, z]}>{material}<sphereGeometry args={[0.14, 18, 18]} /></mesh>,
      )}
      <mesh rotation={[Math.PI / 2, 0, 0]}>{material}<torusGeometry args={[1.05, 0.018, 8, 64]} /></mesh>
    </group>}
    {index === 5 && <group>
      <mesh position={[0, -0.35, 0]}>{material}<cylinderGeometry args={[0.72, 0.82, 0.24, 32]} /></mesh>
      <mesh position={[0, 0.2, 0]}>{material}<cylinderGeometry args={[0.16, 0.2, 0.9, 20]} /></mesh>
      <mesh position={[0, 0.82, 0]}>{material}<sphereGeometry args={[0.28, 24, 24]} /></mesh>
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>{material}<torusGeometry args={[1.05, 0.025, 8, 64]} /></mesh>
    </group>}
    {index === 6 && <group>
      <mesh>{material}<torusGeometry args={[0.72, 0.055, 14, 64]} /></mesh>
      {[[0, 0.85, 0], [0.75, -0.42, 0], [-0.75, -0.42, 0]].map(([x, y, z], person) =>
        <group key={person} position={[x, y, z]}>
          <mesh position={[0, 0.2, 0]}>{material}<sphereGeometry args={[0.2, 24, 24]} /></mesh>
          <mesh position={[0, -0.16, 0]}>{material}<capsuleGeometry args={[0.14, 0.28, 4, 8]} /></mesh>
        </group>,
      )}
    </group>}
  </group>;
}

export default function ExperienceIconScene({ activeIndex }: { activeIndex: number }) {
  const reducedMotion = useReducedMotion() ?? false;
  const accent = experience[activeIndex]?.accent ?? "#ff5470";
  const nextAccent = experience[(activeIndex + 1) % experience.length]?.accent ?? accent;
  return <div className="absolute inset-0" aria-hidden="true">
    <Canvas camera={{ position: [0, 0, 4.2], fov: 42 }} dpr={[1, 1.3]} frameloop={reducedMotion ? "demand" : "always"}>
      <ambientLight intensity={0.9} />
      <pointLight position={[3, 3, 4]} intensity={22} color={accent} />
      <pointLight position={[-3, -2, 2]} intensity={12} color={nextAccent} />
      <Float speed={reducedMotion ? 0 : 1.2} floatIntensity={reducedMotion ? 0 : 0.2} rotationIntensity={reducedMotion ? 0 : 0.1}>
        <MilestoneModel key={activeIndex} index={activeIndex} reducedMotion={reducedMotion} />
      </Float>
      {!reducedMotion && <Sparkles count={18} scale={3.5} size={1.5} speed={0.14} color={accent} />}
    </Canvas>
  </div>;
}
