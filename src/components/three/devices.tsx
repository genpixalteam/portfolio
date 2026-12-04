"use client";

import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";

interface DeviceScreenProps {
  texture: THREE.Texture;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}

/**
 * Studio Desktop Monitor with chamfered aluminum housing, recessed glass bezel,
 * machined stand neck, weighted base, and subtle glass reflection.
 */
export function StudioMonitor({
  texture,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}: DeviceScreenProps) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Display Head */}
      <group position={[0, 0.32, 0]}>
        {/* Anodized Aluminum Outer Chassis */}
        <RoundedBox args={[3.16, 1.96, 0.06]} radius={0.035} smoothness={4}>
          <meshStandardMaterial color="#4a4a44" roughness={0.22} metalness={0.85} />
        </RoundedBox>
        {/* Recessed Black Glass Bezel */}
        <RoundedBox
          args={[3.1, 1.9, 0.015]}
          radius={0.025}
          smoothness={4}
          position={[0, 0, 0.028]}
        >
          <meshStandardMaterial color="#0b0b0c" roughness={0.18} metalness={0.35} />
        </RoundedBox>
        {/* Active Display Panel */}
        <mesh position={[0, -0.01, 0.038]}>
          <planeGeometry args={[2.98, 1.76]} />
          <meshBasicMaterial map={texture} />
        </mesh>
        {/* Subtle Glass Specular Reflection */}
        <mesh position={[0, -0.01, 0.04]}>
          <planeGeometry args={[2.98, 1.76]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transparent
            opacity={0.05}
            roughness={0.06}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>
        {/* Top Webcam Lens */}
        <mesh position={[0, 0.91, 0.038]}>
          <circleGeometry args={[0.018, 16]} />
          <meshStandardMaterial color="#1e1f24" metalness={0.6} roughness={0.2} />
        </mesh>
      </group>

      {/* Machined Aluminum Stand Neck */}
      <mesh position={[0, -0.68, -0.14]} rotation={[-0.14, 0, 0]}>
        <boxGeometry args={[0.32, 0.92, 0.045]} />
        <meshStandardMaterial color="#5c5c55" roughness={0.24} metalness={0.88} />
      </mesh>

      {/* Weighted Stand Foot */}
      <RoundedBox
        args={[1.05, 0.035, 0.62]}
        radius={0.012}
        smoothness={3}
        position={[0, -1.12, -0.04]}
      >
        <meshStandardMaterial color="#4e4e47" roughness={0.24} metalness={0.88} />
      </RoundedBox>
    </group>
  );
}

/**
 * Realistic Laptop with aluminum unibody deck, recessed keyboard, trackpad,
 * and 108-degree hinged display lid.
 */
export function StudioLaptop({
  texture,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}: DeviceScreenProps) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Unibody Base */}
      <RoundedBox
        args={[1.9, 0.045, 1.28]}
        radius={0.018}
        smoothness={3}
        position={[0, 0, 0]}
      >
        <meshStandardMaterial color="#4e4e48" roughness={0.24} metalness={0.86} />
      </RoundedBox>

      {/* Keyboard Recess & Deck */}
      <mesh position={[0, 0.024, -0.14]}>
        <boxGeometry args={[1.54, 0.004, 0.58]} />
        <meshStandardMaterial color="#141416" roughness={0.55} metalness={0.2} />
      </mesh>

      {/* Keycap Grid Rows */}
      {[-0.36, -0.25, -0.14, -0.03, 0.08].map((z) => (
        <mesh key={z} position={[0, 0.028, z]}>
          <boxGeometry args={[1.46, 0.006, 0.075]} />
          <meshStandardMaterial color="#1f2024" roughness={0.45} metalness={0.25} />
        </mesh>
      ))}

      {/* Glass Trackpad */}
      <mesh position={[0, 0.024, 0.36]}>
        <boxGeometry args={[0.64, 0.003, 0.38]} />
        <meshStandardMaterial color="#383834" roughness={0.18} metalness={0.5} />
      </mesh>

      {/* Hinged Display Lid (tilted ~108 deg) */}
      <group position={[0, 0.02, -0.62]} rotation={[-0.22, 0, 0]}>
        <group position={[0, 0.61, 0]}>
          <RoundedBox args={[1.9, 1.22, 0.028]} radius={0.024} smoothness={4}>
            <meshStandardMaterial color="#484842" roughness={0.22} metalness={0.86} />
          </RoundedBox>
          <RoundedBox
            args={[1.85, 1.17, 0.008]}
            radius={0.018}
            smoothness={4}
            position={[0, 0, 0.013]}
          >
            <meshStandardMaterial color="#0b0b0c" roughness={0.18} metalness={0.3} />
          </RoundedBox>
          <mesh position={[0, -0.01, 0.019]}>
            <planeGeometry args={[1.76, 1.08]} />
            <meshBasicMaterial map={texture} />
          </mesh>
          <mesh position={[0, -0.01, 0.021]}>
            <planeGeometry args={[1.76, 1.08]} />
            <meshPhysicalMaterial
              color="#ffffff"
              transparent
              opacity={0.05}
              roughness={0.08}
              clearcoat={1}
            />
          </mesh>
          {/* Camera Notch */}
          <mesh position={[0, 0.555, 0.02]}>
            <boxGeometry args={[0.16, 0.032, 0.004]} />
            <meshStandardMaterial color="#0b0b0c" />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/**
 * Slim Anodized Tablet with uniform bezel and subtle glass reflection.
 */
export function StudioTablet({
  texture,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}: DeviceScreenProps) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <RoundedBox args={[2.16, 1.52, 0.042]} radius={0.055} smoothness={4}>
        <meshStandardMaterial color="#4c4c46" roughness={0.22} metalness={0.86} />
      </RoundedBox>
      <RoundedBox
        args={[2.1, 1.46, 0.012]}
        radius={0.045}
        smoothness={4}
        position={[0, 0, 0.019]}
      >
        <meshStandardMaterial color="#0a0a0b" roughness={0.16} metalness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0, 0.027]}>
        <planeGeometry args={[1.98, 1.34]} />
        <meshBasicMaterial map={texture} />
      </mesh>
      <mesh position={[0, 0, 0.029]}>
        <planeGeometry args={[1.98, 1.34]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.05}
          roughness={0.06}
          clearcoat={1}
        />
      </mesh>
    </group>
  );
}

/**
 * Modern Smartphone with brushed titanium frame, side buttons,
 * Dynamic Island pill, and glass sheen.
 */
export function StudioPhone({
  texture,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}: DeviceScreenProps) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Brushed Titanium Chassis */}
      <RoundedBox args={[0.74, 1.52, 0.05]} radius={0.095} smoothness={4}>
        <meshStandardMaterial color="#54544e" roughness={0.2} metalness={0.88} />
      </RoundedBox>
      {/* Front Glass Bezel */}
      <RoundedBox
        args={[0.7, 1.48, 0.012]}
        radius={0.085}
        smoothness={4}
        position={[0, 0, 0.022]}
      >
        <meshStandardMaterial color="#0a0a0b" roughness={0.14} metalness={0.3} />
      </RoundedBox>
      {/* Screen */}
      <mesh position={[0, 0, 0.03]}>
        <planeGeometry args={[0.65, 1.41]} />
        <meshBasicMaterial map={texture} />
      </mesh>
      {/* Glass Specular Sheen */}
      <mesh position={[0, 0, 0.032]}>
        <planeGeometry args={[0.65, 1.41]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.055}
          roughness={0.05}
          clearcoat={1}
        />
      </mesh>
      {/* Dynamic Island Pill */}
      <RoundedBox
        args={[0.17, 0.038, 0.004]}
        radius={0.018}
        smoothness={3}
        position={[0, 0.655, 0.033]}
      >
        <meshStandardMaterial color="#080809" />
      </RoundedBox>
      {/* Side Power & Volume Buttons */}
      <mesh position={[0.376, 0.22, 0]}>
        <boxGeometry args={[0.012, 0.16, 0.018]} />
        <meshStandardMaterial color="#66665e" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-0.376, 0.28, 0]}>
        <boxGeometry args={[0.012, 0.11, 0.018]} />
        <meshStandardMaterial color="#66665e" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-0.376, 0.12, 0]}>
        <boxGeometry args={[0.012, 0.11, 0.018]} />
        <meshStandardMaterial color="#66665e" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}
