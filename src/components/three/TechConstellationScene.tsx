"use client";

import React, { useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import type { TechItem } from "@/data/technologies";

interface ConstellationProps {
  items: TechItem[];
  activeId: string;
  onSelect: (id: string) => void;
  isMobile?: boolean;
}

function ConstellationNode({
  item,
  index,
  total,
  isActive,
  onSelect,
  isMobile,
}: {
  item: TechItem;
  index: number;
  total: number;
  isActive: boolean;
  onSelect: (id: string) => void;
  isMobile: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const angleBase = (index / total) * Math.PI * 2;
  const radius = isMobile ? 1.7 : 2.15;

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime() * 0.28 + angleBase;
    if (meshRef.current) {
      meshRef.current.position.x = Math.cos(t) * radius;
      meshRef.current.position.z = Math.sin(t) * (radius * 0.65);
      meshRef.current.position.y = Math.sin(t * 1.4 + index) * 0.5;
      meshRef.current.rotation.x += delta * (isActive ? 1.4 : 0.45);
      meshRef.current.rotation.y += delta * (isActive ? 1.6 : 0.55);
    }
  });

  return (
    <mesh ref={meshRef} onClick={() => onSelect(item.id)}>
      <dodecahedronGeometry args={[isActive ? 0.36 : 0.24, 0]} />
      <meshStandardMaterial
        color={isActive ? "#70C900" : item.accentHex}
        emissive={isActive ? "#70C900" : item.accentHex}
        emissiveIntensity={isActive ? 1.4 : 0.65}
        metalness={0.7}
        roughness={0.2}
        wireframe={!isActive}
      />
    </mesh>
  );
}

function CentralCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.25;
      meshRef.current.rotation.x += delta * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.32;
    }
  });

  return (
    <Float speed={1.5} floatIntensity={0.35}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.78, 1]} />
        <meshStandardMaterial
          color="#142E50"
          emissive="#0799A5"
          emissiveIntensity={0.75}
          wireframe
        />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[1.22, 0.024, 14, 72]} />
        <meshStandardMaterial
          color="#70C900"
          emissive="#70C900"
          emissiveIntensity={0.95}
        />
      </mesh>
    </Float>
  );
}

export default function TechConstellationScene({
  items,
  activeId,
  onSelect,
  isMobile = false,
}: ConstellationProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.2, isMobile ? 6.2 : 5.5], fov: 46 }}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.75} />
      <pointLight position={[4, 4, 5]} intensity={1.9} color="#18C8D4" />
      <pointLight position={[-4, -3, 4]} intensity={1.5} color="#70C900" />

      <CentralCore />
      {items.map((item, idx) => (
        <ConstellationNode
          key={item.id}
          item={item}
          index={idx}
          total={items.length}
          isActive={item.id === activeId}
          onSelect={onSelect}
          isMobile={isMobile}
        />
      ))}
      <Sparkles
        count={isMobile ? 22 : 55}
        scale={[6, 4, 4]}
        size={2}
        speed={0.3}
        color="#18C8D4"
        opacity={0.55}
      />
    </Canvas>
  );
}
