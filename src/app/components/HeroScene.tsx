"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
  RoundedBox,
} from "@react-three/drei";
import * as THREE from "three";

export type SceneVariant = "hero" | "cta";

// The site's blue palette, so the 3D pieces sit naturally on the accent panels
const COLORS = {
  white: "#ffffff",
  ice: "#e6eaff",
  periwinkle: "#8a97ff",
  accent: "#2e4bef",
  deep: "#1c26a8",
};

// Shared pointer position in the range -1..1, tracked on the window so the
// scene reacts even when the cursor is over the text next to it.
const pointer = { x: 0, y: 0 };

function Rig({ children, width }: { children: ReactNode; width: number }) {
  const group = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  // Shrink the composition on narrow canvases so satellites stay in frame
  const scale = Math.min(1, viewport.width / width);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      pointer.x * 0.35,
      3,
      delta
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -pointer.y * 0.2,
      3,
      delta
    );
  });

  return (
    <group ref={group} scale={scale}>
      {children}
    </group>
  );
}

function OrbitRing({
  radius,
  tilt,
  speed,
  color,
}: {
  radius: number;
  tilt: [number, number, number];
  speed: number;
  color: string;
}) {
  const spin = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (spin.current) spin.current.rotation.z += delta * speed;
  });

  return (
    <group rotation={tilt}>
      <group ref={spin}>
        <mesh>
          <torusGeometry args={[radius, 0.014, 8, 120]} />
          <meshStandardMaterial color={color} metalness={0.9} roughness={0.2} />
        </mesh>
        {/* A bead riding the ring, so its motion reads */}
        <mesh position={[radius, 0, 0]}>
          <sphereGeometry args={[0.07, 24, 24]} />
          <meshStandardMaterial
            color={COLORS.white}
            emissive={COLORS.periwinkle}
            emissiveIntensity={0.6}
          />
        </mesh>
      </group>
    </group>
  );
}

function Spinner({ children, speed = 0.3 }: { children: ReactNode; speed?: number }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * speed * 0.6;
    ref.current.rotation.y += delta * speed;
  });

  return <group ref={ref}>{children}</group>;
}

function Glossy({ color }: { color: string }) {
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={0.12}
      metalness={0.25}
      clearcoat={1}
      clearcoatRoughness={0.08}
    />
  );
}

function HeroComposition() {
  return (
    <Rig width={6.4}>
      {/* Liquid core */}
      <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh scale={1.25}>
          <icosahedronGeometry args={[1, 20]} />
          {/* Iridescent sheen gives the core a holographic, AR/VR feel */}
          <MeshDistortMaterial
            color="#f3f5ff"
            distort={0.35}
            speed={1.6}
            roughness={0.05}
            metalness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.05}
            iridescence={1}
            iridescenceIOR={1.4}
            iridescenceThicknessRange={[120, 650]}
          />
        </mesh>
      </Float>

      <OrbitRing radius={1.9} tilt={[1.2, 0.2, 0]} speed={0.5} color={COLORS.white} />
      <OrbitRing radius={2.3} tilt={[1.5, -0.5, 0.4]} speed={-0.35} color={COLORS.periwinkle} />

      {/* Satellites, one per discipline */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1.2} position={[-2.1, 1.25, -0.4]}>
        <Spinner speed={0.4}>
          <RoundedBox args={[0.6, 0.6, 0.6]} radius={0.12} smoothness={4}>
            <Glossy color={COLORS.deep} />
          </RoundedBox>
        </Spinner>
      </Float>
      <Float speed={1.7} rotationIntensity={1.2} floatIntensity={1} position={[2.2, 1.05, 0.2]}>
        <Spinner speed={0.5}>
          <mesh>
            <torusGeometry args={[0.32, 0.13, 32, 64]} />
            <Glossy color={COLORS.white} />
          </mesh>
        </Spinner>
      </Float>
      <Float speed={2.2} rotationIntensity={1} floatIntensity={1.1} position={[1.9, -1.35, 0.5]}>
        <Spinner speed={0.35}>
          <mesh>
            <octahedronGeometry args={[0.42]} />
            <Glossy color={COLORS.periwinkle} />
          </mesh>
        </Spinner>
      </Float>
      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.4} position={[-1.8, -1.25, 0.7]}>
        <mesh>
          <sphereGeometry args={[0.22, 32, 32]} />
          <Glossy color={COLORS.white} />
        </mesh>
      </Float>
      <Float speed={1.9} rotationIntensity={1.4} floatIntensity={1} position={[-2.55, -0.1, -0.9]}>
        <Spinner speed={0.45}>
          <mesh>
            <capsuleGeometry args={[0.14, 0.45, 8, 24]} />
            <Glossy color={COLORS.accent} />
          </mesh>
        </Spinner>
      </Float>
    </Rig>
  );
}

function CtaComposition() {
  return (
    <Rig width={4.6}>
      <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.7}>
        <Spinner speed={0.25}>
          <mesh>
            <torusKnotGeometry args={[0.85, 0.28, 160, 24, 2, 3]} />
            <meshPhysicalMaterial
              color={COLORS.ice}
              roughness={0.08}
              metalness={0.3}
              clearcoat={1}
              clearcoatRoughness={0.05}
            />
          </mesh>
        </Spinner>
      </Float>
      <OrbitRing radius={1.75} tilt={[1.3, 0.3, 0]} speed={0.45} color={COLORS.white} />
      <Float speed={2} rotationIntensity={1} floatIntensity={1.2} position={[1.7, 1.05, 0.3]}>
        <Spinner speed={0.5}>
          <RoundedBox args={[0.42, 0.42, 0.42]} radius={0.09} smoothness={4}>
            <Glossy color={COLORS.periwinkle} />
          </RoundedBox>
        </Spinner>
      </Float>
      <Float speed={1.6} rotationIntensity={0.8} floatIntensity={1.3} position={[-1.6, -1.0, 0.5]}>
        <mesh>
          <sphereGeometry args={[0.2, 32, 32]} />
          <Glossy color={COLORS.white} />
        </mesh>
      </Float>
    </Rig>
  );
}

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <pointLight position={[-4, -2, 2]} intensity={18} color={COLORS.periwinkle} />
      {/* Procedural studio reflections — no HDR file to download */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} color={COLORS.white} position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={2} color={COLORS.periwinkle} position={[-5, 0, 2]} scale={[6, 3, 1]} />
        <Lightformer form="ring" intensity={2.5} color="#3b5bff" position={[5, 1, 0]} scale={3} />
        <Lightformer form="rect" intensity={1.2} color={COLORS.deep} position={[0, -4, 0]} scale={[10, 10, 1]} />
      </Environment>
    </>
  );
}

export default function HeroScene({ variant = "hero" }: { variant?: SceneVariant }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [scrolling, setScrolling] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Hold the scene still while the page scrolls so the GPU is free to keep
    // scrolling smooth, then resume shortly after scrolling stops
    let scrollTimer: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      setScrolling(true);
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => setScrolling(false), 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);

    // Stop rendering while the canvas is scrolled out of view
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting)
    );
    if (wrapper.current) observer.observe(wrapper.current);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      clearTimeout(scrollTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={wrapper} className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={visible && !scrolling && !reducedMotion ? "always" : "demand"}
      >
        <Lighting />
        {variant === "hero" ? <HeroComposition /> : <CtaComposition />}
      </Canvas>
    </div>
  );
}
