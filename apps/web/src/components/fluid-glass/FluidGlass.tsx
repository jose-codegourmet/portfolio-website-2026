"use client";

/* eslint-disable react/no-unknown-property */
import { MeshTransmissionMaterial, useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { easing } from "maath";
import { memo, useEffect, useRef } from "react";
import type * as THREE from "three";
import { Mesh } from "three";

type LensProps = {
  scale?: number;
  ior?: number;
  thickness?: number;
  anisotropy?: number;
  chromaticAberration?: number;
  [key: string]: unknown;
};

export type FluidGlassProps = {
  mode?: "lens" | "bar" | "cube";
  lensProps?: LensProps;
  barProps?: Record<string, unknown>;
  cubeProps?: Record<string, unknown>;
};

export default function FluidGlass({ mode = "lens", lensProps = {} }: FluidGlassProps) {
  // Project page only uses lens mode — bar/cube omitted intentionally.
  void mode;

  return (
    <Canvas
      camera={{ position: [0, 0, 20], fov: 15 }}
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <Lens modeProps={lensProps} />
    </Canvas>
  );
}

type ModeWrapperProps = {
  glb: string;
  geometryKey: string;
  lockToBottom?: boolean;
  followPointer?: boolean;
  modeProps?: LensProps;
};

const ModeWrapper = memo(function ModeWrapper({
  glb,
  geometryKey,
  lockToBottom = false,
  followPointer = true,
  modeProps = {},
}: ModeWrapperProps) {
  const ref = useRef<THREE.Mesh>(null);
  const { nodes } = useGLTF(glb);
  const geoWidthRef = useRef(1);

  useEffect(() => {
    const node = nodes[geometryKey];
    if (!(node instanceof Mesh) || !node.geometry) return;
    node.geometry.computeBoundingBox();
    const box = node.geometry.boundingBox;
    geoWidthRef.current = box ? box.max.x - box.min.x || 1 : 1;
  }, [nodes, geometryKey]);

  useFrame((state, delta) => {
    const mesh = ref.current;
    if (!mesh) return;

    const { viewport, pointer, camera } = state;
    const v = viewport.getCurrentViewport(camera, [0, 0, 15]);

    const destX = followPointer ? (pointer.x * v.width) / 2 : 0;
    const destY = lockToBottom
      ? -v.height / 2 + 0.2
      : followPointer
        ? (pointer.y * v.height) / 2
        : 0;
    easing.damp3(mesh.position, [destX, destY, 15], 0.15, delta);

    if (modeProps.scale == null) {
      const maxWorld = v.width * 0.9;
      const desired = maxWorld / geoWidthRef.current;
      mesh.scale.setScalar(Math.min(0.15, desired));
    }
  });

  const { scale, ior, thickness, anisotropy, chromaticAberration, ...extraMat } = modeProps;

  const node = nodes[geometryKey];
  const geometry = node instanceof Mesh ? node.geometry : undefined;

  return (
    <mesh ref={ref} scale={scale ?? 0.15} rotation-x={Math.PI / 2} geometry={geometry}>
      <MeshTransmissionMaterial
        ior={ior ?? 1.15}
        thickness={thickness ?? 5}
        anisotropy={anisotropy ?? 0.01}
        chromaticAberration={chromaticAberration ?? 0.1}
        transmission={1}
        roughness={0}
        backside
        {...extraMat}
      />
    </mesh>
  );
});

function Lens({ modeProps }: { modeProps?: LensProps }) {
  return (
    <ModeWrapper
      glb="/assets/3d/lens.glb"
      geometryKey="Cylinder"
      followPointer
      modeProps={modeProps}
    />
  );
}

useGLTF.preload("/assets/3d/lens.glb");
