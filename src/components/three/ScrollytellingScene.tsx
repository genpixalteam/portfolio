"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { createUITexture } from "./textures";
import { StudioMonitor, StudioPhone, StudioTablet } from "./devices";
import type { ViewportTier } from "@/hooks/useDeviceCapability";

interface ScrollytellingSceneProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  tier: ViewportTier;
}

export function ScrollytellingScene({
  progressRef,
  reducedMotion,
  tier,
}: ScrollytellingSceneProps) {
  const stageGroupRef = useRef<THREE.Group>(null);
  const tabletRef = useRef<THREE.Group>(null);
  const monitorRef = useRef<THREE.Group>(null);
  const apiLayerRef = useRef<THREE.Group>(null);
  const backendLayerRef = useRef<THREE.Group>(null);
  const dbLayerRef = useRef<THREE.Group>(null);
  const phoneRef = useRef<THREE.Group>(null);

  const textures = useMemo(() => {
    return {
      wireframe: createUITexture("wireframe"),
      browser: createUITexture("browser"),
      dashboard: createUITexture("dashboard"),
      mobile: createUITexture("mobile"),
    };
  }, []);

  useEffect(() => {
    return () => {
      textures.wireframe.dispose();
      textures.browser.dispose();
      textures.dashboard.dispose();
      textures.mobile.dispose();
    };
  }, [textures]);

  const baseScale = tier === "mobile" ? 0.58 : tier === "tablet" ? 0.76 : 0.88;

  useFrame((state, delta) => {
    const group = stageGroupRef.current;
    const tablet = tabletRef.current;
    const monitor = monitorRef.current;
    const api = apiLayerRef.current;
    const back = backendLayerRef.current;
    const db = dbLayerRef.current;
    const phone = phoneRef.current;

    if (!group || !tablet || !monitor || !api || !back || !db || !phone) return;

    const p = reducedMotion ? 0.5 : progressRef.current;
    const damp = Math.min(1, delta * 6);

    const explodeFactor =
      p < 0.25
        ? 0
        : p < 0.55
          ? (p - 0.25) / 0.3
          : p < 0.82
            ? 1 - (p - 0.55) / 0.27
            : 0;

    const productSpread =
      p < 0.45
        ? 0
        : p < 0.82
          ? (p - 0.45) / 0.37
          : 1 - ((p - 0.82) / 0.18) * 0.25;

    const ecosystemLock = p > 0.82 ? (p - 0.82) / 0.18 : 0;

    // Smooth camera & studio turntable angle
    const targetRotY =
      -0.12 + explodeFactor * 0.58 - productSpread * 0.3 + ecosystemLock * 0.1;
    const targetRotX = 0.08 + explodeFactor * 0.1 - ecosystemLock * 0.04;

    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, damp);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, damp);

    const targetCamZ = 6.5 - ecosystemLock * 0.45 + explodeFactor * 0.45;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, damp);

    // Stage 1: Tablet front-and-center with Wireframe blueprint, shifts left in Stage 3
    const tabletX = THREE.MathUtils.lerp(0, -1.45, productSpread);
    const tabletZ = THREE.MathUtils.lerp(0.55, 0.45, productSpread) + explodeFactor * 0.35;
    const tabletScale = THREE.MathUtils.lerp(1.05, 0.72, productSpread);
    tablet.position.x = THREE.MathUtils.lerp(tablet.position.x, tabletX, damp);
    tablet.position.z = THREE.MathUtils.lerp(tablet.position.z, tabletZ, damp);
    tablet.position.y = THREE.MathUtils.lerp(tablet.position.y, -0.25 * productSpread, damp);
    tablet.scale.setScalar(THREE.MathUtils.lerp(tablet.scale.x, tabletScale, damp));

    // Stage 2: Technical Architecture Layers separate along Z-axis
    api.position.z = THREE.MathUtils.lerp(api.position.z, -0.25 + explodeFactor * 0.15, damp);
    back.position.z = THREE.MathUtils.lerp(back.position.z, -0.45 - explodeFactor * 0.55, damp);
    db.position.z = THREE.MathUtils.lerp(db.position.z, -0.65 - explodeFactor * 1.15, damp);

    // Stage 3 & 4: Studio Monitor & Smartphone emerge into full ecosystem
    const monitorScale = THREE.MathUtils.lerp(0.65, 0.92, productSpread);
    monitor.scale.setScalar(THREE.MathUtils.lerp(monitor.scale.x, monitorScale, damp));
    monitor.position.z = THREE.MathUtils.lerp(monitor.position.z, -0.5 + explodeFactor * 0.65, damp);

    const phoneX = THREE.MathUtils.lerp(0.5, 1.55, productSpread);
    const phoneScale = THREE.MathUtils.lerp(0.45, 0.92, productSpread);
    phone.position.x = THREE.MathUtils.lerp(phone.position.x, phoneX, damp);
    phone.position.z = THREE.MathUtils.lerp(phone.position.z, -0.1 + productSpread * 0.75, damp);
    phone.position.y = THREE.MathUtils.lerp(phone.position.y, -0.35, damp);
    phone.scale.setScalar(THREE.MathUtils.lerp(phone.scale.x, phoneScale, damp));
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[6, 8, 6]} intensity={1.35} color="#fffdf8" />
      <directionalLight position={[-6, 4, -4]} intensity={0.8} color="#f4f3ee" />
      <Environment preset="studio" environmentIntensity={0.68} />

      <group ref={stageGroupRef} scale={baseScale} position={[0, 0.1, 0]}>
        {/* Stage 1 & 3: Studio Tablet (Wireframe Architecture -> Product Tablet) */}
        <group ref={tabletRef} position={[0, 0, 0.55]} rotation={[0, 0.08, 0]}>
          <StudioTablet texture={textures.wireframe} />
        </group>

        {/* Stage 2 & 3: Studio Monitor (Desktop Web Platform) */}
        <group ref={monitorRef} position={[0.15, 0.05, -0.5]} scale={0.65}>
          <StudioMonitor texture={textures.browser} />
        </group>

        {/* Stage 2: API & Integration Layer */}
        <group ref={apiLayerRef} position={[0, 0.15, -0.25]}>
          <RoundedBox args={[2.5, 1.5, 0.035]} radius={0.03} smoothness={3}>
            <meshStandardMaterial color="#059669" roughness={0.35} metalness={0.35} />
          </RoundedBox>
        </group>

        {/* Stage 2: Backend Services Layer */}
        <group ref={backendLayerRef} position={[0, 0.15, -0.45]}>
          <RoundedBox args={[2.45, 1.46, 0.04]} radius={0.03} smoothness={3}>
            <meshStandardMaterial color="#363632" roughness={0.35} metalness={0.55} />
          </RoundedBox>
        </group>

        {/* Stage 2: Database Storage Layer */}
        <group ref={dbLayerRef} position={[0, 0.15, -0.65]}>
          <RoundedBox args={[2.35, 1.38, 0.06]} radius={0.04} smoothness={3}>
            <meshStandardMaterial color="#262622" roughness={0.3} metalness={0.6} />
          </RoundedBox>
          {[-0.6, 0, 0.6].map((x) => (
            <mesh key={x} position={[x, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.2, 0.2, 0.12, 24]} />
              <meshStandardMaterial color="#585850" metalness={0.7} roughness={0.25} />
            </mesh>
          ))}
        </group>

        {/* Stage 3 & 4: Studio Smartphone */}
        <group ref={phoneRef} position={[0.5, -0.35, -0.1]} rotation={[0, -0.2, 0]} scale={0.45}>
          <StudioPhone texture={textures.mobile} />
        </group>

        <ContactShadows
          position={[0, -1.1, 0.2]}
          opacity={0.5}
          scale={8}
          blur={2.2}
          far={3.2}
          color="#000000"
        />
      </group>
    </>
  );
}
