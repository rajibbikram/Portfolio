"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  Text,
  Sphere,
  Torus,
  MeshDistortMaterial,
  Environment,
} from "@react-three/drei";

import { useRef } from "react";
import * as THREE from "three";

/* ---------------- Laptop ---------------- */

function Laptop() {
  const group = useRef();

  useFrame((state) => {
    group.current.rotation.y =
      state.clock.getElapsedTime() * 0.35;

    group.current.position.y =
      Math.sin(state.clock.getElapsedTime()) * 0.15;
  });

  return (
    <group ref={group}>
      {/* Base */}

      <mesh position={[0, -0.4, 0]}>
        <boxGeometry args={[2.2, 0.12, 1.4]} />
        <meshStandardMaterial
          color="#1f2937"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Screen */}

      <mesh
        position={[0, 0.45, -0.55]}
        rotation={[-0.6, 0, 0]}
      >
        <boxGeometry args={[2.1, 1.25, 0.08]} />
        <meshStandardMaterial
          color="#111827"
          metalness={1}
          roughness={0.15}
        />
      </mesh>

      {/* Screen Light */}

      <mesh
        position={[0, 0.45, -0.51]}
        rotation={[-0.6, 0, 0]}
      >
        <planeGeometry args={[1.9, 1.05]} />

        <meshBasicMaterial color="#2563eb" />
      </mesh>
    </group>
  );
}

/* ---------------- Floating Tech ---------------- */

function FloatingTech() {
  return (
    <>
      <Float speed={3} rotationIntensity={1} floatIntensity={2}>
        <Text
          position={[-2, 1.6, 0]}
          fontSize={0.28}
          color="#61dafb"
        >
          React
        </Text>
      </Float>

      <Float speed={2}>
        <Text
          position={[2, 1.1, 0]}
          fontSize={0.26}
          color="#ffffff"
        >
          Next.js
        </Text>
      </Float>

      <Float speed={4}>
        <Text
          position={[-2.2, -1.2, 0]}
          fontSize={0.24}
          color="#68a063"
        >
          Node.js
        </Text>
      </Float>

      <Float speed={3}>
        <Text
          position={[2.1, -1.1, 0]}
          fontSize={0.24}
          color="#4DB33D"
        >
          MongoDB
        </Text>
      </Float>
    </>
  );
}

/* ---------------- Animated Sphere ---------------- */

function EnergySphere() {
  return (
    <Float speed={2}>
      <Sphere args={[0.5, 64, 64]} position={[0, 1.8, 0]}>
        <MeshDistortMaterial
          color="#3b82f6"
          speed={4}
          distort={0.4}
          roughness={0}
        />
      </Sphere>
    </Float>
  );
}

/* ---------------- Rings ---------------- */

function Rings() {
  const ring = useRef();

  useFrame((state) => {
    ring.current.rotation.z =
      state.clock.getElapsedTime() * 0.4;
  });

  return (
    <group ref={ring}>
      <Torus
        args={[2.6, 0.02, 16, 100]}
        rotation={[1.3, 0, 0]}
      >
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={2}
        />
      </Torus>

      <Torus
        args={[3.1, 0.02, 16, 100]}
        rotation={[0.8, 0.5, 0]}
      >
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={2}
        />
      </Torus>
    </group>
  );
}

/* ---------------- Lights ---------------- */

function Lights() {
  return (
    <>
      <ambientLight intensity={1.3} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={3}
      />

      <pointLight
        position={[-5, 3, 3]}
        intensity={3}
        color="#2563eb"
      />

      <pointLight
        position={[5, -3, 3]}
        intensity={2}
        color="#9333ea"
      />
    </>
  );
}

/* ---------------- Main ---------------- */

export default function Hero3D() {
  return (
    <div
      style={{
        width: "100%",
        height: "650px",
      }}
    >
      <Canvas
        camera={{
          position: [0, 0, 6],
          fov: 45,
        }}
      >
        <Environment preset="city" />

        <Lights />

        <Laptop />

        <EnergySphere />

        <FloatingTech />

        <Rings />

        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={1}
        />
      </Canvas>
    </div>
  );
}