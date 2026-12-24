"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";

export interface PointerTarget {
  x: number; // -1..1 (right is positive)
  y: number; // -1..1 (up is positive)
  active: boolean;
}

interface WorldMapSceneProps {
  isLight: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<PointerTarget>;
}

const PLANE_W = 17.6;
const PLANE_H = 9.9;
const CURVE_Z = 1.55;

/** Maps normalized map UV (u: 0..1 left-to-right, v: 0..1 bottom-to-top) onto the exact curved 3D plane */
function uvToCurvedPoint(u: number, v: number, zOffset = 0): [number, number, number] {
  const nx = u * 2 - 1; // -1..1
  const ny = v * 2 - 1; // -1..1
  const x = nx * (PLANE_W / 2);
  const y = ny * (PLANE_H / 2);
  const z = -(nx * nx) * CURVE_Z - (ny * ny) * 0.35 + zOffset;
  return [x, y, z];
}

interface LocationNode {
  name: string;
  u: number; // horizontal position on equirectangular map (0..1)
  v: number; // vertical position on equirectangular map (0..1, bottom to top)
  isHQ?: boolean;
}

// Calibrated to the equirectangular world map projection
const LOCATION_NODES: LocationNode[] = [
  { name: "Sri Lanka (HQ)", u: 0.722, v: 0.452, isHQ: true },
  { name: "London", u: 0.492, v: 0.715 },
  { name: "Dubai", u: 0.652, v: 0.562 },
  { name: "Singapore", u: 0.785, v: 0.405 },
  { name: "New York", u: 0.275, v: 0.655 },
  { name: "Tokyo", u: 0.878, v: 0.625 },
  { name: "Sydney", u: 0.905, v: 0.225 },
];

function PulsingLocationBeacon({
  position,
  isHQ,
  isLight,
  phase,
  reducedMotion,
}: {
  position: [number, number, number];
  isHQ?: boolean;
  isLight: boolean;
  phase: number;
  reducedMotion: boolean;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const coreColor = isHQ
    ? isLight
      ? "#0799A5"
      : "#70C900"
    : isLight
    ? "#0284C7"
    : "#22D3EE";

  useFrame((state) => {
    if (!ringRef.current || reducedMotion) return;
    const t = (state.clock.getElapsedTime() * (isHQ ? 0.78 : 0.52) + phase) % 1;
    const s = 1 + t * (isHQ ? 3.2 : 2.2);
    ringRef.current.scale.setScalar(s);
    const mat = ringRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = (1 - t) * (isHQ ? 0.82 : 0.55);
  });

  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[isHQ ? 0.09 : 0.055, 16, 16]} />
        <meshBasicMaterial color={coreColor} />
      </mesh>
      <mesh ref={ringRef}>
        <ringGeometry args={[isHQ ? 0.11 : 0.07, isHQ ? 0.16 : 0.105, 32]} />
        <meshBasicMaterial
          color={coreColor}
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function CurvedWorldMapAssembly({
  isLight,
  isMobile,
  reducedMotion,
  pointerRef,
}: WorldMapSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const [darkTex, setDarkTex] = useState<THREE.Texture | null>(null);
  const [lightTex, setLightTex] = useState<THREE.Texture | null>(null);

  // Load both crisp HD world map textures once
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let active = true;

    loader.load("/images/world-map-dark.jpg", (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      setDarkTex(tex);
    });

    loader.load("/images/world-map-light.jpg", (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      setLightTex(tex);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      darkTex?.dispose();
      lightTex?.dispose();
    };
  }, [darkTex, lightTex]);

  // Gently curved panoramic 3D geometry for genuine depth & perspective
  const curvedPlaneGeometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(PLANE_W, PLANE_H, 64, 32);
    const pos = geom.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const nx = x / (PLANE_W / 2);
      const ny = y / (PLANE_H / 2);
      const z = -(nx * nx) * CURVE_Z - (ny * ny) * 0.35;
      pos.setZ(i, z);
    }
    pos.needsUpdate = true;
    geom.computeVertexNormals();
    return geom;
  }, []);

  // Curved 3D signal arcs connecting Sri Lanka HQ to global regions
  const arcsGeometry = useMemo(() => {
    const hq = LOCATION_NODES[0];
    const start = new THREE.Vector3(...uvToCurvedPoint(hq.u, hq.v, 0.08));
    const verts: number[] = [];

    for (let i = 1; i < LOCATION_NODES.length; i++) {
      const node = LOCATION_NODES[i];
      const end = new THREE.Vector3(...uvToCurvedPoint(node.u, node.v, 0.08));
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.z += Math.min(1.6, dist * 0.2);
      mid.y += Math.min(0.55, dist * 0.06);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const pts = curve.getPoints(32);
      for (let j = 0; j < pts.length - 1; j++) {
        verts.push(
          pts[j].x,
          pts[j].y,
          pts[j].z,
          pts[j + 1].x,
          pts[j + 1].y,
          pts[j + 1].z
        );
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    return geom;
  }, []);

  // Subtle floating luminous atmospheric particles in front of the curved map
  const particleGeometry = useMemo(() => {
    const count = isMobile ? 36 : 80;
    const verts = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      verts[i * 3] = (Math.random() - 0.5) * 16.5;
      verts[i * 3 + 1] = (Math.random() - 0.5) * 9.2;
      verts[i * 3 + 2] = 0.2 + Math.random() * 2.2;
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(verts, 3));
    return geom;
  }, [isMobile]);

  const beaconNodes = useMemo(
    () =>
      LOCATION_NODES.map((n) => ({
        ...n,
        position: uvToCurvedPoint(n.u, n.v, 0.1),
      })),
    []
  );

  // Smooth cursor-following 3D parallax & inertial return-to-center
  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (reducedMotion) {
      groupRef.current.position.set(0, 0, -0.3);
      groupRef.current.rotation.set(0.03, 0, 0);
      return;
    }

    const t = state.clock.getElapsedTime();
    let targetPosX = 0;
    let targetPosY = 0;
    let targetRotY = 0;
    let targetRotX = 0.03;

    if (isMobile) {
      // Gentle automatic breathing motion on touch devices
      targetPosX = Math.sin(t * 0.34) * 0.36;
      targetPosY = Math.cos(t * 0.26) * 0.16;
      targetRotY = Math.sin(t * 0.34) * 0.08;
      targetRotX = 0.03 + Math.cos(t * 0.26) * 0.04;
    } else if (pointerRef.current.active) {
      const px = pointerRef.current.x; // -1..1 (right = +1)
      const py = pointerRef.current.y; // -1..1 (up = +1)

      // Smoothly move and rotate slightly toward the cursor direction
      targetPosX = px * 0.65;
      targetPosY = py * 0.32;
      targetRotY = px * 0.16;
      targetRotX = 0.03 - py * 0.095;
    } else {
      // Calm slow return toward center when cursor leaves the Contact section
      targetPosX = 0;
      targetPosY = 0;
      targetRotY = 0;
      targetRotX = 0.03;
    }

    const ease = pointerRef.current.active ? 0.06 : 0.035;
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      targetPosX,
      ease
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetPosY,
      ease
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      ease
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      ease
    );

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.012;
      particlesRef.current.position.y = Math.sin(t * 0.38) * 0.12;
    }
  });

  const activeTexture = isLight ? lightTex : darkTex;
  const scale = isMobile ? 0.78 : 1.04;

  return (
    <>
      <group ref={groupRef} scale={scale} position={[0, 0, -0.3]}>
        {/* Crisp Curved 3D World Map Surface */}
        {activeTexture && (
          <mesh geometry={curvedPlaneGeometry}>
            <meshBasicMaterial
              map={activeTexture}
              transparent
              opacity={isLight ? 0.92 : 0.88}
              toneMapped={false}
            />
          </mesh>
        )}

        {/* Curved 3D Global Signal Arcs */}
        <lineSegments geometry={arcsGeometry}>
          <lineBasicMaterial
            color={isLight ? "#0799A5" : "#22D3EE"}
            transparent
            opacity={isLight ? 0.42 : 0.52}
          />
        </lineSegments>

        {/* Pulsing Glowing Location Markers */}
        {beaconNodes.map((node, idx) => (
          <PulsingLocationBeacon
            key={node.name}
            position={node.position}
            isHQ={node.isHQ}
            isLight={isLight}
            phase={idx * 0.16}
            reducedMotion={reducedMotion}
          />
        ))}
      </group>

      {/* Subtle Floating Atmospheric Particles */}
      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          size={0.055}
          color={isLight ? "#0799A5" : "#22D3EE"}
          transparent
          opacity={isLight ? 0.35 : 0.55}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export default function ContactWorldMapScene({
  isLight,
  isMobile,
  reducedMotion,
  pointerRef,
}: WorldMapSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.1, isMobile ? 11.4 : 9.8], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <CurvedWorldMapAssembly
        isLight={isLight}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        pointerRef={pointerRef}
      />
    </Canvas>
  );
}
