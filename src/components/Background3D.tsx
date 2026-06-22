"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
// @ts-expect-error - maath types not available for this path
import * as random from "maath/random/dist/maath-random.esm";
import * as THREE from "three";
import { useTheme } from "next-themes";

function Stars({ isLight }: { isLight: boolean }) {
  const ref = useRef<THREE.Points>(null);

  const sphere = useMemo(
    () => random.inSphere(new Float32Array(5001), { radius: 1.4 }),
    []
  );

  const { resolvedTheme } = useTheme();
  const isLightTheme = resolvedTheme === "light";

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere as Float32Array} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color={isLightTheme ? "#0f172a" : "#ffffff"}
          size={isLightTheme ? 0.004 : 0.003}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={isLightTheme ? 0.8 : 0.75}
        />
      </Points>
    </group>
  );
}

export default function Background3D() {
  const { resolvedTheme } = useTheme();
  // ⚠️ CRITICAL: avoid SSR/client mismatch — only read theme after mount
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isLight = mounted && resolvedTheme === "light";
  // Always render dark bg on server; switch after mount to avoid hydration diff
  const bg = mounted ? (isLight ? "#fafafa" : "#07090f") : "#07090f";

  return (
    // Use suppressHydrationWarning to silence the one-frame diff on mount
    <div
      suppressHydrationWarning
      className="fixed inset-0 z-[-1]"
      style={{ background: bg, transition: mounted ? "background 0.35s ease" : "none" }}
    >
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Stars isLight={isLight} />
      </Canvas>
    </div>
  );
}
