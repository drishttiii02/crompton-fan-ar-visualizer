import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { loadBackgroundRemovedTexture } from "@/lib/background-removal";
import { useARStore } from "@/store/ar-store";

function FanPlane() {
  const mesh = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const selectedFan = useARStore((state) => state.selectedFan);
  const ceiling = useARStore((state) => state.ceiling);
  const rotation = useARStore((state) => state.rotation);
  const scale = useARStore((state) => state.scale);
  const offset = useARStore((state) => state.offset);
  const drift = useARStore((state) => state.trackingDrift);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let mounted = true;
    loadBackgroundRemovedTexture(selectedFan.image).then((nextTexture) => {
      if (mounted) setTexture(nextTexture);
    });
    return () => {
      mounted = false;
    };
  }, [selectedFan.image]);

  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    if (!mesh.current) return;
    const x = (ceiling.x + offset.x + drift.x - 0.5) * viewport.width;
    const y = (0.5 - (ceiling.y + offset.y + drift.y)) * viewport.height;
    target.set(x, y, 0);
    mesh.current.position.lerp(target, 0.18);
    mesh.current.rotation.z = THREE.MathUtils.lerp(mesh.current.rotation.z, rotation, 0.18);
    const nextScale = Math.min(viewport.width, viewport.height) * 0.44 * scale;
    mesh.current.scale.lerp(new THREE.Vector3(nextScale, nextScale, nextScale), 0.16);
  });

  if (!texture) return null;

  return (
    <mesh ref={mesh}>
      <planeGeometry args={[1.65, 1.65]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function PlacementMarker() {
  const { viewport } = useThree();
  const ceiling = useARStore((state) => state.ceiling);
  const offset = useARStore((state) => state.offset);
  const confidence = ceiling.confidence;
  const mesh = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    mesh.current.position.x = (ceiling.x + offset.x - 0.5) * viewport.width;
    mesh.current.position.y = (0.5 - (ceiling.y + offset.y)) * viewport.height;
    const pulse = 1 + Math.sin(clock.elapsedTime * 4) * 0.08;
    mesh.current.scale.setScalar(pulse);
  });

  return (
    <group ref={mesh}>
      <mesh>
        <ringGeometry args={[0.18, 0.2, 48]} />
        <meshBasicMaterial color={confidence > 0.45 ? "#00d7c5" : "#f4b44c"} transparent opacity={0.86} />
      </mesh>
      <mesh>
        <ringGeometry args={[0.02, 0.025, 24]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

export function ARCanvas() {
  const setOffset = useARStore((state) => state.setOffset);
  const offset = useARStore((state) => state.offset);
  const dragStart = useRef<{ x: number; y: number; offsetX: number; offsetY: number } | null>(null);

  return (
    <div
      className="absolute inset-0 touch-none"
      onPointerDown={(event) => {
        dragStart.current = {
          x: event.clientX,
          y: event.clientY,
          offsetX: offset.x,
          offsetY: offset.y,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!dragStart.current) return;
        const dx = (event.clientX - dragStart.current.x) / Math.max(window.innerWidth, 1);
        const dy = (event.clientY - dragStart.current.y) / Math.max(window.innerHeight, 1);
        setOffset({
          x: Math.max(-0.28, Math.min(0.28, dragStart.current.offsetX + dx)),
          y: Math.max(-0.22, Math.min(0.28, dragStart.current.offsetY + dy)),
        });
      }}
      onPointerUp={(event) => {
        dragStart.current = null;
        event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onPointerCancel={() => {
        dragStart.current = null;
      }}
    >
      <Canvas
        orthographic
        camera={{ position: [0, 0, 10], zoom: 100 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <PlacementMarker />
          <FanPlane />
        </Suspense>
      </Canvas>
    </div>
  );
}
