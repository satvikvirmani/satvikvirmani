"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { CHAPTERS } from "@/app/lib/chapters";
import { SCALE, shape, SPINS, type ShapeName } from "@/app/lib/shapes";
import { getState, live, useStore } from "@/app/lib/store";

const tmpColor = new THREE.Color();

const vertex = /* glsl */ `
  attribute vec3 aTo;
  attribute float aRand;
  uniform float uMix;
  uniform float uTime;
  uniform float uSize;
  uniform float uFlap;
  uniform float uWobble;
  uniform vec3 uPointer;
  uniform float uPixel;
  varying float vFade;

  void main() {
    // Each particle leaves a little later than the one before: the morph reads as frames being filled in.
    float m = clamp(uMix * 1.45 - aRand * 0.45, 0.0, 1.0);
    m = m * m * (3.0 - 2.0 * m);
    vec3 p = mix(position, aTo, m);

    // Mid-flight particles arc outward, like a frame being interpolated.
    float arc = sin(m * 3.14159);
    p += normalize(p + vec3(0.001)) * arc * 0.6 * (0.4 + aRand);

    // Breathing
    float t = uTime * 0.6 + aRand * 6.2831;
    p += uWobble * 0.035 * vec3(sin(t + p.y * 1.7), cos(t * 1.1 + p.x * 1.3), sin(t * 0.9 + p.z * 2.0));

    // Wings flap: the further from the body, the more it moves.
    p.y += uFlap * sin(uTime * 5.0) * abs(p.x) * 0.22;
    p.z += uFlap * cos(uTime * 5.0) * abs(p.x) * 0.25;

    vec4 world = modelMatrix * vec4(p, 1.0);

    // Push away from the cursor.
    vec2 d = world.xy - uPointer.xy;
    float dist = length(d);
    float push = smoothstep(1.4, 0.0, dist) * 0.65;
    world.xy += normalize(d + vec2(0.0001)) * push;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixel * (6.0 / -mv.z) * (0.75 + aRand * 0.5);
    vFade = 0.55 + 0.45 * aRand;
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vFade;
  void main() {
    // Square points on purpose: they read as pixels, or frames.
    gl_FragColor = vec4(uColor, uOpacity * vFade);
  }
`;

function Particles({ count, reduced }: { count: number; reduced: boolean }) {
  const chapterId = useStore((s) => s.chapter);
  const loaded = useStore((s) => s.loaded);
  const override = useStore((s) => s.override);
  const chapter = CHAPTERS[chapterId] ?? CHAPTERS.page;
  const target: ShapeName = override ?? (loaded ? chapter.shape : "scatter");

  const { size, viewport, camera } = useThree();
  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const geo = useRef<THREE.BufferGeometry>(null);
  const mix = useRef(1);
  const current = useRef<ShapeName>("scatter");
  const pointer = useMemo(() => new THREE.Vector3(99, 99, 0), []);
  const color = useMemo(() => new THREE.Color(chapter.fg), []); // eslint-disable-line react-hooks/exhaustive-deps

  const { from, to, rand } = useMemo(() => {
    const s = shape("scatter", count);
    const rand = new Float32Array(count);
    for (let i = 0; i < count; i++) rand[i] = Math.random();
    return { from: new Float32Array(s), to: new Float32Array(s), rand };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uMix: { value: 1 },
      uTime: { value: 0 },
      uSize: { value: count > 6000 ? 2.2 : 2.6 },
      uFlap: { value: 0 },
      uWobble: { value: reduced ? 0 : 1 },
      uPointer: { value: pointer },
      uPixel: { value: 1 },
      uColor: { value: color },
      uOpacity: { value: 0.9 },
    }),
    [count, reduced, pointer, color],
  );

  // Retarget: freeze where every particle is right now, then fly to the next keyframe.
  useEffect(() => {
    if (target === current.current || !geo.current) return;
    const m = mix.current;
    for (let i = 0; i < count; i++) {
      let k = Math.min(Math.max(m * 1.45 - rand[i] * 0.45, 0), 1);
      k = k * k * (3 - 2 * k);
      for (let j = 0; j < 3; j++) {
        const idx = i * 3 + j;
        from[idx] = from[idx] + (to[idx] - from[idx]) * k;
      }
    }
    to.set(shape(target, count));
    current.current = target;
    mix.current = reduced ? 1 : 0;
    const g = geo.current;
    (g.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
    (g.getAttribute("aTo") as THREE.BufferAttribute).needsUpdate = true;
  }, [target, count, from, to, rand, reduced]);

  useFrame((state, dt) => {
    const u = mat.current?.uniforms;
    const g = group.current;
    if (!u || !g) return;
    const d = Math.min(dt, 0.05);
    // Easing per second, not per frame: a 0.05 step at 60fps is the same glide at 120fps.
    const e = (x: number) => 1 - Math.pow(1 - x, d * 60);
    const t = state.clock.elapsedTime;
    const ch = CHAPTERS[getState().chapter] ?? CHAPTERS.page;

    mix.current = Math.min(1, mix.current + d / 1.8);
    u.uMix.value = mix.current;
    u.uTime.value = reduced ? 0 : t;
    u.uPixel.value = state.gl.getPixelRatio();
    u.uFlap.value += ((current.current === "wings" && !reduced ? 1 : 0) - u.uFlap.value) * e(0.05);
    // On narrow screens the object sits behind the text, so it fades back.
    const fade = size.width > 900 ? 1 : 0.22;
    u.uOpacity.value += ((ch.dim ?? 0.9) * fade - u.uOpacity.value) * e(0.04);
    (u.uColor.value as THREE.Color).lerp(tmpColor.set(ch.fg), e(0.05));

    // Cursor in world space on the z=0 plane.
    pointer.set((live.pointerX * viewport.width) / 2, (live.pointerY * viewport.height) / 2, 0);

    // Keep the object beside the text on wide screens, centred on narrow ones.
    const wide = size.width > 900;
    const side = wide ? ch.side * Math.min(1, viewport.width / 12) : 0;
    g.position.x += (side - g.position.x) * e(0.04);
    const scale = (wide ? 1 : 0.7) * (SCALE[current.current] ?? 1);
    g.scale.setScalar(g.scale.x + (scale - g.scale.x) * e(0.04));

    // Scroll is the camera: velocity tilts the world, morphs pull the camera back.
    const v = THREE.MathUtils.clamp(live.velocity * 0.004, -0.6, 0.6);
    if (!reduced) {
      if (SPINS[current.current]) g.rotation.y += d * 0.18 + v * 0.05;
      else g.rotation.y += (Math.sin(t * 0.35) * 0.35 + live.pointerX * 0.25 - g.rotation.y) * e(0.035);
      g.rotation.x += (-live.pointerY * 0.2 + v * 0.4 - g.rotation.x) * e(0.045);
      g.rotation.z += (Math.sin(live.progress * Math.PI * 4) * 0.06 - g.rotation.z) * e(0.035);
    }
    const pull = Math.sin(mix.current * Math.PI) * 1.4;
    camera.position.z += (7 + pull + Math.abs(v) * 1.5 - camera.position.z) * e(0.06);
    camera.position.y += (-live.progress * 0.6 - camera.position.y) * e(0.04);
    camera.lookAt(g.position.x * 0.15, 0, 0);
  });

  return (
    <group ref={group}>
      <points frustumCulled={false}>
        <bufferGeometry ref={geo}>
          <bufferAttribute attach="attributes-position" args={[from, 3]} />
          <bufferAttribute attach="attributes-aTo" args={[to, 3]} />
          <bufferAttribute attach="attributes-aRand" args={[rand, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={mat}
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function Scene() {
  const [cfg, setCfg] = useState<{ count: number; dpr: [number, number]; reduced: boolean } | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCfg({
      count: mobile || lowPower ? 4000 : 12000,
      dpr: mobile ? [1, 1] : [1, 1.75],
      reduced,
    });
    const onVis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (!cfg) return null;

  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        dpr={cfg.dpr}
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        frameloop={visible ? "always" : "never"}
      >
        <Particles count={cfg.count} reduced={cfg.reduced} />
      </Canvas>
    </div>
  );
}
