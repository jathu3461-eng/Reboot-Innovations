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

const GLOBE_RADIUS = 2.85;

/** Converts geographic (lat, lon in degrees) into exact 3D spherical coordinates matching Three.js SphereGeometry UV mapping */
function latLonToSphereVec3(
  lat: number,
  lon: number,
  radius: number
): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

interface HubSpec {
  name: string;
  lat: number;
  lon: number;
  isHQ?: boolean;
}

const GLOBE_HUBS: HubSpec[] = [
  { name: "Jaffna, Sri Lanka (HQ)", lat: 9.66, lon: 80.02, isHQ: true },
  { name: "London", lat: 51.5, lon: -0.12 },
  { name: "Dubai", lat: 25.2, lon: 55.27 },
  { name: "Singapore", lat: 1.35, lon: 103.82 },
  { name: "New York", lat: 40.71, lon: -74.0 },
  { name: "Tokyo", lat: 35.68, lon: 139.69 },
  { name: "Sydney", lat: -33.86, lon: 151.2 },
];

/** Custom GLSL Fresnel Atmospheric Rim Glow Shader for authentic 3D planetary realism */
function AtmosphereHalo({ isLight }: { isLight: boolean }) {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColor: {
          value: new THREE.Color(isLight ? "#0799A5" : "#22D3EE"),
        },
        uIntensity: { value: isLight ? 0.42 : 0.78 },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPosition.xyz);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uIntensity;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float rim = 1.0 - max(dot(vNormal, vViewDir), 0.0);
          float glow = pow(rim, 3.2) * uIntensity;
          gl_FragColor = vec4(uColor, glow);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
      side: THREE.FrontSide,
    });
  }, [isLight]);

  useEffect(() => {
    return () => material.dispose();
  }, [material]);

  return (
    <mesh material={material}>
      <sphereGeometry args={[GLOBE_RADIUS * 1.065, 64, 64]} />
    </mesh>
  );
}

/** Pulsing 3D Surface Pin oriented perpendicular to the curved Earth surface */
function SurfaceHubPin({
  hub,
  isLight,
  phase,
  reducedMotion,
}: {
  hub: HubSpec;
  isLight: boolean;
  phase: number;
  reducedMotion: boolean;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const { pos, quat } = useMemo(() => {
    const p = latLonToSphereVec3(hub.lat, hub.lon, GLOBE_RADIUS + 0.025);
    const normal = p.clone().normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      normal
    );
    return { pos: p, quat: q };
  }, [hub.lat, hub.lon]);

  const color = hub.isHQ
    ? isLight
      ? "#4E8F00"
      : "#70C900"
    : isLight
    ? "#0799A5"
    : "#22D3EE";

  useFrame((state) => {
    if (!ringRef.current || reducedMotion) return;
    const t = (state.clock.getElapsedTime() * (hub.isHQ ? 0.85 : 0.55) + phase) % 1;
    ringRef.current.scale.setScalar(1 + t * (hub.isHQ ? 2.6 : 1.9));
    const mat = ringRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = (1 - t) * (hub.isHQ ? 0.85 : 0.55);
  });

  return (
    <group position={pos} quaternion={quat}>
      <mesh>
        <sphereGeometry args={[hub.isHQ ? 0.055 : 0.036, 14, 14]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh ref={ringRef} position={[0, 0, 0.008]}>
        <ringGeometry args={[hub.isHQ ? 0.07 : 0.046, hub.isHQ ? 0.1 : 0.068, 28]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function Interactive3DGlobe({
  isLight,
  isMobile,
  reducedMotion,
  pointerRef,
}: WorldMapSceneProps) {
  const outerRigRef = useRef<THREE.Group>(null);
  const spinGlobeRef = useRef<THREE.Group>(null);
  const orbitalRingRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const [darkTex, setDarkTex] = useState<THREE.Texture | null>(null);
  const [lightTex, setLightTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let active = true;
    let loadedDark: THREE.Texture | null = null;
    let loadedLight: THREE.Texture | null = null;

    loader.load("/images/world-map-dark.jpg", (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.wrapS = THREE.RepeatWrapping;
      loadedDark = tex;
      setDarkTex(tex);
    });

    loader.load("/images/world-map-light.jpg", (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.wrapS = THREE.RepeatWrapping;
      loadedLight = tex;
      setLightTex(tex);
    });

    return () => {
      active = false;
      loadedDark?.dispose();
      loadedLight?.dispose();
    };
  }, []);

  // Subtle 3D Spherical Graticule Wireframe Cage around the Globe
  const graticuleSphereGeom = useMemo(() => {
    return new THREE.SphereGeometry(GLOBE_RADIUS * 1.006, 28, 16);
  }, []);

  // Elevated 3D Great-Circle Signal Arcs wrapping over the spherical Earth from Sri Lanka HQ
  const arcsGeometry = useMemo(() => {
    const hq = GLOBE_HUBS[0];
    const start = latLonToSphereVec3(hq.lat, hq.lon, GLOBE_RADIUS + 0.02);
    const verts: number[] = [];

    for (let i = 1; i < GLOBE_HUBS.length; i++) {
      const target = latLonToSphereVec3(
        GLOBE_HUBS[i].lat,
        GLOBE_HUBS[i].lon,
        GLOBE_RADIUS + 0.02
      );
      const dist = start.distanceTo(target);
      const mid = start
        .clone()
        .add(target)
        .normalize()
        .multiplyScalar(GLOBE_RADIUS + Math.min(0.95, dist * 0.24));

      const curve = new THREE.QuadraticBezierCurve3(start, mid, target);
      const pts = curve.getPoints(36);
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

  // Subtle Floating Atmospheric Micro-Particles orbiting gently in 3D depth
  const particleGeometry = useMemo(() => {
    const count = isMobile ? 40 : 85;
    const verts = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = GLOBE_RADIUS * 1.25 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      verts[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      verts[i * 3 + 1] = r * Math.cos(phi);
      verts[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(verts, 3));
    return geom;
  }, [isMobile]);

  useEffect(() => {
    return () => {
      graticuleSphereGeom.dispose();
      arcsGeometry.dispose();
      particleGeometry.dispose();
    };
  }, [graticuleSphereGeom, arcsGeometry, particleGeometry]);

  // Smooth inertial 3D mouse rotation + parallax + gentle planetary rotation
  useFrame((state, delta) => {
    if (!outerRigRef.current || !spinGlobeRef.current) return;

    if (reducedMotion) {
      // Orient cleanly toward Indian Ocean / Sri Lanka / Europe / Asia
      spinGlobeRef.current.rotation.y = -2.65;
      outerRigRef.current.rotation.set(0.18, 0, 0);
      outerRigRef.current.position.set(0, -0.35, 0);
      return;
    }

    const t = state.clock.getElapsedTime();

    // Continuous smooth real planetary spin
    spinGlobeRef.current.rotation.y += delta * (isMobile ? 0.08 : 0.065);

    let targetPosX = 0;
    let targetPosY = -0.35;
    let targetRotY = 0;
    let targetRotX = 0.2;

    if (isMobile) {
      targetPosX = Math.sin(t * 0.35) * 0.22;
      targetPosY = -0.35 + Math.cos(t * 0.28) * 0.12;
      targetRotY = Math.sin(t * 0.35) * 0.12;
      targetRotX = 0.2 + Math.cos(t * 0.28) * 0.05;
    } else if (pointerRef.current.active) {
      const px = pointerRef.current.x; // -1..1 (right = +1)
      const py = pointerRef.current.y; // -1..1 (up = +1)

      targetPosX = px * 0.55;
      targetPosY = -0.35 + py * 0.28;
      targetRotY = px * 0.32;
      targetRotX = 0.2 - py * 0.18;
    }

    const ease = pointerRef.current.active ? 0.055 : 0.032;
    outerRigRef.current.position.x = THREE.MathUtils.lerp(
      outerRigRef.current.position.x,
      targetPosX,
      ease
    );
    outerRigRef.current.position.y = THREE.MathUtils.lerp(
      outerRigRef.current.position.y,
      targetPosY,
      ease
    );
    outerRigRef.current.rotation.y = THREE.MathUtils.lerp(
      outerRigRef.current.rotation.y,
      targetRotY,
      ease
    );
    outerRigRef.current.rotation.x = THREE.MathUtils.lerp(
      outerRigRef.current.rotation.x,
      targetRotX,
      ease
    );

    if (orbitalRingRef.current) {
      orbitalRingRef.current.rotation.z += delta * 0.08;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.025;
    }
  });

  const activeTexture = isLight ? lightTex : darkTex;
  const globeScale = isMobile ? 0.8 : 1.06;

  return (
    <group ref={outerRigRef} position={[0, -0.35, 0]} scale={globeScale}>
      {/* Rotating 3D Earth Sphere + Surface Pins + 3D Signal Arcs */}
      <group ref={spinGlobeRef} rotation={[0, -2.5, 0]}>
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS, 72, 72]} />
          <meshStandardMaterial
            map={activeTexture ?? undefined}
            color={activeTexture ? "#ffffff" : isLight ? "#dbe9f6" : "#0b1e38"}
            roughness={isLight ? 0.55 : 0.45}
            metalness={isLight ? 0.06 : 0.22}
            emissive={isLight ? "#e0f2fe" : "#07223d"}
            emissiveIntensity={isLight ? 0.08 : 0.32}
          />
        </mesh>

        {/* Ultra-Fine 3D Geodesic Wireframe Overlay for Futuristic Depth */}
        <mesh geometry={graticuleSphereGeom}>
          <meshBasicMaterial
            color={isLight ? "#0799A5" : "#22D3EE"}
            wireframe
            transparent
            opacity={isLight ? 0.07 : 0.09}
          />
        </mesh>

        {/* Elevated 3D Global Signal Arcs */}
        <lineSegments geometry={arcsGeometry}>
          <lineBasicMaterial
            color={isLight ? "#0799A5" : "#22D3EE"}
            transparent
            opacity={isLight ? 0.55 : 0.68}
          />
        </lineSegments>

        {/* Pulsing 3D Surface Location Beacons */}
        {GLOBE_HUBS.map((hub, idx) => (
          <SurfaceHubPin
            key={hub.name}
            hub={hub}
            isLight={isLight}
            phase={idx * 0.16}
            reducedMotion={reducedMotion}
          />
        ))}
      </group>

      {/* Real GLSL Fresnel Atmospheric Rim Glow */}
      <AtmosphereHalo isLight={isLight} />

      {/* Precision Inclined 3D Orbital Halo Ring */}
      <mesh ref={orbitalRingRef} rotation={[Math.PI / 2.35, 0.25, 0]}>
        <torusGeometry args={[GLOBE_RADIUS * 1.22, 0.012, 12, 128]} />
        <meshBasicMaterial
          color={isLight ? "#0799A5" : "#22D3EE"}
          transparent
          opacity={isLight ? 0.28 : 0.36}
        />
      </mesh>

      {/* Subtle Floating 3D Orbital Dust Particles */}
      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          size={0.042}
          color={isLight ? "#0799A5" : "#22D3EE"}
          transparent
          opacity={isLight ? 0.38 : 0.58}
          sizeAttenuation
        />
      </points>
    </group>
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
      camera={{ position: [0, 0.3, isMobile ? 8.8 : 7.8], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      {/* Realistic 3D Studio Lighting for True Spherical Shading & Depth */}
      <ambientLight intensity={isLight ? 0.95 : 0.65} />
      <directionalLight
        position={[6, 5, 5]}
        intensity={isLight ? 1.25 : 2.0}
        color={isLight ? "#ffffff" : "#bae6fd"}
      />
      <pointLight
        position={[-6, -3, 3.5]}
        intensity={isLight ? 0.75 : 1.5}
        color={isLight ? "#0ea5e9" : "#0799A5"}
      />
      <pointLight
        position={[0, 4, -5]}
        intensity={isLight ? 0.45 : 1.2}
        color={isLight ? "#67e8f9" : "#22D3EE"}
      />

      <Interactive3DGlobe
        isLight={isLight}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        pointerRef={pointerRef}
      />
    </Canvas>
  );
}
