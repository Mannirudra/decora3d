"use client";

import { Suspense, lazy } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

/**
 * Optional Spline layer. Spline scenes are authored in the Spline editor and
 * exported as a public `.splinecode` URL (Export → Code → React). Set
 * NEXT_PUBLIC_SPLINE_HERO_SCENE to that URL to replace the procedural R3F
 * scene with a designer-authored one, without code changes.
 */
export const SPLINE_HERO_SCENE = process.env.NEXT_PUBLIC_SPLINE_HERO_SCENE ?? "";

export default function SplineScene({ scene, className }: { scene: string; className?: string }) {
  return (
    <Suspense fallback={null}>
      <Spline scene={scene} className={className} />
    </Suspense>
  );
}
