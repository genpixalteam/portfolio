"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { createUITexture } from "./textures";
import { StudioLaptop, StudioMonitor, StudioPhone } from "./devices";
import type { ViewportTier } from "@/hooks/useDeviceCapability";

interface HeroSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  tier: ViewportTier;
}

export function HeroScene({
  scrollProgressRef,
  reducedMotion,
  tier,
}: HeroSceneProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const monitorRef = useRef<THREE.Group>(null);
  const laptopRef = useRef<THREE.Group>(null);
  const phoneRef = useRef<THREE.Group>(null);

  const textures = useMemo(() => {
    return {
      browser: createUITexture("browser", tier),
      dashboard: createUITexture("dashboard", tier),
      mobile: createUITexture("mobile", tier),
    };
  }, [tier]);

  useEffect(() => {
    return () => {
      textures.browser.dispose();
      textures.dashboard.dispose();
      textures.mobile.dispose();
    };
  }, [textures]);

  const baseScale = tier === "mobile" ? 0.86 : tier === "tablet" ? 0.84 : 0.84;

  useFrame((state, delta) => {
    const root = rootGroupRef.current;
    const laptop = laptopRef.current;
    const phone = phoneRef.current;
    if (!root || !laptop || !phone) return;

    const scroll = scrollProgressRef.current;
    const damp = Math.min(1, Math.min(delta, 0.05) * 5);

    if (reducedMotion) {
      root.rotation.set(0.06, -0.1, 0);
      root.position.set(0, 0.2, 0);
      return;
    }

    const pointerX = tier === "mobile" ? 0 : state.pointer.x;
    const pointerY = tier === "mobile" ? 0 : state.pointer.y;

    const targetRotY = -0.1 + pointerX * 0.1 - scroll * 0.25;
    const targetRotX = 0.08 - pointerY * 0.05 + scroll * 0.12;
    const targetPosY = 0.2 - scroll * 0.35;

    root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, targetRotY, damp);
    root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, targetRotX, damp);
    root.position.y = THREE.MathUtils.lerp(root.position.y, targetPosY, damp);
  });

  return (
    <>
      <ambientLight intensity={0.85} />
      <hemisphereLight args={["#ffffff", "#262b28", 0.7]} />
      <directionalLight position={[6, 8, 6]} intensity={1.45} color="#fffdf8" />
      <directionalLight position={[-6, 4, -4]} intensity={0.95} color="#f4f3ee" />
      <pointLight position={[0, 3, 5]} intensity={0.6} color="#ffffff" />

      <group ref={rootGroupRef} scale={baseScale} position={[0, 0.2, 0]}>
        {/* Studio Desktop Monitor */}
        <group ref={monitorRef}>
          <StudioMonitor
            texture={textures.browser}
            position={[0.18, 0.12, -0.35]}
            rotation={[0, -0.1, 0]}
            enableGlassSheen={tier === "desktop"}
          />
        </group>

        {/* Studio Laptop */}
        <group ref={laptopRef}>
          <StudioLaptop
            texture={textures.dashboard}
            position={[-1.18, -1.0, 0.78]}
            rotation={[0, 0.3, 0]}
            scale={0.88}
            enableGlassSheen={tier === "desktop"}
          />
        </group>

        {/* Studio Smartphone */}
        <group ref={phoneRef}>
          <StudioPhone
            texture={textures.mobile}
            position={[1.38, -0.3, 0.92]}
            rotation={[-0.04, -0.24, 0]}
            scale={0.94}
            enableGlassSheen={tier === "desktop"}
          />
        </group>

        <ContactShadows
          position={[0, -1.05, 0.2]}
          opacity={0.28}
          scale={8}
          blur={2.4}
          far={3.2}
          frames={1}
          resolution={tier === "desktop" ? 256 : 128}
          color="#141916"
        />
      </group>
    </>
  );
}
