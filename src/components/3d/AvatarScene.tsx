"use client";

import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Sparkles, useGLTF } from "@react-three/drei";
import { Suspense, Component } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

function Placeholder({ reduced = false }: { reduced?: boolean }) {
  const geometry = <>
    <mesh rotation={[0.35, 0.4, 0]}>
      <icosahedronGeometry args={[1.15, 1]} />
      <meshStandardMaterial color="#190909" emissive="#ff2525" emissiveIntensity={0.28} wireframe roughness={0.35} />
    </mesh>
    <mesh position={[0, 0, 0.05]}>
      <sphereGeometry args={[0.7, 32, 32]} />
      <meshBasicMaterial color="#fff0a6" wireframe transparent opacity={0.12} />
    </mesh>
  </>;
  return reduced ? geometry : <Float speed={1.2} floatIntensity={0.5} rotationIntensity={0.15}>{geometry}</Float>;
}

function LoadedModel({ path }: { path: string }) {
  const { scene } = useGLTF(path);
  return <primitive object={scene} scale={1.5} position={[0, -1, 0]} />;
}

class ModelBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error("Avatar model failed to load", error, info.componentStack); }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export default function AvatarScene({ modelPath }: { modelPath: string | null }) {
  const reduceMotion = useReducedMotion() ?? false;
  const fallback = <Placeholder reduced={reduceMotion} />;
  return <div className="hero-avatar-canvas h-[340px] w-full sm:h-[440px]" role="img" aria-label="Abstract animated 3D avatar space">
    <Canvas camera={{ position: [0, 0, 4.5], fov: 42 }} dpr={[1, 1.25]} frameloop={reduceMotion ? "demand" : "always"}>
      <ambientLight intensity={0.55} />
      <spotLight position={[4, 5, 4]} intensity={10} color="#ff2525" />
      <pointLight position={[-3, -2, 2]} intensity={5} color="#fff0a6" />
      <Suspense fallback={fallback}>
        {modelPath
          ? <ModelBoundary fallback={fallback}><LoadedModel path={modelPath} /></ModelBoundary>
          : fallback}
      </Suspense>
      {!reduceMotion && <>
        <Sparkles count={22} scale={4.5} size={1.55} speed={0.2} color="#ff3448" />
        <Sparkles count={12} scale={3.8} size={1.05} speed={0.12} color="#8b1025" />
      </>}
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={!reduceMotion} autoRotateSpeed={0.35} />
    </Canvas>
  </div>;
}
