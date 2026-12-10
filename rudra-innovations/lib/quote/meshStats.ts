import * as THREE from "three";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { BUILD_VOLUME_MM } from "./config";

export interface MeshStats {
  geometry: THREE.BufferGeometry;
  /** Bounding-box size in model units (assumed mm) */
  size: { x: number; y: number; z: number };
  /** Enclosed volume in cm³ (valid for closed meshes) */
  volumeCm3: number;
  triangles: number;
  /** Fits the build volume in at least one axis-aligned orientation */
  fits: boolean;
}

export const PREVIEWABLE = [".stl", ".obj"];

/** Signed-tetrahedron volume of a triangle mesh (mm³). */
export function meshVolume(geometry: THREE.BufferGeometry): number {
  const pos = geometry.getAttribute("position");
  const idx = geometry.getIndex();
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  let v = 0;
  const tri = (i0: number, i1: number, i2: number) => {
    a.fromBufferAttribute(pos, i0);
    b.fromBufferAttribute(pos, i1);
    c.fromBufferAttribute(pos, i2);
    v += a.dot(b.cross(c)) / 6; // b is mutated, not reused afterwards
  };
  if (idx) for (let i = 0; i < idx.count; i += 3) tri(idx.getX(i), idx.getX(i + 1), idx.getX(i + 2));
  else for (let i = 0; i < pos.count; i += 3) tri(i, i + 1, i + 2);
  return Math.abs(v);
}

/** True if the box fits the build volume in any of the 6 axis permutations. */
export function fitsBuildVolume(size: { x: number; y: number; z: number }): boolean {
  const s = [size.x, size.y, size.z];
  const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  return perms.some(([i, j, k]) => s[i] <= BUILD_VOLUME_MM.x && s[j] <= BUILD_VOLUME_MM.y && s[k] <= BUILD_VOLUME_MM.z);
}

function parse(buffer: ArrayBuffer, ext: string): THREE.BufferGeometry {
  if (ext === ".stl") return new STLLoader().parse(buffer);
  const text = new TextDecoder().decode(buffer);
  const group = new OBJLoader().parse(text);
  const geoms: THREE.BufferGeometry[] = [];
  group.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) {
      const g = (o as THREE.Mesh).geometry.clone();
      g.deleteAttribute("uv");
      g.deleteAttribute("normal");
      geoms.push(g.index ? g.toNonIndexed() : g);
    }
  });
  if (!geoms.length) throw new Error("No mesh found in OBJ");
  const merged = geoms.length === 1 ? geoms[0] : mergeGeometries(geoms, false);
  if (!merged) throw new Error("Could not merge OBJ meshes");
  return merged;
}

export async function analyseMeshFile(file: File, ext: string): Promise<MeshStats> {
  const geometry = parse(await file.arrayBuffer(), ext);
  geometry.computeBoundingBox();
  const box = geometry.boundingBox!;
  const sizeV = box.getSize(new THREE.Vector3());
  const size = { x: sizeV.x, y: sizeV.y, z: sizeV.z };
  // Recompute: many exported STLs carry zero or wrong facet normals
  geometry.computeVertexNormals();
  const pos = geometry.getAttribute("position");
  return {
    geometry,
    size,
    volumeCm3: meshVolume(geometry) / 1000,
    triangles: Math.round((geometry.getIndex()?.count ?? pos.count) / 3),
    fits: fitsBuildVolume(size),
  };
}
