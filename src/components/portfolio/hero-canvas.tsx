"use client";

import { Float, MeshDistortMaterial, OrbitControls, Sphere, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useRef } from "react";
import * as THREE from "three";

function TechConstellation() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.12 + pointer.x * 0.3;
    groupRef.current.rotation.x = pointer.y * 0.2;
  });

  return (
    <group ref={groupRef}>
      {new Array(9).fill(null).map((_, index) => {
        const angle = (index / 9) * Math.PI * 2;
        const x = Math.cos(angle) * 2.4;
        const z = Math.sin(angle) * 2.4;
        return (
          <Float key={index} speed={1.4} rotationIntensity={1.2} floatIntensity={2.2}>
            <Sphere args={[0.24, 32, 32]} position={[x, Math.sin(angle * 2) * 0.45, z]}>
              <MeshDistortMaterial
                color={index % 2 === 0 ? "#38bdf8" : "#8b5cf6"}
                roughness={0.08}
                metalness={0.72}
                distort={0.22}
                speed={2.3}
              />
            </Sphere>
          </Float>
        );
      })}
    </group>
  );
}

function CoreNode() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = clock.getElapsedTime() * 0.5;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.55;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[0.95, 1]} />
      <meshStandardMaterial color="#22d3ee" emissive="#0ea5e9" emissiveIntensity={0.6} metalness={0.9} roughness={0.2} wireframe />
    </mesh>
  );
}

export function HeroCanvas() {
  return (
    <div className="h-[520px] w-full max-w-3xl rounded-[2rem] border border-white/15 bg-slate-950/40 shadow-[0_30px_120px_rgba(14,116,144,0.3)]">
      <Canvas camera={{ position: [0, 0, 7], fov: 48 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[4, 4, 4]} intensity={1.2} color="#22d3ee" />
        <pointLight position={[-4, -2, -3]} intensity={0.8} color="#8b5cf6" />

        <CoreNode />
        <TechConstellation />
        <Stars radius={80} depth={40} count={1000} factor={4} saturation={0} fade speed={1} />

        <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.75} />
        <EffectComposer>
          <Bloom luminanceThreshold={0.1} luminanceSmoothing={0.8} intensity={1.2} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
