"use client";

import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Bounds, Edges, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { BUILD_VOLUME_MM } from "@/lib/quote/config";

/** Interactive preview of an uploaded mesh, placed on the build plate (Z-up files → Y-up scene). */
export default function ModelPreview({ geometry }: { geometry: THREE.BufferGeometry }) {
  const placed = useMemo(() => {
    const g = geometry.clone();
    g.rotateX(-Math.PI / 2); // CAD/slicer Z-up → three.js Y-up
    g.computeBoundingBox();
    const b = g.boundingBox!;
    g.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);
    g.computeBoundingBox();
    return g;
  }, [geometry]);

  const bed = useMemo(() => {
    const { x, y: depth, z: height } = BUILD_VOLUME_MM;
    return new THREE.BoxGeometry(x, height, depth).translate(0, height / 2, 0);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [300, 260, 380], fov: 35, near: 1, far: 20000 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
      }}
    >
      <ambientLight intensity={0.6} />
      <hemisphereLight args={["#ffffff", "#1a1a1a", 0.8]} />
      <directionalLight position={[300, 600, 200]} intensity={1.4} />
      <pointLight position={[-300, 150, -200]} color="#E10600" intensity={2} distance={0} decay={0} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2} position={[0, 5, -2]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={1} position={[0, 1, 6]} scale={[6, 1.5, 1]} />
      </Environment>

      <Bounds fit clip observe margin={1.4}>
        <mesh geometry={placed}>
          <meshStandardMaterial color="#d9dce1" metalness={0.15} roughness={0.45} />
        </mesh>
      </Bounds>

      {/* Build-volume envelope for scale */}
      <mesh geometry={bed}>
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        <Edges color="#E10600" threshold={1} />
      </mesh>
      <gridHelper args={[BUILD_VOLUME_MM.x, 43, "#5c0a06", "#262626"]} />

      <OrbitControls makeDefault enableDamping />
    </Canvas>
  );
}
