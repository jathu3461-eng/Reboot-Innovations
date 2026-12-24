"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";

interface DataPulseSpec {
  radius: number;
  speed: number;
  phase: number;
  tiltX: number;
  tiltY: number;
  color: string;
  size: number;
}

const DATA_PULSES: DataPulseSpec[] = [
  { radius: 1.62, speed: 0.72, phase: 0.0, tiltX: 0.24, tiltY: 0.14, color: "#18C8D4", size: 0.055 },
  { radius: 1.62, speed: 0.72, phase: Math.PI, tiltX: 0.24, tiltY: 0.14, color: "#70C900", size: 0.05 },
  { radius: 1.98, speed: -0.52, phase: 1.1, tiltX: -0.3, tiltY: 0.2, color: "#18C8D4", size: 0.05 },
  { radius: 1.98, speed: -0.52, phase: 4.2, tiltX: -0.3, tiltY: 0.2, color: "#E2E8F0", size: 0.042 },
  { radius: 2.34, speed: 0.36, phase: 2.3, tiltX: 0.16, tiltY: -0.24, color: "#70C900", size: 0.052 },
  { radius: 2.34, speed: 0.36, phase: 5.4, tiltX: 0.16, tiltY: -0.24, color: "#0799A5", size: 0.048 },
];

function OrbitingDataPulse({
  spec,
  isMobile,
}: {
  spec: DataPulseSpec;
  isMobile: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const r = isMobile ? spec.radius * 0.8 : spec.radius;

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * spec.speed + spec.phase;
    if (ref.current) {
      const x = Math.cos(t) * r;
      const y = Math.sin(t) * r;
      // Apply clean orbital plane tilt so the pulse rides along the precision rings
      const cosX = Math.cos(spec.tiltX);
      const sinX = Math.sin(spec.tiltX);
      const cosY = Math.cos(spec.tiltY);
      const sinY = Math.sin(spec.tiltY);

      const y1 = y * cosX;
      const z1 = y * sinX;
      const x2 = x * cosY + z1 * sinY;
      const z2 = -x * sinY + z1 * cosY;

      ref.current.position.set(x2, y1, z2);
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[isMobile ? spec.size * 0.85 : spec.size, 14, 14]} />
      <meshStandardMaterial
        color={spec.color}
        emissive={spec.color}
        emissiveIntensity={2.2}
        roughness={0.1}
        metalness={0.3}
      />
    </mesh>
  );
}

/**
 * Precision 3D "REBOOT Circuit Reactor" engineered directly from the logo's
 * concentric power-ring geometry, circuit traces, and Navy / Teal / Electric Lime palette.
 */
function RebootCircuitReactor({ isMobile }: { isMobile: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const innerArcTealRef = useRef<THREE.Mesh>(null);
  const innerArcLimeRef = useRef<THREE.Mesh>(null);
  const midRingRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const tickRingRef = useRef<THREE.Group>(null);

  // Subtle precision radar ticks around the outer technical dial
  const tickAngles = useMemo(() => {
    const count = isMobile ? 24 : 36;
    return Array.from({ length: count }, (_, i) => (i / count) * Math.PI * 2);
  }, [isMobile]);

  // Radial circuit trace spokes extending cleanly from just behind the logo edge
  const circuitSpokes = useMemo(() => {
    const angles = [0.45, 1.35, 2.55, 3.65, 4.75, 5.75];
    return angles.map((angle, idx) => {
      const innerR = 1.38;
      const outerR = idx % 2 === 0 ? 1.98 : 2.34;
      const geom = new THREE.BufferGeometry();
      const verts = new Float32Array([
        Math.cos(angle) * innerR,
        Math.sin(angle) * innerR,
        -0.08,
        Math.cos(angle) * outerR,
        Math.sin(angle) * outerR,
        -0.14,
      ]);
      geom.setAttribute("position", new THREE.BufferAttribute(verts, 3));
      return {
        geom,
        tip: [Math.cos(angle) * outerR, Math.sin(angle) * outerR, -0.14] as [
          number,
          number,
          number,
        ],
        isLime: idx % 2 === 1,
      };
    });
  }, []);

  useFrame((state, delta) => {
    const { pointer } = state;

    // Smooth cursor-reactive 3D tilt (harmonizes with the logo housing tilt)
    if (rootRef.current) {
      if (!isMobile) {
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          pointer.x * 0.34,
          0.055
        );
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          -pointer.y * 0.24,
          0.055
        );
      } else {
        rootRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.45) * 0.16;
        rootRef.current.rotation.x = Math.cos(state.clock.getElapsedTime() * 0.35) * 0.08;
      }
    }

    if (innerArcTealRef.current) {
      innerArcTealRef.current.rotation.z -= delta * 0.35;
    }
    if (innerArcLimeRef.current) {
      innerArcLimeRef.current.rotation.z += delta * 0.26;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.z += delta * 0.16;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.1;
    }
    if (tickRingRef.current) {
      tickRingRef.current.rotation.z += delta * 0.06;
    }
  });

  const scale = isMobile ? 0.78 : 1;

  return (
    <group ref={rootRef} scale={scale}>
      <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.22}>
        {/* Inner Segmented Circuit-Teal Power Arc hugging right around the logo */}
        <mesh ref={innerArcTealRef} position={[0, 0, -0.04]}>
          <torusGeometry args={[1.44, 0.026, 16, 108, Math.PI * 1.48]} />
          <meshStandardMaterial
            color="#0799A5"
            emissive="#18C8D4"
            emissiveIntensity={1.35}
            metalness={0.85}
            roughness={0.16}
          />
        </mesh>

        {/* Counter-Rotating Signature Electric-Lime Power Segment closely orbiting logo */}
        <mesh ref={innerArcLimeRef} position={[0, 0, 0.05]} rotation={[0.14, 0.1, 1.2]}>
          <torusGeometry args={[1.54, 0.02, 14, 96, Math.PI * 0.68]} />
          <meshStandardMaterial
            color="#70C900"
            emissive="#70C900"
            emissiveIntensity={1.45}
            metalness={0.7}
            roughness={0.18}
          />
        </mesh>

        {/* Mid Precision Gyroscopic Ring — Brushed Silver-Teal Hardware */}
        <group ref={midRingRef} rotation={[0.24, 0.14, 0]}>
          <mesh>
            <torusGeometry args={[1.62, 0.011, 12, 112]} />
            <meshStandardMaterial
              color="#18C8D4"
              emissive="#0799A5"
              emissiveIntensity={0.75}
              metalness={0.9}
              roughness={0.18}
              transparent
              opacity={0.75}
            />
          </mesh>
          {/* Opposite segmented metallic arc */}
          <mesh rotation={[0, 0, Math.PI * 0.3]}>
            <torusGeometry args={[1.76, 0.018, 12, 96, Math.PI * 0.85]} />
            <meshStandardMaterial
              color="#94A3B8"
              emissive="#18C8D4"
              emissiveIntensity={0.48}
              metalness={0.92}
              roughness={0.16}
            />
          </mesh>
        </group>

        {/* Tilted Orbital Track 2 — Deep Navy & Luminous Cyan */}
        <group rotation={[-0.3, 0.2, 0]}>
          <mesh>
            <torusGeometry args={[1.98, 0.012, 12, 120]} />
            <meshStandardMaterial
              color="#0799A5"
              emissive="#18C8D4"
              emissiveIntensity={0.68}
              metalness={0.88}
              roughness={0.22}
              transparent
              opacity={0.65}
            />
          </mesh>
        </group>

        {/* Outer Architectural Orbital Ring + Lime Accent Arc */}
        <group ref={outerRingRef} rotation={[0.16, -0.24, 0]}>
          <mesh>
            <torusGeometry args={[2.34, 0.01, 12, 128]} />
            <meshStandardMaterial
              color="#142E50"
              emissive="#0799A5"
              emissiveIntensity={0.55}
              metalness={0.9}
              roughness={0.2}
              transparent
              opacity={0.55}
            />
          </mesh>
          <mesh rotation={[0, 0, 0.4]}>
            <torusGeometry args={[2.34, 0.022, 12, 96, Math.PI * 0.34]} />
            <meshStandardMaterial
              color="#70C900"
              emissive="#70C900"
              emissiveIntensity={1.2}
              metalness={0.75}
              roughness={0.2}
            />
          </mesh>
          <mesh rotation={[0, 0, Math.PI + 0.4]}>
            <torusGeometry args={[2.34, 0.022, 12, 96, Math.PI * 0.34]} />
            <meshStandardMaterial
              color="#18C8D4"
              emissive="#18C8D4"
              emissiveIntensity={1.1}
              metalness={0.85}
              roughness={0.18}
            />
          </mesh>
        </group>

        {/* Precision Dial Ticks (resembling high-precision tech instrumentation) */}
        <group ref={tickRingRef} position={[0, 0, -0.18]}>
          {tickAngles.map((a, idx) => {
            const r = 1.92;
            const isMajor = idx % 6 === 0;
            return (
              <mesh
                key={idx}
                position={[Math.cos(a) * r, Math.sin(a) * r, 0]}
                rotation={[0, 0, a]}
              >
                <boxGeometry args={[isMajor ? 0.14 : 0.06, isMajor ? 0.016 : 0.01, 0.01]} />
                <meshStandardMaterial
                  color={isMajor ? "#70C900" : "#18C8D4"}
                  emissive={isMajor ? "#70C900" : "#18C8D4"}
                  emissiveIntensity={isMajor ? 1.1 : 0.55}
                  transparent
                  opacity={isMajor ? 0.9 : 0.45}
                />
              </mesh>
            );
          })}
        </group>

        {/* Radial Circuit Trace Spokes + Photonic Terminal Nodes */}
        {circuitSpokes.map((spoke, idx) => (
          <group key={idx}>
            <lineSegments geometry={spoke.geom}>
              <lineBasicMaterial
                color={spoke.isLime ? "#70C900" : "#18C8D4"}
                transparent
                opacity={0.32}
              />
            </lineSegments>
            <mesh position={spoke.tip}>
              <sphereGeometry args={[0.042, 12, 12]} />
              <meshStandardMaterial
                color={spoke.isLime ? "#70C900" : "#18C8D4"}
                emissive={spoke.isLime ? "#70C900" : "#18C8D4"}
                emissiveIntensity={1.6}
              />
            </mesh>
          </group>
        ))}
      </Float>

      {/* Luminous Photonic Data Pulses gliding along the precision orbital tracks */}
      {DATA_PULSES.map((spec, idx) => (
        <OrbitingDataPulse key={idx} spec={spec} isMobile={isMobile} />
      ))}
    </group>
  );
}

function BrandAtmosphereParticles({ count }: { count: number }) {
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#18C8D4"),
      new THREE.Color("#0799A5"),
      new THREE.Color("#70C900"),
      new THREE.Color("#CBD5E1"),
    ];

    for (let i = 0; i < count; i++) {
      // Keep particles gracefully framed around the core rather than crowding center
      const r = 2.2 + Math.random() * 3.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.7;
      pos[i * 3] = Math.cos(theta) * Math.cos(phi) * r;
      pos[i * 3 + 1] = Math.sin(phi) * r * 0.85;
      pos[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * r * 0.55 - 0.8;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  const ref = useRef<THREE.Points>(null);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.z += delta * 0.018;
      ref.current.rotation.y += delta * 0.025;
      ref.current.rotation.x = THREE.MathUtils.lerp(
        ref.current.rotation.x,
        state.pointer.y * 0.06,
        0.02
      );
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.042}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
      />
    </points>
  );
}

export default function HeroRebootScene({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, isMobile ? 6.8 : 6.0], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.75} />
      <pointLight position={[4, 4, 6]} intensity={2.2} color="#18C8D4" />
      <pointLight position={[-4, -3, 5]} intensity={1.7} color="#70C900" />
      <directionalLight position={[0, 5, 5]} intensity={1.1} color="#ffffff" />

      <RebootCircuitReactor isMobile={isMobile} />
      <BrandAtmosphereParticles count={isMobile ? 80 : 180} />
      <Sparkles
        count={isMobile ? 22 : 52}
        scale={[6.8, 5.2, 3.6]}
        size={1.8}
        speed={0.28}
        color="#18C8D4"
        opacity={0.55}
      />
    </Canvas>
  );
}
