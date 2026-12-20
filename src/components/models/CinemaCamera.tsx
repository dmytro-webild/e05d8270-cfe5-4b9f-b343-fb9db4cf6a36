import { useMemo } from "react";
import * as THREE from "three";
import { finishes, lathe, useParts } from "@/components/kit/codeModel";

export default function CinemaCamera() {
  const f = useMemo(() => {
    const base = finishes("#c8102e");
    // Exposed optical glass with optical reflections
    base.glass = new THREE.MeshPhysicalMaterial({
      name: "glass",
      color: "#111827",
      metalness: 0.1,
      roughness: 0.03,
      transmission: 0,
      transparent: true,
      opacity: 0.88,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      reflectivity: 1.0,
    });
    return base;
  }, []);

  const p = useParts(() => {
    // Lens Barrel Lathe Profile (Exposed Glass, Focus Gear, Aperture, Mount)
    const barrelProfile: [number, number][] = [
      [0.0, 1.4],      // Front glass center vertex
      [0.9, 1.38],     // Convex glass edge
      [0.92, 1.35],    // Front rim bevel
      [0.95, 1.3],     // Front lens hood ring
      [0.95, 1.1],     // Outer barrel front
      [0.98, 1.08],    // Anodized accent ring
      [0.98, 0.98],
      [0.94, 0.96],    // Focus ring inset
      [0.96, 0.6],     // Focus gear section
      [0.94, 0.58],
      [0.92, 0.2],     // Iris/Aperture ring
      [0.94, 0.18],
      [0.94, -0.2],    // Zoom ring
      [0.88, -0.22],   // Lens mount transition
      [0.85, -0.6],    // PL Mount body
      [0.65, -0.75],   // Mount flange
      [0.0, -0.75],    // Inner back
    ];

    const barrelGeo = lathe(barrelProfile, 64);
    const glassElemGeo = new THREE.SphereGeometry(0.92, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.45);
    glassElemGeo.rotateX(Math.PI / 2);
    glassElemGeo.translate(0, 0, 0.95);

    const innerCoatingGeo = new THREE.SphereGeometry(0.75, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.4);
    innerCoatingGeo.rotateX(Math.PI / 2);
    innerCoatingGeo.translate(0, 0, 0.7);

    const redRingGeo = new THREE.TorusGeometry(0.96, 0.025, 16, 64);
    redRingGeo.rotateX(Math.PI / 2);
    redRingGeo.translate(0, 0, 1.03);

    const apertureRingGeo = new THREE.TorusGeometry(0.93, 0.015, 12, 64);
    apertureRingGeo.rotateX(Math.PI / 2);
    apertureRingGeo.translate(0, 0, 0.4);

    const sensorGeo = new THREE.BoxGeometry(0.7, 0.45, 0.05);
    sensorGeo.translate(0, 0, -0.7);

    // Camera Chassis Body
    const bodyGeo = new THREE.BoxGeometry(1.6, 1.7, 2.4);
    bodyGeo.translate(0, 0, -1.95);

    const topRailGeo = new THREE.BoxGeometry(0.8, 0.25, 2.2);
    topRailGeo.translate(0, 0.95, -1.95);

    const handleGeo = new THREE.BoxGeometry(0.3, 0.4, 1.6);
    handleGeo.translate(0, 1.25, -1.95);

    const recButtonGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.1, 24);
    recButtonGeo.rotateZ(Math.PI / 2);
    recButtonGeo.translate(0.82, 0.3, -1.5);

    const matteRodsGeo = new THREE.CylinderGeometry(0.08, 0.08, 3.2, 24);
    matteRodsGeo.rotateX(Math.PI / 2);

    return {
      barrel: barrelGeo,
      glassElem: glassElemGeo,
      innerCoating: innerCoatingGeo,
      redRing: redRingGeo,
      apertureRing: apertureRingGeo,
      sensor: sensorGeo,
      body: bodyGeo,
      topRail: topRailGeo,
      handle: handleGeo,
      recButton: recButtonGeo,
      matteRods: matteRodsGeo,
    };
  }, []);

  const redOpticalMat = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      name: "redOptical",
      color: "#ed1c24",
      emissive: "#c8102e",
      emissiveIntensity: 0.6,
      metalness: 0.9,
      roughness: 0.1,
      transparent: true,
      opacity: 0.45,
    });
  }, []);

  const sensorMat = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      name: "sensorMat",
      color: "#1e293b",
      emissive: "#c8102e",
      emissiveIntensity: 0.25,
      metalness: 0.95,
      roughness: 0.15,
    });
  }, []);

  return (
    <group>
      {/* LENS ASSEMBLY (part-lens) */}
      <group name="part-lens">
        {/* Main Lens Barrel */}
        <mesh geometry={p.barrel} material={f.alloy} />

        {/* Exposed Front Glass Element */}
        <mesh geometry={p.glassElem} material={f.glass} />

        {/* Optical Red Highlights / Internal Anti-Reflective Coating */}
        <mesh geometry={p.innerCoating} material={redOpticalMat} />

        {/* Anodized Red Accent Ring */}
        <mesh geometry={p.redRing} material={f.signal} />

        {/* Metallic Focus / Aperture Ring Indicator */}
        <mesh geometry={p.apertureRing} material={f.chrome} />

        {/* Deep Internal Digital Sensor */}
        <mesh geometry={p.sensor} material={sensorMat} />
      </group>

      {/* CAMERA BODY (part-body) */}
      <group name="part-body">
        {/* Carbon / Obsidian Matte Chassis */}
        <mesh geometry={p.body} material={f.trim} />

        {/* Top Rail Rigging */}
        <mesh geometry={p.topRail} material={f.alloy} />

        {/* Top Handle Grip */}
        <mesh geometry={p.handle} material={f.rubber} />

        {/* Red REC Button */}
        <mesh geometry={p.recButton} material={f.signal} />

        {/* Base 15mm Rods Left & Right */}
        <mesh geometry={p.matteRods} material={f.chrome} position={[-0.45, -1.0, -1.2]} />
        <mesh geometry={p.matteRods} material={f.chrome} position={[0.45, -1.0, -1.2]} />
      </group>
    </group>
  );
}
