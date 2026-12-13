"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";

interface SatelliteSpec {
  radius: number;
  speed: number;
  angleOffset: number;
  yOffset: number;
  accent: string;
}

const SATELLITES: SatelliteSpec[] = [
  { radius: 2.2, speed: 0.45, angleOffset: 0.2, yOffset: 0.85, accent: "#70C900" },
  { radius: 2.4, speed: 0.36, angleOffset: 1.5, yOffset: -0.7, accent: "#18C8D4" },
  { radius: 2.1, speed: 0.5, angleOffset: 2.8, yOffset: 0.55, accent: "#70C900" },
  { radius: 2.45, speed: 0.4, angleOffset: 4.1, yOffset: -0.85, accent: "#18C8D4" },
  { radius: 2.3, speed: 0.44, angleOffset: 5.3, yOffset: 0.15, accent: "#0799A5" },
];

function OrbitingSatellite({
  spec,
  isMobile,
}: {
  spec: SatelliteSpec;
  isMobile: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const scaleRadius = isMobile ? spec.radius * 0.72 : spec.radius;

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime() * spec.speed + spec.angleOffset;
    if (meshRef.current) {
      meshRef.current.position.x = Math.cos(t) * scaleRadius;
      meshRef.current.position.z = Math.sin(t) * (scaleRadius * 0.65);
      meshRef.current.position.y =
        spec.yOffset * (isMobile ? 0.75 : 1) + Math.sin(t * 1.5) * 0.2;
      meshRef.current.rotation.x += delta * 0.8;
      meshRef.current.rotation.y += delta * 1.1;
    }
  });

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[isMobile ? 0.13 : 0.16, 0]} />
      <meshStandardMaterial
        color={spec.accent}
        emissive={spec.accent}
        emissiveIntensity={1.1}
        metalness={0.65}
        roughness={0.2}
      />
    </mesh>
  );
}

function RebootCoreAssembly({ isMobile }: { isMobile: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const { pointer } = state;
    if (rootRef.current && !isMobile) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        pointer.x * 0.3,
        0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -pointer.y * 0.2,
        0.05
      );
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.28;
      ring1Ref.current.rotation.x += delta * 0.14;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.34;
      ring2Ref.current.rotation.y += delta * 0.2;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x -= delta * 0.16;
      ring3Ref.current.rotation.y -= delta * 0.22;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y += delta * 0.18;
      wireRef.current.rotation.z += delta * 0.09;
    }
  });

  const coreScale = isMobile ? 0.78 : 1;

  return (
    <group ref={rootRef} scale={coreScale}>
      <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.35}>
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.72, 0.036, 16, 96]} />
          <meshStandardMaterial
            color="#0799A5"
            emissive="#18C8D4"
            emissiveIntensity={0.85}
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 3.4, 0.5, 0.4]}>
          <torusGeometry args={[1.4, 0.03, 16, 96]} />
          <meshStandardMaterial
            color="#70C900"
            emissive="#70C900"
            emissiveIntensity={0.95}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ring3Ref} rotation={[0.4, Math.PI / 4, 0]}>
          <torusGeometry args={[2.0, 0.02, 12, 80]} />
          <meshStandardMaterial
            color="#142E50"
            emissive="#0799A5"
            emissiveIntensity={0.45}
            metalness={0.9}
            roughness={0.25}
          />
        </mesh>

        <mesh ref={wireRef}>
          <icosahedronGeometry args={[1.12, 1]} />
          <meshStandardMaterial
            color="#0799A5"
            emissive="#18C8D4"
            emissiveIntensity={0.35}
            wireframe
            transparent
            opacity={0.32}
          />
        </mesh>
      </Float>

      {SATELLITES.map((spec, i) => (
        <OrbitingSatellite key={i} spec={spec} isMobile={isMobile} />
      ))}
    </group>
  );
}

function FloatingCodeParticles({ count }: { count: number }) {
  const points = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5.5;
    }
    return positions;
  }, [count]);

  const ref = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.035;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.048}
        color="#18C8D4"
        transparent
        opacity={0.68}
        sizeAttenuation
      />
    </points>
  );
}

export default function HeroRebootScene({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, isMobile ? 6.8 : 6.1], fov: 46 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.8} />
      <pointLight position={[5, 5, 5]} intensity={1.9} color="#18C8D4" />
      <pointLight position={[-5, -4, 4]} intensity={1.5} color="#70C900" />
      <directionalLight position={[0, 6, 4]} intensity={0.8} color="#ffffff" />

      <RebootCoreAssembly isMobile={isMobile} />
      <FloatingCodeParticles count={isMobile ? 70 : 170} />
      <Sparkles
        count={isMobile ? 24 : 60}
        scale={[6.5, 4.8, 3.8]}
        size={2.2}
        speed={0.35}
        color="#70C900"
        opacity={0.65}
      />
    </Canvas>
  );
}
