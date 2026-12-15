"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Image as DreiImage } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import type { Group } from "three";

/*
  The poster wall: the project screenshots fanned out in depth behind the hero.
  The whole deck eases toward the pointer, the card under the cursor lifts
  toward the camera and names itself, and a click opens its case study.
  Under prefers-reduced-motion it renders once and stays still.
*/

export type WallItem = { slug: string; title: string; image: string; year: string };

function Card({
  item,
  index,
  count,
  w,
  h,
  step,
  hovered,
  calm,
  onHover,
  onOpen,
}: {
  item: WallItem;
  index: number;
  count: number;
  w: number;
  h: number;
  step: number;
  hovered: boolean;
  calm: boolean;
  onHover: (i: number | null) => void;
  onOpen: (slug: string) => void;
}) {
  const g = useRef<Group>(null);
  const k = index - (count - 1) / 2;
  // Base pose: a diagonal cascade, later cards in front.
  const base = { x: k * step, y: -k * step * 0.62, z: index * 0.35, ry: -0.3, rz: -0.035 * k };

  useFrame((_, dt) => {
    const o = g.current;
    if (!o || calm) return;
    const e = Math.min(1, dt * 7);
    const lift = hovered ? 0.9 : 0;
    o.position.x += (base.x + (hovered ? -0.12 : 0) - o.position.x) * e;
    o.position.y += (base.y + (hovered ? 0.1 : 0) - o.position.y) * e;
    o.position.z += (base.z + lift - o.position.z) * e;
    o.rotation.y += ((hovered ? -0.08 : base.ry) - o.rotation.y) * e;
    o.rotation.z += ((hovered ? 0 : base.rz) - o.rotation.z) * e;
  });

  return (
    <group
      ref={g}
      position={[base.x, base.y, base.z]}
      rotation={[0, base.ry, base.rz]}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(index);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        onHover(null);
        document.body.style.cursor = "";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onOpen(item.slug);
      }}
    >
      <DreiImage url={item.image} scale={[w, h]} radius={0.05} transparent color={hovered ? "#ffffff" : "#b0b0b0"} />
      {hovered && (
        <Html position={[-w / 2, -h / 2 - 0.16, 0.02]} style={{ pointerEvents: "none" }}>
          <span className="meta whitespace-nowrap rounded-full bg-background px-3 py-1.5 text-foreground">
            {item.title} · {item.year} <span className="text-accent">↗</span>
          </span>
        </Html>
      )}
    </group>
  );
}

function Deck({ items, calm, onOpen }: { items: WallItem[]; calm: boolean; onOpen: (slug: string) => void }) {
  const { viewport } = useThree();
  const deck = useRef<Group>(null);
  const [hover, setHover] = useState<number | null>(null);

  // Everything scales off the visible width, so it fits any hero size.
  const w = viewport.width * 0.25;
  const h = w * 0.625;
  const step = w * 0.3;

  useFrame((state, dt) => {
    const d = deck.current;
    if (!d || calm) return;
    const e = Math.min(1, dt * 3);
    d.rotation.y += (state.pointer.x * 0.2 - d.rotation.y) * e;
    d.rotation.x += (-state.pointer.y * 0.12 - d.rotation.x) * e;
  });

  return (
    <group ref={deck} position={[viewport.width * 0.215, viewport.height * 0.03, 0]}>
      {items.map((it, i) => (
        <Card
          key={it.slug}
          item={it}
          index={i}
          count={items.length}
          w={w}
          h={h}
          step={step}
          hovered={hover === i}
          calm={calm}
          onHover={setHover}
          onOpen={onOpen}
        />
      ))}
    </group>
  );
}

export function WallScene({ items, onOpen }: { items: WallItem[]; onOpen: (slug: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const calm = useReducedMotion() ?? false;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      <Canvas
        dpr={[1, 2]}
        frameloop={calm ? "demand" : visible ? "always" : "never"}
        camera={{ position: [0, 0, 12], fov: 26 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Deck items={items} calm={calm} onOpen={onOpen} />
        </Suspense>
      </Canvas>
    </div>
  );
}
