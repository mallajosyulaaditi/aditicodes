"use client";

/**
 * NEURAL NETWORK — the 3D backdrop.
 * Six layers of glossy nodes arranged in rings, connected layer to layer. Signals
 * travel along the connections and hand off to the next layer, like activations
 * propagating through a network. Pointer tilts it; scrolling turns and shifts it.
 */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type Tier = { mobile: boolean; reduced: boolean };

const LAYER_COLORS = ["#f2bd4b", "#f39a7b", "#ee8aa8", "#a98be8", "#7fa9ee", "#68c9c0"].map((c) => new THREE.Color(c));
const LAYERS = [6, 10, 14, 14, 10, 6];
const TMP_V = new THREE.Vector3();
const TMP_C = new THREE.Color();
const WHITE = new THREE.Color("#ffffff");

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* soft round additive points */
const vert = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vDepth;
  uniform float uPixelRatio;
  uniform float uScale;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio * (uScale / -mv.z);
    vColor = aColor;
    vDepth = -mv.z;
  }
`;
const frag = /* glsl */ `
  varying vec3 vColor;
  varying float vDepth;
  uniform float uOpacity;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = pow(smoothstep(0.5, 0.0, d), 1.8);
    // far glows fade for depth
    a *= mix(1.0, 0.35, smoothstep(6.0, 10.0, vDepth));
    gl_FragColor = vec4(vColor, a * uOpacity);
  }
`;
function useGlowMaterial(opacity: number, scale: number) {
  const dpr = useThree((s) => s.viewport.dpr);
  return useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        uniforms: { uPixelRatio: { value: dpr }, uScale: { value: scale }, uOpacity: { value: opacity } },
      }),
    [dpr, opacity, scale],
  );
}

/* ───────────── network topology ───────────── */
function useNetwork() {
  return useMemo(() => {
    const rand = mulberry32(42);
    const nodes: { pos: THREE.Vector3; layer: number; color: THREE.Color }[] = [];
    const layerStart: number[] = [];
    const span = 5.6;
    LAYERS.forEach((n, li) => {
      layerStart.push(nodes.length);
      const x = -span / 2 + (li / (LAYERS.length - 1)) * span;
      const radius = 0.7 + Math.sin((li / (LAYERS.length - 1)) * Math.PI) * 1.1;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + li * 0.4;
        const r = radius * (0.85 + rand() * 0.3);
        nodes.push({
          pos: new THREE.Vector3(x + (rand() - 0.5) * 0.25, Math.cos(a) * r, Math.sin(a) * r),
          layer: li,
          color: LAYER_COLORS[li],
        });
      }
    });

    const edges: [number, number][] = [];
    const out: number[][] = nodes.map(() => []);
    for (let li = 0; li < LAYERS.length - 1; li++) {
      const a0 = layerStart[li];
      const b0 = layerStart[li + 1];
      for (let i = 0; i < LAYERS[li]; i++) {
        const from = a0 + i;
        // connect to the 3 nearest nodes in the next layer, plus one random long link
        const cands = Array.from({ length: LAYERS[li + 1] }, (_, j) => b0 + j).sort(
          (p, q) => nodes[from].pos.distanceTo(nodes[p].pos) - nodes[from].pos.distanceTo(nodes[q].pos),
        );
        const picks = new Set([cands[0], cands[1], cands[2], cands[Math.floor(rand() * cands.length)]]);
        picks.forEach((to) => {
          out[from].push(edges.length);
          edges.push([from, to]);
        });
      }
    }
    return { nodes, edges, out, layerStart };
  }, []);
}

/* ───────────── nodes: glossy spheres + glow ───────────── */
function Nodes({ net }: { net: ReturnType<typeof useNetwork> }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const glow = useGlowMaterial(0.28, 120);
  const geo = useMemo(() => new THREE.SphereGeometry(1, 24, 24), []);
  const mat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ roughness: 0.15, metalness: 0.2, clearcoat: 1, iridescence: 0.6, emissiveIntensity: 0.35 }),
    [],
  );
  const glowGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(net.nodes.flatMap((n) => n.pos.toArray()), 3));
    g.setAttribute("aColor", new THREE.Float32BufferAttribute(net.nodes.flatMap((n) => n.color.toArray()), 3));
    g.setAttribute("aSize", new THREE.Float32BufferAttribute(net.nodes.map(() => 1), 1));
    return g;
  }, [net]);

  const ready = useRef(false);
  useFrame(() => {
    const m = mesh.current;
    if (!m || ready.current) return;
    const mtx = new THREE.Matrix4();
    net.nodes.forEach((n, i) => {
      const s = (0.055 + ((i * 7919) % 13) / 13 * 0.045) * (n.layer === 0 || n.layer === LAYERS.length - 1 ? 1.3 : 1);
      mtx.compose(n.pos, new THREE.Quaternion(), new THREE.Vector3(s, s, s));
      m.setMatrixAt(i, mtx);
      m.setColorAt(i, n.color);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    ready.current = true;
  });

  return (
    <>
      <instancedMesh ref={mesh} args={[geo, mat, net.nodes.length]} />
      <points geometry={glowGeo} material={glow} />
    </>
  );
}

/* ───────────── connections ───────────── */
function Edges({ net }: { net: ReturnType<typeof useNetwork> }) {
  const geo = useMemo(() => {
    const pos: number[] = [];
    const col: number[] = [];
    net.edges.forEach(([a, b]) => {
      pos.push(...net.nodes[a].pos.toArray(), ...net.nodes[b].pos.toArray());
      col.push(...net.nodes[a].color.toArray(), ...net.nodes[b].color.toArray());
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    return g;
  }, [net]);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial vertexColors transparent opacity={0.5} depthWrite={false} />
    </lineSegments>
  );
}

/* ───────────── signals propagating through the network ───────────── */
function Signals({ net, count, reduced }: { net: ReturnType<typeof useNetwork>; count: number; reduced: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const mat = useGlowMaterial(0.9, 200);
  const sigs = useRef<{ edge: number; t: number; speed: number }[] | null>(null);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aColor", new THREE.Float32BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aSize", new THREE.Float32BufferAttribute(new Float32Array(count).fill(1), 1));
    return g;
  }, [count]);

  useFrame((_, dt) => {
    const g = ref.current?.geometry;
    if (!g) return;
    const pos = g.attributes.position as THREE.BufferAttribute;
    const col = g.attributes.aColor as THREE.BufferAttribute;
    if (!sigs.current) {
      const rand = mulberry32(7);
      sigs.current = Array.from({ length: count }, () => ({
        edge: Math.floor(rand() * net.edges.length),
        t: rand(),
        speed: 0.35 + rand() * 0.45,
      }));
    }
    sigs.current.forEach((s, i) => {
      if (!reduced) s.t += dt * s.speed;
      if (s.t >= 1) {
        // hand off to the next layer, or restart at the input layer
        const end = net.edges[s.edge][1];
        const next = net.out[end];
        s.edge = next.length ? next[Math.floor(Math.random() * next.length)] : net.out[Math.floor(Math.random() * LAYERS[0])][0];
        s.t = 0;
      }
      const [a, b] = net.edges[s.edge];
      TMP_V.lerpVectors(net.nodes[a].pos, net.nodes[b].pos, s.t);
      pos.setXYZ(i, TMP_V.x, TMP_V.y, TMP_V.z);
      TMP_C.copy(net.nodes[a].color).lerp(net.nodes[b].color, s.t).lerp(WHITE, 0.15);
      col.setXYZ(i, TMP_C.r, TMP_C.g, TMP_C.b);
    });
    pos.needsUpdate = true;
    col.needsUpdate = true;
  });

  return <points ref={ref} geometry={geo} material={mat} />;
}

/* ───────────── ambient dust ───────────── */
function Dust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const mat = useGlowMaterial(0.35, 22);
  const geo = useMemo(() => {
    const rand = mulberry32(3);
    const p: number[] = [];
    const c: number[] = [];
    const s: number[] = [];
    for (let i = 0; i < count; i++) {
      p.push((rand() - 0.5) * 18, (rand() - 0.5) * 11, (rand() - 0.5) * 8 - 2);
      const col = LAYER_COLORS[i % LAYER_COLORS.length].clone();
      c.push(col.r, col.g, col.b);
      s.push(0.6 + rand());
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute("aColor", new THREE.Float32BufferAttribute(c, 3));
    g.setAttribute("aSize", new THREE.Float32BufferAttribute(s, 1));
    return g;
  }, [count]);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.01;
  });
  return <points ref={ref} geometry={geo} material={mat} />;
}

function Network({ tier }: { tier: Tier }) {
  const root = useRef<THREE.Group>(null);
  const net = useNetwork();
  const size = useThree((s) => s.size);
  const wide = size.width >= 900;
  const born = useRef<number | null>(null);

  useFrame((state, dt) => {
    const r = root.current;
    if (!r) return;
    const t = state.clock.elapsedTime;
    if (born.current === null) born.current = t;
    const intro = tier.reduced ? 1 : 1 - Math.pow(2, -5 * Math.min((t - born.current) / 1.8, 1));

    const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(window.scrollY / docH, 1);
    const px = tier.reduced ? 0 : state.pointer.x;
    const py = tier.reduced ? 0 : state.pointer.y;
    const k = Math.min(1, dt * 1.8);
    const idle = tier.reduced ? 0 : t * 0.06;

    // the network belongs to the opening screen: it lifts and recedes as the hero scrolls away
    const heroP = Math.min(window.scrollY / window.innerHeight, 1);

    r.rotation.y += (-0.5 + idle + px * 0.3 + p * Math.PI * 1.2 - r.rotation.y) * k;
    r.rotation.x += (0.22 - py * 0.18 - r.rotation.x) * k;
    r.rotation.z += (-0.1 - r.rotation.z) * k;
    r.position.x += (0 - r.position.x) * k;
    // sits in the upper half, framing the name below it rather than running through it
    r.position.y += ((wide ? 1.4 : 1.2) + heroP * 1.2 - r.position.y) * k;
    r.position.z += (-heroP * 2 - r.position.z) * k;
    r.scale.setScalar((wide ? 0.78 : 0.38) * (0.7 + 0.3 * intro));

    // subtle camera parallax gives the depth away: near nodes move more than far ones
    const cam = state.camera;
    cam.position.x += (px * 0.45 - cam.position.x) * k * 0.6;
    cam.position.y += (py * 0.25 - cam.position.y) * k * 0.6;
    cam.lookAt(0, 0, 0);
  });

  return (
    <group ref={root}>
      <Edges net={net} />
      <Nodes net={net} />
      <Signals net={net} count={tier.mobile ? 40 : 90} reduced={tier.reduced} />
    </group>
  );
}

export default function NeuralScene({ mobile, reduced, active }: Tier & { active: boolean }) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.25] : [1, 1.75]}
      frameloop={!active ? "never" : reduced ? "demand" : "always"}
      camera={{ position: [0, 0, 7.2], fov: 40, near: 0.1, far: 50 }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.0;
      }}
      aria-hidden
    >
      {/* depth cueing: far nodes and lines melt into the pastel field */}
      <fog attach="fog" args={["#f4eef6", 6.2, 11.5]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <Network tier={{ mobile, reduced }} />
      <Dust count={mobile ? 200 : 420} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#fff1e0" position={[0, 5, -2]} scale={[10, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={2} color="#c77dff" position={[-5, 1, 1]} scale={[2, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={2} color="#4fe0d0" position={[5, -1, 0]} scale={[2, 6, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="rect" intensity={1.5} color="#ff9a5c" position={[0, -5, 0]} scale={[10, 2, 1]} rotation-x={-Math.PI / 2} />
      </Environment>
    </Canvas>
  );
}
