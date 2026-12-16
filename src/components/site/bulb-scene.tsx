"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";

// Hanging pear-shaped bulb profile ordered bottom -> top for outward normals
const BULB_PROFILE: THREE.Vector2[] = [
  new THREE.Vector2(0.0, -1.25),
  new THREE.Vector2(0.11, -1.24),
  new THREE.Vector2(0.24, -1.19),
  new THREE.Vector2(0.37, -1.09),
  new THREE.Vector2(0.46, -0.93),
  new THREE.Vector2(0.49, -0.74),
  new THREE.Vector2(0.44, -0.56),
  new THREE.Vector2(0.32, -0.38),
  new THREE.Vector2(0.21, -0.22),
  new THREE.Vector2(0.17, -0.1),
  new THREE.Vector2(0.15, 0.0),
];

const CORD_X = 0.24;
const KNOB_REST_Y = -0.95;

const ss = (t: number, min: number, max: number) =>
  THREE.MathUtils.smoothstep(t, min, max);

// Realistic electrical flicker envelope between switch click (2.02s) and lock-on (3.05s)
function getFlickerPower(t: number): number {
  if (t < 2.02) return 0;

  // Phase 1: Sharp initial spark (2.02s - 2.13s)
  if (t < 2.13) return 0.55 * Math.sin(((t - 2.02) / 0.11) * Math.PI);

  // Phase 2: Brief dead beat (2.13s - 2.26s)
  if (t < 2.26) return 0.02;

  // Phase 3: Double stutter (2.26s - 2.56s)
  if (t < 2.36) return 0.8 * Math.sin(((t - 2.26) / 0.1) * Math.PI);
  if (t < 2.43) return 0.06;
  if (t < 2.56) return 0.72 * Math.sin(((t - 2.43) / 0.13) * Math.PI);

  // Phase 4: Rapid buzz ramping into steady lock-on (2.56s - 3.05s)
  if (t < 3.05) {
    const progress = (t - 2.56) / 0.49;
    const buzz =
      0.5 + 0.5 * Math.sin(t * 78) * Math.cos(t * 31);
    return THREE.MathUtils.clamp(
      THREE.MathUtils.lerp(0.18, 1.0, progress) + (buzz - 0.5) * (1 - progress) * 0.75,
      0.08,
      1.0
    );
  }

  // Phase 5: Locked fully on
  return 1.0;
}

function ArticulatedFinger({
  position,
  length = 0.22,
  curlRef,
  curlMultiplier = 1,
}: {
  position: [number, number, number];
  length?: number;
  curlRef: React.MutableRefObject<number>;
  curlMultiplier?: number;
}) {
  const baseJoint = useRef<THREE.Group>(null);
  const tipJoint = useRef<THREE.Group>(null);

  useFrame(() => {
    const c = curlRef.current * curlMultiplier;
    if (baseJoint.current) baseJoint.current.rotation.x = -c * 1.15;
    if (tipJoint.current) tipJoint.current.rotation.x = -c * 0.95;
  });

  return (
    <group position={position} ref={baseJoint}>
      <mesh position={[0, length * 0.28, 0]}>
        <capsuleGeometry args={[0.036, length * 0.45, 6, 12]} />
        <meshStandardMaterial color="#d8a07e" roughness={0.68} />
      </mesh>
      <group position={[0, length * 0.56, 0]} ref={tipJoint}>
        <mesh position={[0, length * 0.24, 0]}>
          <capsuleGeometry args={[0.033, length * 0.38, 6, 12]} />
          <meshStandardMaterial color="#e0ac8c" roughness={0.65} />
        </mesh>
      </group>
    </group>
  );
}

function Hand({ timeRef }: { timeRef: React.MutableRefObject<number> }) {
  const handRef = useRef<THREE.Group>(null);
  const thumbRef = useRef<THREE.Group>(null);
  const curlRef = useRef(0);

  useFrame(() => {
    const t = timeRef.current;

    const approach = ss(t, 0.35, 1.25);
    const grip = ss(t, 1.15, 1.45) * (1 - ss(t, 2.04, 2.3));
    const pullDown = ss(t, 1.45, 1.98);
    const retreat = ss(t, 2.15, 2.95);

    curlRef.current = grip;

    if (!handRef.current) return;

    const restY = KNOB_REST_Y - 0.12;
    const yEnter = THREE.MathUtils.lerp(-3.3, restY, approach);
    const yPull = yEnter - pullDown * 0.36;
    const yFinal = THREE.MathUtils.lerp(yPull, -3.5, retreat);

    handRef.current.position.set(CORD_X + 0.02, yFinal, 0.14);
    handRef.current.rotation.z = -pullDown * 0.07 + retreat * 0.1;
    handRef.current.rotation.x = -0.15 + grip * 0.1;

    if (thumbRef.current) {
      thumbRef.current.rotation.y = 0.25 + grip * 0.65;
      thumbRef.current.rotation.z = 0.55 - grip * 0.25;
    }
  });

  return (
    <group ref={handRef} position={[CORD_X + 0.02, -3.3, 0.14]}>
      <mesh position={[0, -0.58, 0.02]}>
        <capsuleGeometry args={[0.125, 0.65, 8, 16]} />
        <meshStandardMaterial color="#c48a6b" roughness={0.74} />
      </mesh>

      <mesh position={[0, -0.05, 0.02]}>
        <boxGeometry args={[0.34, 0.36, 0.13]} />
        <meshStandardMaterial color="#d8a07e" roughness={0.7} />
      </mesh>

      <ArticulatedFinger
        position={[-0.12, 0.12, 0.02]}
        length={0.22}
        curlRef={curlRef}
        curlMultiplier={0.95}
      />
      <ArticulatedFinger
        position={[-0.04, 0.14, 0.02]}
        length={0.25}
        curlRef={curlRef}
        curlMultiplier={1.05}
      />
      <ArticulatedFinger
        position={[0.045, 0.13, 0.02]}
        length={0.23}
        curlRef={curlRef}
        curlMultiplier={1.0}
      />
      <ArticulatedFinger
        position={[0.125, 0.1, 0.01]}
        length={0.19}
        curlRef={curlRef}
        curlMultiplier={0.9}
      />

      <group
        ref={thumbRef}
        position={[-0.17, -0.02, 0.04]}
        rotation={[0, 0.25, 0.55]}
      >
        <mesh position={[-0.06, 0.08, 0]}>
          <capsuleGeometry args={[0.044, 0.16, 8, 14]} />
          <meshStandardMaterial color="#e0ac8c" roughness={0.68} />
        </mesh>
      </group>
    </group>
  );
}

function HangingBulbRig({
  splashDivRef,
  onSplashPeak,
}: {
  splashDivRef: React.RefObject<HTMLDivElement | null>;
  onSplashPeak?: () => void;
}) {
  const { gl, scene, camera } = useThree();

  const rigRef = useRef<THREE.Group>(null);
  const bulbGroupRef = useRef<THREE.Group>(null);
  const cordGroupRef = useRef<THREE.Group>(null);

  const filamentMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const glassMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const haloInnerMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const haloOuterMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const socketMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const filamentLightRef = useRef<THREE.PointLight>(null);
  const mainLightRef = useRef<THREE.PointLight>(null);
  const ropeSpotRef = useRef<THREE.SpotLight>(null);

  // Manual delta-based clock so initial mount/compile never causes a frame jump
  const timeRef = useRef(0);
  const warmupFramesRef = useRef(0);
  const splashFiredRef = useRef(false);

  // Pre-compile all shaders immediately on mount to eliminate mid-animation lag
  useEffect(() => {
    gl.compile(scene, camera);
  }, [gl, scene, camera]);

  // Lighter coiled tungsten filament geometry (80 segments instead of 160)
  const filamentGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const coils = 16;
    const totalPoints = 80;
    for (let i = 0; i <= totalPoints; i++) {
      const u = i / totalPoints;
      const angle = u * Math.PI * coils * 2;
      const x = THREE.MathUtils.lerp(-0.13, 0.13, u);
      const arch = Math.sin(u * Math.PI) * 0.07;
      const coilRadius = 0.014 * Math.sin(u * Math.PI);
      const y = -0.72 - arch + Math.sin(angle) * coilRadius;
      const z = Math.cos(angle) * coilRadius;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, 80, 0.0045, 6, false);
  }, []);

  useFrame((_, delta) => {
    // Skip first 2 frames while GPU finishes initial upload
    if (warmupFramesRef.current < 2) {
      warmupFramesRef.current += 1;
      return;
    }

    // Clamp delta to 50ms max so tab switches or slow frames never teleport the animation
    timeRef.current += Math.min(delta, 0.05);
    const t = timeRef.current;

    // 1. Pull cord motion + damped spring rebound after click (t = 1.98s)
    const pullDown = ss(t, 1.45, 1.98);
    const release = ss(t, 1.98, 2.24);
    const springOsc =
      t > 1.98
        ? Math.exp(-(t - 1.98) * 5.5) * Math.sin((t - 1.98) * 26) * 0.045
        : 0;

    if (cordGroupRef.current) {
      cordGroupRef.current.position.y =
        -pullDown * 0.36 * (1 - release) + springOsc;
    }

    if (rigRef.current && t > 1.96) {
      const dt = t - 1.96;
      rigRef.current.rotation.z =
        Math.exp(-dt * 1.4) * Math.sin(dt * 4.2) * 0.028;
    }

    // 2. Flicker -> Steady Pure White -> White Splash
    const flickerPower = getFlickerPower(t);
    const steadyBoost = ss(t, 3.0, 3.7);
    const whiteSplash = ss(t, 3.85, 4.55);

    // Keep bulb scaled to 0.0001 before switch click instead of toggling visible
    // (avoids shader recompilation hitch while staying completely invisible)
    if (bulbGroupRef.current) {
      const s = t > 2.0 ? 1 : 0.0001;
      bulbGroupRef.current.scale.setScalar(s);
    }

    // Filament brightness driven by flickerPower
    if (filamentMatRef.current) {
      const intensity =
        flickerPower * 2.2 + steadyBoost * 1.2 + whiteSplash * 2.5;
      filamentMatRef.current.color.setRGB(intensity, intensity, intensity);
    }

    // Glass shell & socket synced with flicker
    if (glassMatRef.current) {
      glassMatRef.current.opacity =
        flickerPower * 0.32 + steadyBoost * 0.52;
      glassMatRef.current.emissiveIntensity =
        flickerPower * 1.4 + steadyBoost * 2.2 + whiteSplash * 8.0;
    }

    if (socketMatRef.current) {
      socketMatRef.current.emissiveIntensity =
        flickerPower * 0.15 + steadyBoost * 0.25 + whiteSplash * 1.2;
    }

    if (haloInnerMatRef.current) {
      haloInnerMatRef.current.opacity =
        flickerPower * 0.3 + steadyBoost * 0.38 + whiteSplash * 0.4;
    }
    if (haloOuterMatRef.current) {
      haloOuterMatRef.current.opacity =
        flickerPower * 0.12 + steadyBoost * 0.2 + whiteSplash * 0.65;
    }

    if (filamentLightRef.current) {
      filamentLightRef.current.intensity = flickerPower * 5.5;
    }
    if (mainLightRef.current) {
      mainLightRef.current.intensity =
        flickerPower * 10 + steadyBoost * 18 + whiteSplash * 65;
    }
    if (ropeSpotRef.current) {
      ropeSpotRef.current.intensity = THREE.MathUtils.lerp(
        3.2,
        0.4,
        steadyBoost
      );
    }

    // 3. Full-screen white splash overlay
    if (splashDivRef.current) {
      const easedSplash = Math.pow(whiteSplash, 1.8);
      splashDivRef.current.style.opacity = `${easedSplash}`;
      splashDivRef.current.style.transform = `scale(${0.25 + easedSplash * 2.4})`;
    }

    if (whiteSplash >= 0.99 && !splashFiredRef.current) {
      splashFiredRef.current = true;
      onSplashPeak?.();
    }
  });

  return (
    <>
      <spotLight
        ref={ropeSpotRef}
        position={[1.8, -0.3, 3.2]}
        angle={0.42}
        penumbra={0.9}
        intensity={3.2}
        color="#ffffff"
      />

      <group ref={rigRef} position={[0, 1.15, 0]}>
        {/* ===== PRE-MOUNTED BULB & SOCKET (scaled to 0.0001 until click) ===== */}
        <group ref={bulbGroupRef} scale={0.0001} frustumCulled={false}>
          <mesh position={[0, 1.5, 0]}>
            <cylinderGeometry args={[0.022, 0.022, 2.4, 12]} />
            <meshStandardMaterial color="#18181b" roughness={0.9} />
          </mesh>

          <mesh position={[0, 0.24, 0]}>
            <cylinderGeometry args={[0.17, 0.19, 0.34, 28]} />
            <meshStandardMaterial
              ref={socketMatRef}
              color="#a1a1aa"
              metalness={0.85}
              roughness={0.28}
              emissive="#ffffff"
              emissiveIntensity={0}
            />
          </mesh>

          {Array.from({ length: 4 }).map((_, i) => (
            <mesh key={i} position={[0, 0.14 + i * 0.055, 0]}>
              <torusGeometry args={[0.185, 0.011, 8, 28]} />
              <meshStandardMaterial
                color="#71717a"
                metalness={0.9}
                roughness={0.25}
              />
            </mesh>
          ))}

          <mesh position={[0, -0.22, 0]}>
            <cylinderGeometry args={[0.028, 0.045, 0.36, 12]} />
            <meshStandardMaterial
              color="#ffffff"
              transparent
              opacity={0.3}
              roughness={0.15}
            />
          </mesh>

          <mesh position={[-0.085, -0.54, 0]} rotation={[0, 0, -0.22]}>
            <cylinderGeometry args={[0.004, 0.004, 0.4, 6]} />
            <meshStandardMaterial color="#a1a1aa" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0.085, -0.54, 0]} rotation={[0, 0, 0.22]}>
            <cylinderGeometry args={[0.004, 0.004, 0.4, 6]} />
            <meshStandardMaterial color="#a1a1aa" metalness={0.9} roughness={0.2} />
          </mesh>

          {/* Coiled Filament - Pure White */}
          <mesh geometry={filamentGeo}>
            <meshBasicMaterial
              ref={filamentMatRef}
              color="#000000"
              toneMapped={false}
            />
          </mesh>

          {/* Hanging Pear-Shaped Glass Shell - Lightweight Standard Material */}
          <mesh>
            <latheGeometry args={[BULB_PROFILE, 40]} />
            <meshStandardMaterial
              ref={glassMatRef}
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={0}
              roughness={0.12}
              metalness={0.05}
              transparent
              opacity={0}
              depthWrite={false}
            />
          </mesh>

          {/* Volumetric White Glow Halos */}
          <mesh position={[0, -0.72, 0]}>
            <sphereGeometry args={[0.62, 20, 20]} />
            <meshBasicMaterial
              ref={haloInnerMatRef}
              color="#ffffff"
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>

          <mesh position={[0, -0.72, 0]}>
            <sphereGeometry args={[1.35, 20, 20]} />
            <meshBasicMaterial
              ref={haloOuterMatRef}
              color="#ffffff"
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>

          <pointLight
            ref={filamentLightRef}
            position={[0, -0.72, 0.2]}
            color="#ffffff"
            intensity={0}
            distance={3.5}
            decay={2}
          />
          <pointLight
            ref={mainLightRef}
            position={[0, -0.72, 0.6]}
            color="#ffffff"
            intensity={0}
            distance={16}
            decay={2}
          />
        </group>

        {/* ===== VISIBLE PULL ROPE (shown from frame 1) ===== */}
        <group ref={cordGroupRef}>
          <mesh position={[CORD_X, -0.95, 0]}>
            <cylinderGeometry args={[0.016, 0.016, 2.32, 12]} />
            <meshStandardMaterial color="#cfa972" roughness={0.88} />
          </mesh>

          <mesh position={[CORD_X, KNOB_REST_Y - 1.15, 0]}>
            <capsuleGeometry args={[0.055, 0.09, 8, 16]} />
            <meshStandardMaterial
              color="#c89b54"
              metalness={0.55}
              roughness={0.32}
            />
          </mesh>
        </group>
      </group>

      <Hand timeRef={timeRef} />
    </>
  );
}

export default function BulbScene({
  onSplashPeak,
}: {
  onSplashPeak?: () => void;
}) {
  const splashDivRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="relative h-screen w-full overflow-hidden bg-[#030407]"
      style={{ height: "100dvh" }}
    >
      <Canvas
        camera={{ position: [0, 0.15, 6.2], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
      >
        <color attach="background" args={["#030407"]} />
        <HangingBulbRig
          splashDivRef={splashDivRef}
          onSplashPeak={onSplashPeak}
        />
      </Canvas>

      {/* Pure White Radial Splash Overlay */}
      <div
        ref={splashDivRef}
        className="pointer-events-none fixed inset-0 z-50 rounded-full opacity-0"
        style={{
          background:
            "radial-gradient(circle, #ffffff 0%, #ffffff 60%, #ffffff 100%)",
          transform: "scale(0.25)",
          willChange: "transform, opacity",
        }}
      />
    </div>
  );
}