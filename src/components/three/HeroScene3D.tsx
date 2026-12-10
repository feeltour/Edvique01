import React, { Component, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'motion/react';
import * as THREE from 'three';
import { HeroSceneFallback } from '@/components/three/HeroSceneFallback';

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function AcademicPolyhedron({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.current.y * 0.25 + 0.18,
        0.06
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -pointer.current.x * 0.18,
        0.06
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.35;
      innerRef.current.rotation.x += dt * 0.15;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.16;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.12;
    }
  });

  return (
    <group ref={groupRef} scale={0.85}>
      {/* Outer crystalline wireframe icosahedron */}
      <mesh>
        <icosahedronGeometry args={[1.38, 0]} />
        <meshStandardMaterial
          color="#1D4ED8"
          wireframe
          transparent
          opacity={0.34}
        />
      </mesh>

      {/* Inner faceted academic core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.78, 0]} />
        <meshStandardMaterial
          color="#1D4ED8"
          roughness={0.28}
          metalness={0.18}
          flatShading
        />
      </mesh>

      {/* Orbiting syllabus ring A */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.28, 0]}>
        <torusGeometry args={[1.82, 0.018, 12, 72]} />
        <meshStandardMaterial color="#3B82F6" transparent opacity={0.45} />
      </mesh>

      {/* Orbiting syllabus ring B */}
      <mesh ref={ringBRef} rotation={[-Math.PI / 3.1, -0.35, 0.4]}>
        <torusGeometry args={[2.08, 0.014, 12, 72]} />
        <meshStandardMaterial color="#64748B" transparent opacity={0.32} />
      </mesh>

      {/* Four cardinal pillar nodes */}
      {[
        [1.82, 0, 0],
        [-1.82, 0, 0],
        [0, 1.5, 0.95],
        [0, -1.5, -0.95],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#1D4ED8' : '#0B1324'}
            roughness={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  if (prefersReduced) {
    return <HeroSceneFallback />;
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        if (e.pointerType === 'touch') return;
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect || rect.width === 0 || rect.height === 0) return;
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }}
      onPointerLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
      className="w-full h-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D academic knowledge structure"
    >
      <WebGLErrorBoundary fallback={<HeroSceneFallback />}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.9], fov: 38 }}
          frameloop={inView && tabVisible ? 'always' : 'demand'}
          gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        >
          <ambientLight intensity={1.1} />
          <directionalLight position={[4, 6, 5]} intensity={1.4} color="#FFFFFF" />
          <directionalLight position={[-4, -3, -2]} intensity={0.45} color="#93C5FD" />
          <AcademicPolyhedron pointer={pointerRef} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
