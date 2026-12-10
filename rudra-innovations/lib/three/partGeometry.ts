import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";

/**
 * Procedurally generated hero component: a spur-gear flange with lightening
 * holes and a chamfered hub. Built from primitives so the hero needs no
 * external model download (zero network cost, ~instant first paint).
 *
 * Coordinate system: Y is the part axis (build direction for the
 * "additive" stage). Part spans roughly y ∈ [PART_MIN_Y, PART_MAX_Y].
 */

export const PART_MIN_Y = -0.45;
export const PART_MAX_Y = 0.65;

const TEETH = 32;
const R_TIP = 1.6;
const R_ROOT = 1.47;
const DISC_THICKNESS = 0.28;
const BORE_R = 0.42;
const HOLE_COUNT = 6;
const HOLE_PCD_R = 0.98; // pitch-circle radius of lightening holes
const HOLE_R = 0.2;

function gearShape(): THREE.Shape {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / TEETH;
  // Trapezoidal tooth approximation: root → flank → tip land → flank → root
  for (let i = 0; i < TEETH; i++) {
    const a = i * step;
    const pts: [number, number][] = [
      [R_ROOT, a],
      [R_TIP, a + step * 0.18],
      [R_TIP, a + step * 0.42],
      [R_ROOT, a + step * 0.6],
    ];
    pts.forEach(([r, ang], j) => {
      const x = r * Math.cos(ang);
      const y = r * Math.sin(ang);
      if (i === 0 && j === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
  }
  shape.closePath();

  const bore = new THREE.Path();
  bore.absarc(0, 0, BORE_R, 0, Math.PI * 2, true);
  shape.holes.push(bore);

  for (let i = 0; i < HOLE_COUNT; i++) {
    const a = (i / HOLE_COUNT) * Math.PI * 2 + Math.PI / HOLE_COUNT;
    const h = new THREE.Path();
    h.absarc(HOLE_PCD_R * Math.cos(a), HOLE_PCD_R * Math.sin(a), HOLE_R, 0, Math.PI * 2, true);
    shape.holes.push(h);
  }
  return shape;
}

function hubGeometry(): THREE.BufferGeometry {
  // Closed revolve profile (radius, y) — chamfered hub sleeve
  const profile = [
    new THREE.Vector2(BORE_R, PART_MIN_Y),
    new THREE.Vector2(0.6, PART_MIN_Y),
    new THREE.Vector2(0.66, PART_MIN_Y + 0.06),
    new THREE.Vector2(0.66, PART_MAX_Y - 0.08),
    new THREE.Vector2(0.58, PART_MAX_Y),
    new THREE.Vector2(BORE_R, PART_MAX_Y),
    new THREE.Vector2(BORE_R, PART_MIN_Y),
  ];
  return new THREE.LatheGeometry(profile, 96).toNonIndexed();
}

function discGeometry(): THREE.BufferGeometry {
  const g = new THREE.ExtrudeGeometry(gearShape(), {
    depth: DISC_THICKNESS,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.015,
    bevelSegments: 2,
    curveSegments: 24,
  });
  g.rotateX(-Math.PI / 2); // extrusion along +Y
  g.translate(0, -DISC_THICKNESS / 2, 0);
  g.clearGroups();
  return g;
}

export function buildPartGeometry(): THREE.BufferGeometry {
  const merged = mergeGeometries([discGeometry(), hubGeometry()], false);
  if (!merged) throw new Error("Failed to merge part geometry");
  merged.computeVertexNormals();
  merged.computeBoundingSphere();
  return merged;
}

/**
 * Samples `count` points on the part surface (targets) and pairs each with a
 * scattered "idea cloud" start position. Returned as flat Float32Arrays for a
 * points shader that interpolates between them.
 */
export function samplePartPoints(geometry: THREE.BufferGeometry, count: number) {
  const mesh = new THREE.Mesh(geometry);
  const sampler = new MeshSurfaceSampler(mesh).build();
  const target = new Float32Array(count * 3);
  const start = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  const p = new THREE.Vector3();

  for (let i = 0; i < count; i++) {
    sampler.sample(p);
    target.set([p.x, p.y, p.z], i * 3);

    // Scatter on a flattened spherical shell around the part
    const u = Math.random() * Math.PI * 2;
    const v = Math.acos(2 * Math.random() - 1);
    const r = 2.2 + Math.random() * 2.6;
    start.set(
      [r * Math.sin(v) * Math.cos(u), r * Math.cos(v) * 0.55, r * Math.sin(v) * Math.sin(u)],
      i * 3
    );
    seed[i] = Math.random();
  }
  return { target, start, seed };
}
