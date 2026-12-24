"use client";

import React, { useMemo, useRef } from "react";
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
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const beamGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array([0, 0, 0, 0, 0, 0]), 3)
    );
    return geom;
  }, []);

  const angleBase = (index / total) * Math.PI * 2;
  const radius = isMobile ? 1.85 : 2.3;

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime() * 0.25 + angleBase;
    const x = Math.cos(t) * radius;
    const z = Math.sin(t) * (radius * 0.68);
    const y = Math.sin(t * 1.35 + index) * 0.55;

    if (groupRef.current) {
      groupRef.current.position.set(x, y, z);
    }

    const posAttr = beamGeometry.getAttribute("position") as THREE.BufferAttribute;
    posAttr.setXYZ(1, x, y, z);
    posAttr.needsUpdate = true;

    if (meshRef.current) {
      meshRef.current.rotation.x += delta * (isActive ? 1.45 : 0.45);
      meshRef.current.rotation.y += delta * (isActive ? 1.65 : 0.55);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (isActive ? 1.8 : 0.6);
    }
  });

  const nodeColor = isActive ? "#22D3EE" : item.accentHex;

  return (
    <>
      <lineSegments geometry={beamGeometry}>
        <lineBasicMaterial
          color={isActive ? "#22D3EE" : "#3B82F6"}
          transparent
          opacity={isActive ? 0.72 : 0.24}
        />
      </lineSegments>
      <group ref={groupRef}>
        <mesh ref={meshRef} onClick={() => onSelect(item.id)}>
          <dodecahedronGeometry args={[isActive ? 0.36 : 0.23, 0]} />
          <meshStandardMaterial
            color={nodeColor}
            emissive={nodeColor}
            emissiveIntensity={isActive ? 1.6 : 0.7}
            metalness={0.82}
            roughness={0.18}
            wireframe={!isActive}
          />
        </mesh>
        {isActive && (
          <mesh ref={ringRef} rotation={[Math.PI / 2, 0.3, 0]}>
            <torusGeometry args={[0.52, 0.018, 12, 48]} />
            <meshStandardMaterial
              color="#70C900"
              emissive="#70C900"
              emissiveIntensity={1.4}
            />
          </mesh>
        )}
      </group>
    </>
  );
}

function CentralCore({ isMobile }: { isMobile: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (rootRef.current && !isMobile) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        state.pointer.x * 0.28,
        0.04
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -state.pointer.y * 0.2,
        0.04
      );
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.28;
      meshRef.current.rotation.x += delta * 0.16;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z -= delta * 0.34;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z += delta * 0.24;
      ring2Ref.current.rotation.x += delta * 0.14;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y -= delta * 0.2;
    }
  });

  return (
    <group ref={rootRef}>
      <Float speed={1.5} floatIntensity={0.3}>
        {/* Inner glowing plasma core */}
        <mesh>
          <sphereGeometry args={[0.45, 24, 24]} />
          <meshStandardMaterial
            color="#2563EB"
            emissive="#22D3EE"
            emissiveIntensity={1.1}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>

        {/* Outer wireframe icosahedron */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[0.84, 1]} />
          <meshStandardMaterial
            color="#3B82F6"
            emissive="#22D3EE"
            emissiveIntensity={0.85}
            wireframe
          />
        </mesh>

        {/* Orbit light trails */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.2, 0.2, 0]}>
          <torusGeometry args={[1.38, 0.022, 14, 84]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#22D3EE"
            emissiveIntensity={1.05}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 2.6, 0.6, 0.3]}>
          <torusGeometry args={[1.85, 0.016, 12, 84]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#8B5CF6"
            emissiveIntensity={0.95}
          />
        </mesh>

        <mesh ref={ring3Ref} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.3, 0.012, 12, 96]} />
          <meshStandardMaterial
            color="#3B82F6"
            emissive="#3B82F6"
            emissiveIntensity={0.6}
            transparent
            opacity={0.45}
          />
        </mesh>
      </Float>
    </group>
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
      camera={{ position: [0, 0.25, isMobile ? 6.4 : 5.7], fov: 46 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 4, 5]} intensity={2.2} color="#22D3EE" />
      <pointLight position={[-4, -3, 4]} intensity={1.8} color="#8B5CF6" />
      <pointLight position={[0, 5, -3]} intensity={1.4} color="#3B82F6" />

      <CentralCore isMobile={isMobile} />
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
        count={isMobile ? 28 : 68}
        scale={[6.5, 4.4, 4.4]}
        size={2.1}
        speed={0.32}
        color="#22D3EE"
        opacity={0.62}
      />
    </Canvas>
  );
}
