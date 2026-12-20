"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Quaternion, Vector3, type Group } from "three";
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
      <mesh position={[0, 0.05, 0]}>{material}<boxGeometry args={[1.45, 1.08, 0.16]} /></mesh>
      <mesh position={[0, 0.08, 0.1]}><meshStandardMaterial color="#111111" metalness={0.55} roughness={0.28} /><boxGeometry args={[1.2, 0.78, 0.06]} /></mesh>
      <mesh position={[0, -0.63, 0]}>{material}<boxGeometry args={[0.18, 0.56, 0.2]} /></mesh>
      <mesh position={[0, -0.93, 0]}>{material}<boxGeometry args={[1.72, 0.12, 0.62]} /></mesh>
      {[-0.42, -0.18, 0.06].map((x, line) => <mesh key={line} position={[x, 0.34 - line * 0.18, 0.145]}>{material}<boxGeometry args={[0.23, 0.035, 0.025]} /></mesh>)}
      {[-0.47, -0.28, -0.09].map((x, dot) => <mesh key={dot} position={[x, 0.55, 0.15]}>{material}<sphereGeometry args={[0.035, 12, 12]} /></mesh>)}
    </group>}
    {index === 1 && <group>
      {[-0.82, 0, 0.82].map((x, layer) =>
        <group key={layer}>
          {[-0.62, 0, 0.62].map((y, node) => <mesh key={node} position={[x, y, 0]}>{material}<icosahedronGeometry args={[0.15, 1]} /></mesh>)}
        </group>,
      )}
      {[
        [-0.58, -0.3, -0.23, -0.31],
        [-0.58, 0.3, -0.23, 0.31],
        [0.23, -0.31, 0.58, -0.3],
        [0.23, 0.31, 0.58, 0.3],
      ].map(([x1, y1, x2, y2], connection) => {
        const start = new Vector3(x1, y1, 0);
        const end = new Vector3(x2, y2, 0);
        const midpoint = start.clone().add(end).multiplyScalar(0.5);
        const direction = end.clone().sub(start);
        return <mesh key={connection} position={midpoint} quaternion={new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction.clone().normalize())}>{material}<cylinderGeometry args={[0.018, 0.018, direction.length(), 8]} /></mesh>;
      })}
    </group>}
    {index === 2 && <group>
      <mesh position={[0, 0, 0]}>{material}<boxGeometry args={[1.5, 0.98, 0.48]} /></mesh>
      <mesh position={[0, 0, 0.28]} rotation={[Math.PI / 2, 0, 0]}>{material}<torusGeometry args={[0.47, 0.1, 20, 72]} /></mesh>
      <mesh position={[0, 0, 0.29]} rotation={[Math.PI / 2, 0, 0]}><meshStandardMaterial color="#101014" emissive={accent} emissiveIntensity={0.25} metalness={0.82} roughness={0.16} /><cylinderGeometry args={[0.36, 0.36, 0.18, 32]} /></mesh>
      <mesh position={[0, 0, 0.4]} rotation={[Math.PI / 2, 0, 0]}>{material}<cylinderGeometry args={[0.2, 0.2, 0.1, 32]} /></mesh>
      <mesh position={[0, 0.65, 0]}>{material}<boxGeometry args={[0.42, 0.22, 0.36]} /></mesh>
      <mesh position={[-0.48, 0.34, 0]}>{material}<sphereGeometry args={[0.07, 16, 16]} /></mesh>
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
  const index = Math.max(0, Math.min(activeIndex, experience.length - 1));
  const accent = experience[index]?.accent ?? "#ff5470";
  const nextAccent = experience[(index + 1) % experience.length]?.accent ?? accent;
  return <div className="absolute inset-0" aria-hidden="true">
    <Canvas camera={{ position: [0, 0, 4.2], fov: 42 }} dpr={[1, 1.3]} frameloop={reducedMotion ? "demand" : "always"}>
      <ambientLight intensity={0.9} />
      <pointLight position={[3, 3, 4]} intensity={22} color={accent} />
      <pointLight position={[-3, -2, 2]} intensity={12} color={nextAccent} />
      <Float speed={reducedMotion ? 0 : 1.2} floatIntensity={reducedMotion ? 0 : 0.2} rotationIntensity={reducedMotion ? 0 : 0.1}>
        <MilestoneModel key={index} index={index} reducedMotion={reducedMotion} />
      </Float>
      {!reducedMotion && <Sparkles count={18} scale={3.5} size={1.5} speed={0.14} color={accent} />}
    </Canvas>
  </div>;
}
