"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { createGlowMaterial, createShapeMaterial, type ShapeName } from "./shapeMaterial";
import { VIDEOS } from "@/data/site";

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* x / y are fractions of the visible width / height (0 = centre),     */
/* h is the panel height as a fraction of the reference size,          */
/* z pushes panels back (negative) or forward (positive).              */
/* ------------------------------------------------------------------ */
type Slot = { shape: ShapeName; x: number; y: number; z: number; h: number; aspect: number };

const CENTER_ASPECT = 16 / 9;

const LANDSCAPE: Slot[] = [
  { shape: "circle", x: -0.4, y: 0.2, z: -1.2, h: 0.25, aspect: 1 },
  { shape: "hexagon", x: 0.4, y: 0.24, z: -0.7, h: 0.24, aspect: 1 },
  { shape: "arch", x: -0.34, y: -0.17, z: 0.5, h: 0.32, aspect: 0.72 },
  { shape: "pill", x: 0.355, y: -0.13, z: 0.35, h: 0.15, aspect: 2.1 },
  { shape: "diamond", x: -0.14, y: 0.39, z: -2.2, h: 0.2, aspect: 1 },
  { shape: "circle", x: 0.17, y: -0.37, z: -1.6, h: 0.15, aspect: 1 },
  { shape: "roundRect", x: 0.47, y: 0.02, z: -2.8, h: 0.2, aspect: 0.8 },
  { shape: "hexagon", x: -0.48, y: -0.02, z: -2.6, h: 0.16, aspect: 1 },
];

const PORTRAIT: Slot[] = [
  { shape: "circle", x: -0.29, y: 0.33, z: -1, h: 0.36, aspect: 1 },
  { shape: "hexagon", x: 0.31, y: 0.35, z: -0.5, h: 0.34, aspect: 1 },
  { shape: "arch", x: -0.34, y: -0.17, z: 0.3, h: 0.42, aspect: 0.72 },
  { shape: "pill", x: 0.3, y: -0.14, z: 0.2, h: 0.18, aspect: 2.0 },
  { shape: "diamond", x: 0.03, y: 0.46, z: -2.2, h: 0.26, aspect: 1 },
];

const CAM_Z = 10;

/* ------------------------------------------------------------------ */
/* Video textures                                                      */
/* ------------------------------------------------------------------ */
function useVideoTexture(id: string, active: boolean, src: string, sound: boolean) {
  const v = VIDEOS[id];
  const state = useMemo(() => {
    const el = document.createElement("video");
    el.crossOrigin = "anonymous";
    el.muted = true;
    el.loop = true;
    el.playsInline = true;
    el.setAttribute("playsinline", "");
    el.setAttribute("webkit-playsinline", "");
    el.preload = "auto";
    el.src = src;
    const video = new THREE.VideoTexture(el);
    video.minFilter = THREE.LinearFilter;
    video.magFilter = THREE.LinearFilter;
    video.generateMipmaps = false;
    const poster = new THREE.TextureLoader().load(v.poster);
    poster.minFilter = THREE.LinearFilter;
    return { el, video, poster };
  }, [src, v.poster]);

  // sound follows the "Listen" toggle; playback always starts muted so autoplay is allowed
  useEffect(() => {
    state.el.muted = !sound;
  }, [sound, state]);

  useEffect(() => {
    if (active) state.el.play().catch(() => {});
    else state.el.pause();
  }, [active, state]);

  useEffect(
    () => () => {
      state.el.pause();
      state.el.removeAttribute("src");
      state.el.load();
      state.video.dispose();
      state.poster.dispose();
    },
    [state],
  );

  return state;
}

/* ------------------------------------------------------------------ */
/* One floating panel                                                  */
/* ------------------------------------------------------------------ */
type PanelProps = {
  id: string;
  slot: Slot;
  index: number;
  isCenter?: boolean;
  active: boolean;
  view: { w: number; h: number; ref: number };
  pointer: React.RefObject<{ x: number; y: number }>;
  sound: boolean;
  onOpen: (id: string) => void;
  onHover: (id: string | null) => void;
};

function Panel({ id, slot, index, isCenter, active, view, pointer, sound, onOpen, onHover }: PanelProps) {
  const mesh = useRef<THREE.Mesh>(null);
  const hover = useRef(0);
  const hovered = useRef(false);
  // the centre screen plays the full cut (it carries the audio); satellites use the silent loops
  const tex = useVideoTexture(id, active, isCenter ? VIDEOS[id].full : VIDEOS[id].loop, !!isCenter && sound);
  const material = useMemo(() => {
    const m = createShapeMaterial(slot.shape, slot.aspect, tex.poster);
    m.uniforms.uDim.value = isCenter ? 1 : 0.72;
    m.uniforms.uRadius.value = isCenter ? 0.045 : 0.08;
    return m;
  }, [slot.shape, slot.aspect, tex.poster, isCenter]);
  useEffect(() => () => material.dispose(), [material]);

  const phase = useMemo(() => index * 1.7 + 0.4, [index]);
  const born = useRef<number | null>(null);

  useFrame((state, dt) => {
    const m = mesh.current;
    if (!m) return;
    const t = state.clock.elapsedTime;
    if (born.current === null) born.current = t;

    // swap poster -> live video as soon as frames are decoding
    const u = material.uniforms;
    if (tex.el.readyState >= 2 && u.uMap.value !== tex.video) {
      u.uMap.value = tex.video;
      if (tex.el.videoWidth) u.uTexAspect.value = tex.el.videoWidth / tex.el.videoHeight;
    } else if (u.uMap.value === tex.poster && tex.poster.image?.width) {
      u.uTexAspect.value = tex.poster.image.width / tex.poster.image.height;
    }

    // intro: panels fly out from behind the centre screen
    const delay = isCenter ? 0.1 : 0.35 + index * 0.09;
    const intro = THREE.MathUtils.clamp((t - born.current - delay) / 1.4, 0, 1);
    const e = 1 - Math.pow(1 - intro, 4);

    // scroll: satellites spread out and fade while the centre grows
    const sp = THREE.MathUtils.clamp(window.scrollY / Math.max(1, window.innerHeight), 0, 1.2);

    const depthScale = (CAM_Z - slot.z) / CAM_Z;
    const spread = isCenter ? 1 : 1 + sp * 0.9;
    const tx = slot.x * view.w * depthScale * spread;
    const ty = slot.y * view.h * depthScale * spread + (isCenter ? -sp * view.h * 0.12 : 0);
    const floatY = isCenter ? Math.sin(t * 0.6) * 0.03 : Math.sin(t * 0.55 + phase) * 0.12;
    const floatX = isCenter ? 0 : Math.cos(t * 0.4 + phase) * 0.06;

    m.position.set(
      THREE.MathUtils.lerp(0, tx, e) + floatX,
      THREE.MathUtils.lerp(0, ty, e) + floatY,
      THREE.MathUtils.lerp(-3, slot.z, e) + (isCenter ? sp * 1.2 : sp * 2.4),
    );

    hover.current = THREE.MathUtils.damp(hover.current, hovered.current ? 1 : 0, 8, dt);
    const s = (0.6 + 0.4 * e) * (1 + hover.current * (isCenter ? 0.02 : 0.08));
    const height = slot.h * view.ref;
    m.scale.set(height * slot.aspect * s, height * s, 1);

    const px = pointer.current?.x ?? 0;
    const py = pointer.current?.y ?? 0;
    m.rotation.y = THREE.MathUtils.damp(m.rotation.y, px * (isCenter ? 0.08 : 0.22) + (isCenter ? 0 : Math.sin(t * 0.3 + phase) * 0.06), 4, dt);
    m.rotation.x = THREE.MathUtils.damp(m.rotation.x, -py * (isCenter ? 0.06 : 0.16), 4, dt);
    m.rotation.z = isCenter ? 0 : Math.sin(t * 0.25 + phase) * 0.04;

    const fade = isCenter ? 1 : THREE.MathUtils.clamp(1 - sp * 1.3, 0, 1);
    u.uOpacity.value = e * fade;
    u.uHover.value = hover.current;
    u.uTime.value = t;
    m.visible = u.uOpacity.value > 0.01;
  });

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    hovered.current = true;
    onHover(id);
  };
  const out = () => {
    hovered.current = false;
    onHover(null);
  };

  return (
    <mesh
      ref={mesh}
      material={material}
      renderOrder={isCenter ? 10 : 10 + Math.round(slot.z * 10)}
      onPointerOver={over}
      onPointerOut={out}
      onClick={(e) => {
        e.stopPropagation();
        onOpen(id);
      }}
    >
      <planeGeometry args={[1, 1]} />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* Ambient: glow + floating dust                                       */
/* ------------------------------------------------------------------ */
function Ambient({ view }: { view: { w: number; h: number } }) {
  const glow = useMemo(() => createGlowMaterial(), []);
  const points = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const n = 700;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const red = new THREE.Color("#ffe600");
    const white = new THREE.Color("#ffffff");
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = -Math.random() * 14 + 3;
      const c = Math.random() < 0.25 ? red : white;
      col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, []);
  useEffect(() => () => { geo.dispose(); glow.dispose(); }, [geo, glow]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    glow.uniforms.uStrength.value = THREE.MathUtils.damp(glow.uniforms.uStrength.value, 0.55 + Math.sin(t * 0.8) * 0.08, 2, dt);
    if (points.current) {
      points.current.rotation.y = t * 0.012;
      points.current.position.y = Math.sin(t * 0.1) * 0.3;
    }
  });

  const size = Math.max(view.w, view.h) * 0.9;
  return (
    <>
      <mesh material={glow} position={[0, 0, -4]} scale={[size * 1.4, size, 1]} renderOrder={0}>
        <planeGeometry args={[1, 1]} />
      </mesh>
      <points ref={points} geometry={geo} renderOrder={1}>
        <pointsMaterial size={0.035} vertexColors transparent opacity={0.55} depthWrite={false} sizeAttenuation />
      </points>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Camera rig + layout                                                 */
/* ------------------------------------------------------------------ */
function Rig({ pointer }: { pointer: React.RefObject<{ x: number; y: number }> }) {
  const { camera } = useThree();
  useFrame((_, dt) => {
    const px = pointer.current?.x ?? 0;
    const py = pointer.current?.y ?? 0;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, px * 0.7, 2.5, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, py * 0.45, 2.5, dt);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Stage({ ids, active, sound, onOpen, onHover }: { ids: readonly string[]; active: boolean; sound: boolean; onOpen: (id: string) => void; onHover: (id: string | null) => void }) {
  const { viewport, size } = useThree();
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // viewport at z = 0 (the camera looks at the origin from CAM_Z)
  const w = viewport.width;
  const h = viewport.height;
  const portrait = size.width / size.height < 0.9;
  const slots = portrait ? PORTRAIT : LANDSCAPE;
  const ref = portrait ? w : h;

  // centre screen: as large as possible while leaving room for the headline below
  let centerH = portrait ? (w * 0.9) / CENTER_ASPECT : h * 0.46;
  if (centerH * CENTER_ASPECT > w * 0.5 && !portrait) centerH = (w * 0.5) / CENTER_ASPECT;
  const centerSlot: Slot = { shape: "roundRect", x: 0, y: portrait ? 0.1 : 0.06, z: 0, h: centerH / ref, aspect: CENTER_ASPECT };

  const view = { w, h, ref };
  const satellites = ids.slice(1, 1 + slots.length);

  return (
    <>
      <Rig pointer={pointer} />
      <Ambient view={view} />
      <Panel id={ids[0]} slot={centerSlot} index={0} isCenter active={active} view={view} pointer={pointer} sound={sound} onOpen={onOpen} onHover={onHover} />
      {satellites.map((id, i) => (
        <Panel key={`${id}-${portrait}`} id={id} slot={slots[i]} index={i + 1} active={active} view={view} pointer={pointer} sound={false} onOpen={onOpen} onHover={onHover} />
      ))}
    </>
  );
}

export default function HeroScene({ ids, active, sound, onOpen, onHover }: { ids: readonly string[]; active: boolean; sound: boolean; onOpen: (id: string) => void; onHover: (id: string | null) => void }) {
  return (
    <Canvas
      camera={{ position: [0, 0, CAM_Z], fov: 35, near: 0.1, far: 60 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      onPointerMissed={() => onHover(null)}
      style={{ position: "absolute", inset: 0 }}
    >
      <Stage ids={ids} active={active} sound={sound} onOpen={onOpen} onHover={onHover} />
    </Canvas>
  );
}
