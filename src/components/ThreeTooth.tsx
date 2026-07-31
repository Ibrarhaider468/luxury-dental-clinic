'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment, Sphere } from '@react-three/drei';
import * as THREE from 'three';

function Tooth() {
  const meshRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
    if (glowRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
      glowRef.current.scale.setScalar(scale);
    }
  });

  // Create a tooth-like shape using multiple geometries
  return (
    <group ref={meshRef} position={[0, 0, 0]}>
      {/* Main tooth body - crown */}
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.5}>
        <mesh position={[0, 0.3, 0]}>
          <sphereGeometry args={[1, 64, 64]} />
          <MeshDistortMaterial
            color="#FFFFFF"
            radius={0.4}
            distort={0.15}
            metalness={0.9}
            roughness={0.1}
            envMapIntensity={1}
            transparent
            opacity={0.95}
          />
        </mesh>
        
        {/* Tooth root */}
        <mesh position={[0, -0.8, 0]}>
          <coneGeometry args={[0.6, 1.6, 32]} />
          <meshStandardMaterial
            color="#F1F5F9"
            metalness={0.7}
            roughness={0.2}
            transparent
            opacity={0.9}
          />
        </mesh>

        {/* Glow effect */}
        <mesh ref={glowRef} scale={1.15}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={0.08}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Inner light core */}
        <Sphere args={[0.3, 16, 16]}>
          <meshBasicMaterial color="#E0F2FE" transparent opacity={0.6} />
        </Sphere>
      </Float>
    </group>
  );
}

function Particles() {
  const particles = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
      ] as [number, number, number],
      scale: Math.random() * 0.05 + 0.02,
      speed: Math.random() * 2 + 1,
    }));
  }, []);

  return (
    <>
      {particles.map((particle, i) => (
        <Particle key={i} {...particle} />
      ))}
    </>
  );
}

function Particle({ position, scale, speed }: { position: [number, number, number]; scale: number; speed: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.5;
      ref.current.position.x = position[0] + Math.cos(state.clock.elapsedTime * speed * 0.7) * 0.3;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[scale, 8, 8]} />
      <meshBasicMaterial color="#38BDF8" transparent opacity={0.6} />
    </mesh>
  );
}

export default function ThreeTooth({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#FFFFFF" />
        <pointLight position={[-5, 5, 5]} intensity={0.8} color="#38BDF8" />
        <pointLight position={[5, -5, 5]} intensity={0.5} color="#14B8A6" />
        
        <Tooth />
        <Particles />
        
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
