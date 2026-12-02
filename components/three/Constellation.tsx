"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export type ConstellationProps = {
  scrollProgress: { current: number };
  labelRefs: { current: (HTMLSpanElement | null)[] };
};

// Node layout in world units, tuned so the cluster sits to the upper right of the
// headline on wide screens and above it on narrow ones.
const NODES: [number, number, number][] = [
  [1.6, 1.15, 0.2], // WhatsApp
  [3.3, 0.35, -0.6], // AI agent (hub)
  [2.2, -0.85, 0.5], // Database
  [4.6, 1.5, -1.2], // n8n
  [4.4, -1.1, -0.3], // API
  [0.5, -0.1, -1.4], // Dashboard
];
const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 4],
  [0, 5],
  [5, 2],
  [3, 4],
];
const HUB = 1;
const ACCENT = new THREE.Color("#2f5bff");
const FLOW = new THREE.Color("#0ea5a4");
const LIVE = new THREE.Color("#b9f24a");

function Pulse({ from, to, offset, speed, size }: { from: THREE.Vector3; to: THREE.Vector3; offset: number; speed: number; size: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * speed + offset) % 1;
    ref.current?.position.lerpVectors(from, to, t);
    const s = Math.sin(t * Math.PI);
    ref.current?.scale.setScalar(0.6 + s * 0.8);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.035 * size, 12, 12]} />
      <meshBasicMaterial color={LIVE} toneMapped={false} />
    </mesh>
  );
}

function Dust() {
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const count = 420;
    const pos = new Float32Array(count * 3);
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
    for (let i = 0; i < count; i++) {
      pos[i * 3] = rnd() * 9 + 2;
      pos[i * 3 + 1] = rnd() * 5;
      pos[i * 3 + 2] = rnd() * 4 - 2;
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);
  return (
    <points geometry={geometry}>
      <pointsMaterial size={0.018} color={FLOW} transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function Constellation({ scrollProgress, labelRefs }: ConstellationProps) {
  const group = useRef<THREE.Group>(null);
  const tmpRef = useRef(new THREE.Vector3());
  const size = useThree((s) => s.size);
  const narrow = size.width / size.height < 0.9;
  // Visible world size at z=0 for the resting camera (z=7, fov 42).
  const worldH = 2 * Math.tan(THREE.MathUtils.degToRad(21)) * 7;
  const worldW = worldH * (size.width / size.height);
  // Cluster bounds: x 0.5..4.6 (centre 2.55, span 4.1), y -1.1..1.5 (centre 0.2, span 2.6).
  // Narrow screens: uniform scale above the headline. Desktop: the map is stretched
  // across ~85% of the width but kept in the band between the header and the headline
  // (14%..46% of the height); only positions stretch, spheres keep their shape.
  const s = Math.min(1, worldW / 5.4);
  const sx = narrow ? s : (worldW * 0.82) / 4.1;
  const sy = narrow ? s : (worldH * 0.3) / 2.6;
  const k = narrow ? s : 0.95;
  const anchor: [number, number] = narrow ? [0, worldH * 0.22] : [worldW * 0.02, worldH * 0.2];

  const points = useMemo(
    () => NODES.map(([x, y, z]) => new THREE.Vector3((x - 2.55) * sx, (y - 0.2) * sy, z)),
    [sx, sy],
  );
  const lineGeometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const arr = new Float32Array(EDGES.length * 6);
    EDGES.forEach(([a, b], i) => {
      arr.set([...points[a].toArray(), ...points[b].toArray()], i * 6);
    });
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, [points]);

  useFrame((state, delta) => {
    const { clock, camera, pointer, size } = state;
    const tmp = tmpRef.current;
    const g = group.current;
    if (!g) return;
    const t = clock.elapsedTime;
    const targetY = pointer.x * 0.22 + Math.sin(t * 0.15) * 0.08;
    const targetX = -pointer.y * 0.12;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 3, delta);
    const p = scrollProgress.current;
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 7 - p * 2.2, 4, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, p * 0.9, 4, delta);
    camera.lookAt(0, camera.position.y, 0);
    g.updateMatrixWorld();
    points.forEach((p, i) => {
      const el = labelRefs.current[i];
      if (!el) return;
      tmp.copy(p);
      tmp.y += (i === HUB ? 0.42 : 0.3) * k;
      g.localToWorld(tmp).project(camera);
      const x = (tmp.x * 0.5 + 0.5) * size.width;
      const y = (-tmp.y * 0.5 + 0.5) * size.height;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      el.style.opacity = "1";
    });
  });

  return (
    <group ref={group} position={[anchor[0], anchor[1], 0]}>
      <group position={[-2.55 * k, -0.2 * k, 0]} scale={k}>
        <Dust />
      </group>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color={FLOW} transparent opacity={0.5} />
      </lineSegments>
      {points.map((p, i) => (
        <group key={i} position={p}>
          <mesh>
            <sphereGeometry args={[(i === HUB ? 0.16 : 0.1) * k, 32, 32]} />
            <meshStandardMaterial
              color={i === HUB ? LIVE : ACCENT}
              emissive={i === HUB ? LIVE : ACCENT}
              emissiveIntensity={i === HUB ? 1.4 : 0.9}
              roughness={0.35}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[(i === HUB ? 0.32 : 0.2) * k, 24, 24]} />
            <meshBasicMaterial color={i === HUB ? LIVE : ACCENT} transparent opacity={0.12} depthWrite={false} />
          </mesh>
        </group>
      ))}
      {EDGES.map(([a, b], i) => (
        <Pulse key={i} from={points[a]} to={points[b]} offset={i * 0.37} speed={0.16 + (i % 3) * 0.05} size={k} />
      ))}
    </group>
  );
}
