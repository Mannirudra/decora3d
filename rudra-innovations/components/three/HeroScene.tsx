"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Grid, Lightformer } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import {
  buildPartGeometry,
  samplePartPoints,
  PART_MIN_Y,
  PART_MAX_Y,
} from "@/lib/three/partGeometry";

/**
 * Scroll-driven hero scene. A single engineered component travels through the
 * Rudra workflow as the user scrolls through the pinned hero:
 *
 *   0.00 – 0.25  CONCEPT     scattered point cloud converges into the part
 *   0.25 – 0.50  DESIGN      CAD-style edge wireframe
 *   0.50 – 0.75  PROTOTYPE   solid builds layer by layer (clipping plane)
 *   0.75 – 1.00  PRODUCTION  finish transitions from printed polymer to machined metal
 */

const RED = new THREE.Color("#E10600");
const PRINTED = new THREE.Color("#d8d8d8");
const MACHINED = new THREE.Color("#b9bec6");

const smooth = (a: number, b: number, x: number) => THREE.MathUtils.smoothstep(x, a, b);

const pointsVertex = /* glsl */ `
  attribute vec3 aStart;
  attribute float aSeed;
  uniform float uMix;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying float vSeed;
  void main() {
    float m = clamp(uMix * 1.25 - aSeed * 0.25, 0.0, 1.0);
    m = m * m * (3.0 - 2.0 * m);
    vec3 pos = mix(aStart, position, m);
    float drift = (1.0 - m) * 0.12;
    pos += drift * vec3(
      sin(uTime * 0.7 + aSeed * 40.0),
      cos(uTime * 0.5 + aSeed * 23.0),
      sin(uTime * 0.6 + aSeed * 11.0)
    );
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = uSize * uPixelRatio * (0.55 + aSeed * 0.9) / -mv.z;
    gl_Position = projectionMatrix * mv;
    vAlpha = 0.35 + 0.65 * m;
    vSeed = aSeed;
  }
`;

const pointsFragment = /* glsl */ `
  uniform float uOpacity;
  varying float vAlpha;
  varying float vSeed;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    vec3 col = mix(vec3(0.882, 0.024, 0.0), vec3(1.0), step(0.78, vSeed));
    gl_FragColor = vec4(col, a * vAlpha * uOpacity);
  }
`;

function EngineeredPart({ progress, pointCount }: { progress: MotionValue<number>; pointCount: number }) {
  const group = useRef<THREE.Group>(null);
  const smoothP = useRef(0);
  const intro = useRef(0);
  const { viewport, gl } = useThree();

  const geometry = useMemo(() => buildPartGeometry(), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry, 22), [geometry]);
  const clipPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, -1, 0), PART_MIN_Y), []);

  const pointsGeometry = useMemo(() => {
    const { target, start, seed } = samplePartPoints(geometry, pointCount);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(target, 3));
    g.setAttribute("aStart", new THREE.BufferAttribute(start, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 6);
    return g;
  }, [geometry, pointCount]);

  const pointsMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: pointsVertex,
        fragmentShader: pointsFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uMix: { value: 0 },
          uTime: { value: 0 },
          uSize: { value: 34 },
          uOpacity: { value: 1 },
          uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
        },
      }),
    [gl]
  );

  const wireMaterial = useMemo(
    () => new THREE.LineBasicMaterial({ color: RED, transparent: true, opacity: 0, depthWrite: false }),
    []
  );

  const solidMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: PRINTED.clone(),
        metalness: 0.05,
        roughness: 0.75,
        clearcoat: 0,
        clippingPlanes: [clipPlane],
        clipShadows: true,
      }),
    [clipPlane]
  );

  // Back faces revealed by the cut read as a glowing "melt pool" section.
  const sectionMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#8f0a04"),
        side: THREE.BackSide,
        clippingPlanes: [clipPlane],
      }),
    [clipPlane]
  );

  const laserMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: RED,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  const solidRef = useRef<THREE.Mesh>(null);
  const sectionRef = useRef<THREE.Mesh>(null);
  const laserRef = useRef<THREE.Mesh>(null);

  const isWide = viewport.aspect > 1.15;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    smoothP.current = THREE.MathUtils.damp(smoothP.current, progress.get(), 5, dt);
    intro.current = Math.min(1, intro.current + dt / 2.4);
    const p = smoothP.current;
    const t = state.clock.elapsedTime;

    // CONCEPT — idea cloud converges (an intro pre-forms a loose silhouette)
    const introMix = 0.62 * (1 - Math.pow(1 - intro.current, 3));
    pointsMaterial.uniforms.uMix.value = Math.max(introMix, introMix + (1 - introMix) * smooth(0.02, 0.24, p));
    pointsMaterial.uniforms.uTime.value = t;
    pointsMaterial.uniforms.uOpacity.value = 1 - smooth(0.3, 0.46, p);

    // DESIGN — wireframe in, then lingers as a faint "to-build" ghost
    const wireIn = smooth(0.2, 0.32, p);
    const wireGhost = THREE.MathUtils.lerp(1, 0.22, smooth(0.46, 0.54, p));
    wireMaterial.opacity = wireIn * wireGhost * (1 - smooth(0.74, 0.84, p));

    // PROTOTYPE — layer-by-layer build
    const build = smooth(0.48, 0.74, p);
    const h = THREE.MathUtils.lerp(PART_MIN_Y - 0.01, PART_MAX_Y + 0.05, build);
    if (group.current) {
      group.current.rotation.y = t * 0.12 + p * Math.PI * 1.15;
      group.current.rotation.x = THREE.MathUtils.lerp(0.18, 0.42, smooth(0.4, 1, p));
      const targetX = isWide ? Math.min(viewport.width * 0.2, 2.1) : 0;
      const targetY = isWide ? 0 : 0.55;
      group.current.position.x = THREE.MathUtils.damp(group.current.position.x, targetX, 4, dt);
      group.current.position.y = THREE.MathUtils.damp(group.current.position.y, targetY, 4, dt);
      group.current.updateMatrixWorld();
      // Clip plane is defined in part space (build along the part axis) then moved to world space
      clipPlane.normal.set(0, -1, 0);
      clipPlane.constant = h;
      clipPlane.applyMatrix4(group.current.matrixWorld);
    }
    const solidVisible = p > 0.47;
    if (solidRef.current) solidRef.current.visible = solidVisible;
    if (sectionRef.current) sectionRef.current.visible = solidVisible && build < 0.999;
    if (laserRef.current) {
      laserRef.current.position.y = h;
      laserMaterial.opacity = 0.22 * smooth(0.47, 0.5, p) * (1 - smooth(0.72, 0.76, p));
      laserRef.current.visible = laserMaterial.opacity > 0.001;
    }

    // PRODUCTION — printed polymer → machined metal
    const finish = smooth(0.76, 0.92, p);
    solidMaterial.color.lerpColors(PRINTED, MACHINED, finish);
    solidMaterial.metalness = THREE.MathUtils.lerp(0.05, 1, finish);
    solidMaterial.roughness = THREE.MathUtils.lerp(0.75, 0.24, finish);
    solidMaterial.clearcoat = finish * 0.4;

    // Slow camera dolly-in across the sequence
    const cam = state.camera;
    const dist = THREE.MathUtils.lerp(isWide ? 6.4 : 8.2, isWide ? 5.4 : 7, smooth(0, 1, p));
    cam.position.set(Math.sin(p * 0.6) * 0.8, 1.9 - p * 0.5, dist);
    cam.lookAt(group.current ? group.current.position.x * 0.5 : 0, 0, 0);
  });

  return (
    <group ref={group} rotation={[0.18, 0, 0]}>
      <points geometry={pointsGeometry} material={pointsMaterial} frustumCulled={false} />
      <lineSegments geometry={edges} material={wireMaterial} />
      <mesh ref={solidRef} geometry={geometry} material={solidMaterial} visible={false} />
      <mesh ref={sectionRef} geometry={geometry} material={sectionMaterial} visible={false} />
      <mesh ref={laserRef} rotation={[-Math.PI / 2, 0, 0]} material={laserMaterial} visible={false}>
        <ringGeometry args={[0, 1.95, 96]} />
      </mesh>
    </group>
  );
}

export interface HeroSceneProps {
  /** 0 → 1 scroll progress through the pinned hero */
  progress: MotionValue<number>;
  /** Pause rendering when the hero is off-screen */
  active?: boolean;
  /** Fewer particles on small / low-power devices */
  lowPower?: boolean;
}

export default function HeroScene({ progress, active = true, lowPower = false }: HeroSceneProps) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={lowPower ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 1.9, 6.4], fov: 34, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.localClippingEnabled = true;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 3]} intensity={1.6} />
      <pointLight position={[-3, 1.5, -2]} color="#E10600" intensity={14} distance={12} />
      <pointLight position={[3, -1, 3]} color="#ff2d20" intensity={4} distance={10} />

      {/* Studio reflections built locally — no HDR download */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2} position={[0, 5, -2]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[8, 1.2, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[5, 1, 1]} rotation-y={-Math.PI / 2} scale={[8, 1.2, 1]} />
        <Lightformer form="rect" intensity={0.9} position={[0, 0.5, 6]} scale={[6, 1.5, 1]} />
        <Lightformer form="ring" color="#E10600" intensity={4} position={[0, -2, -4]} scale={3} />
      </Environment>

      <EngineeredPart progress={progress} pointCount={lowPower ? 2600 : 6500} />

      <Grid
        position={[0, -1.05, 0]}
        args={[30, 30]}
        cellSize={0.25}
        cellThickness={0.5}
        cellColor="#242424"
        sectionSize={1.5}
        sectionThickness={0.9}
        sectionColor="#5c0a06"
        fadeDistance={16}
        fadeStrength={1.6}
        infiniteGrid
      />
    </Canvas>
  );
}
