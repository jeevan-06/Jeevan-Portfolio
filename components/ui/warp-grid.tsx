"use client";

import { useEffect, useRef, useState } from "react";

export type WarpItem = {
  src: string;
  alt: string;
  title: string;
  /** A short line under the title: what the work was. */
  meta?: string;
  href?: string;
};

type Props = {
  items: WarpItem[];
  /** How far the grid bends when the page moves fast, 0 (flat) to 1.5. */
  warp?: number;
  /** Each card's shape, width over height. */
  aspect?: number;
  /** Optional click handler when a card without href is clicked. */
  onItemClick?: (item: WarpItem, index: number) => void;
  className?: string;
};

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const EASE = "cubic-bezier(0.19, 1, 0.22, 1)";

/* Each card is a plane cut into a grid, drawn where its placeholder sits in the page. While the page scrolls, every
   point is pushed out sideways from the centre line of the screen, by its distance from that line and by the square of
   its distance from the screen's vertical middle. So inner edges stay put and outer edges bend: a card near the bottom
   of the screen flares out at its bottom corners, one in the middle curves along its outer edge, one near the top
   flares out at its top corners. Either direction, the same way; at rest it's flat. */
const VERTEX = `#version 300 es
in vec2 a_uv;
uniform vec4 u_rect;   // the card's box in CSS pixels, on screen
uniform vec2 u_view;   // the canvas in CSS pixels
uniform float u_bend;  // 0 at rest, about 1 at a brisk scroll
uniform float u_grow;  // the card's reveal, 0 just arrived to 1 fully in
out vec2 v_uv;

void main() {
  vec2 size = u_rect.zw;
  vec2 mid = u_rect.xy + size * 0.5;
  float cx = u_view.x * 0.5;
  // The reveal: an arriving card is smaller and turned so its outer bottom corner sits lower; it grows and straightens
  // as it comes in. Both pivot on the card's inner bottom corner, so the inner and bottom edges barely move, the outer
  // and top edges do, and adjacent cards mirror each other.
  float side = sign(mid.x - cx);
  if (side == 0.0) side = 1.0;
  vec2 pivot = vec2(cx + side * (abs(mid.x - cx) - size.x * 0.5), u_rect.y + size.y);
  float ease = 1.0 - pow(1.0 - u_grow, 3.0);
  float angle = (1.0 - ease) * 0.045 * side;
  float s = sin(angle), c = cos(angle);
  vec2 pos = mix(pivot, u_rect.xy + a_uv * size, 0.88 + 0.12 * ease) - pivot;
  pos = vec2(pos.x * c - pos.y * s, pos.x * s + pos.y * c) + pivot;

  float nx = (pos.x - cx) / max(cx, 1.0);
  float ny = (pos.y - u_view.y * 0.5) / max(u_view.y * 0.5, 1.0);
  pos.x += nx * ny * ny * u_bend * u_view.x * 0.06;

  vec2 clip = (pos / u_view) * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  v_uv = a_uv;
}
`;

// Image covers the card, cropped from its centre; a vignette fades in slightly as it bends.
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_tex;
uniform vec2 u_img;
uniform vec2 u_box;
uniform float u_bend;
uniform float u_alpha;
out vec4 outColor;

void main() {
  float ba = u_box.x / max(u_box.y, 1.0);
  float ia = u_img.x / max(u_img.y, 1.0);
  vec2 scale = ia > ba ? vec2(ba / ia, 1.0) : vec2(1.0, ia / ba);
  vec2 uv = (v_uv - 0.5) * scale + 0.5;
  vec4 c = texture(u_tex, uv);
  vec2 d = v_uv - 0.5;
  c.rgb *= 1.0 - dot(d, d) * 0.18 * min(u_bend, 1.5);
  outColor = vec4(c.rgb * u_alpha, c.a * u_alpha);
}
`;

// A grid rather than two triangles so every line along a card bends smoothly.
function makePlane(cols: number, rows: number) {
  const uv: number[] = [];
  const ix: number[] = [];
  for (let y = 0; y <= rows; y++) {
    for (let x = 0; x <= cols; x++) uv.push(x / cols, y / rows);
  }
  const stride = cols + 1;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const a = y * stride + x;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      ix.push(a, c, b, b, c, d);
    }
  }
  return { uv: new Float32Array(uv), ix: new Uint16Array(ix) };
}

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (gl.getShaderParameter(s, gl.COMPILE_STATUS)) return s;
  gl.deleteShader(s);
  return null;
}

/**
 * A two-column gallery whose frames bow away from the centre line as you scroll and settle flat the moment you
 * stop. Drawn in WebGL over matching layout boxes so every card keeps its link, keyboard focus and caption, and
 * falls back to plain CSS images when WebGL 2 is unavailable or motion is reduced.
 */
export function WarpGrid({
  items,
  warp = 1,
  aspect = 1.4,
  onItemClick,
  className = "",
}: Props) {
  const host = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boxes = useRef<(HTMLElement | null)[]>([]);
  const [shown, setShown] = useState<Set<number>>(() => new Set());
  // True on first render so the page looks whole before the script checks WebGL; drops to false only if it can't run.
  const [gl, setGl] = useState(true);
  const warpRef = useRef(warp);

  useEffect(() => {
    warpRef.current = warp;
  }, [warp]);

  useEffect(() => {
    const root = host.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => {
        setGl(false);
        setShown(new Set(items.map((_, i) => i)));
      });
      return () => cancelAnimationFrame(raf);
    }

    const ctx = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
    });
    if (!ctx) {
      const raf = requestAnimationFrame(() => {
        setGl(false);
        setShown(new Set(items.map((_, i) => i)));
      });
      return () => cancelAnimationFrame(raf);
    }
    const g = ctx;

    const vs = compile(g, g.VERTEX_SHADER, VERTEX);
    const fs = compile(g, g.FRAGMENT_SHADER, FRAGMENT);
    const program = vs && fs ? g.createProgram() : null;
    if (!program || !vs || !fs) {
      const raf = requestAnimationFrame(() => setGl(false));
      return () => cancelAnimationFrame(raf);
    }
    g.attachShader(program, vs);
    g.attachShader(program, fs);
    g.linkProgram(program);
    g.deleteShader(vs);
    g.deleteShader(fs);
    if (!g.getProgramParameter(program, g.LINK_STATUS)) {
      g.deleteProgram(program);
      const raf = requestAnimationFrame(() => setGl(false));
      return () => cancelAnimationFrame(raf);
    }

    const vao = g.createVertexArray()!;
    const vbo = g.createBuffer()!;
    const ibo = g.createBuffer()!;
    const plane = makePlane(16, 12);
    g.bindVertexArray(vao);
    g.bindBuffer(g.ARRAY_BUFFER, vbo);
    g.bufferData(g.ARRAY_BUFFER, plane.uv, g.STATIC_DRAW);
    const aUv = g.getAttribLocation(program, "a_uv");
    g.enableVertexAttribArray(aUv);
    g.vertexAttribPointer(aUv, 2, g.FLOAT, false, 0, 0);
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, ibo);
    g.bufferData(g.ELEMENT_ARRAY_BUFFER, plane.ix, g.STATIC_DRAW);
    g.bindVertexArray(null);

    const loc = {
      rect: g.getUniformLocation(program, "u_rect"),
      view: g.getUniformLocation(program, "u_view"),
      bend: g.getUniformLocation(program, "u_bend"),
      grow: g.getUniformLocation(program, "u_grow"),
      tex: g.getUniformLocation(program, "u_tex"),
      img: g.getUniformLocation(program, "u_img"),
      box: g.getUniformLocation(program, "u_box"),
      alpha: g.getUniformLocation(program, "u_alpha"),
    };

    const textures: { tex: WebGLTexture | null; w: number; h: number }[] =
      items.map(() => ({ tex: null, w: 1, h: 1 }));
    let dead = false;
    let needsDraw = true;
    const grow = items.map(() => 0);
    const arrived = items.map(() => false);
    const seenAt = items.map(() => 0);

    items.forEach((it, i) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => {
        if (dead) return;
        const t = g.createTexture();
        if (!t) return;
        g.bindTexture(g.TEXTURE_2D, t);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img);
        textures[i] = {
          tex: t,
          w: img.naturalWidth || 1,
          h: img.naturalHeight || 1,
        };
        needsDraw = true;
      };
      img.src = it.src;
    });

    // Cards are measured once on resize and tracked against scrollY afterwards; avoids calling getBoundingClientRect
    // every animation frame.
    let vw = 0;
    let vh = 0;
    let dpr = 1;
    let rects: { x: number; y: number; w: number; h: number }[] = [];

    const measure = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      const sy = window.scrollY;
      rects = items.map((_, i) => {
        const el = boxes.current[i];
        if (!el) return { x: 0, y: 0, w: 0, h: 0 };
        const r = el.getBoundingClientRect();
        return { x: r.left, y: r.top + sy, w: r.width, h: r.height };
      });
      needsDraw = true;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    window.addEventListener("resize", measure, { passive: true });

    let lastY = window.scrollY;
    let velocity = 0;
    let bend = 0;
    let onScreen = true;

    // A frame only stays dark while it is below the fold; anything already above or inside the screen when the page
    // opens comes in straight away, and anything scrolled to arrives once.
    const io = new IntersectionObserver(
      (entries) => {
        const now = performance.now();
        let any = false;
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const idx = Number((e.target as HTMLElement).dataset.wgIndex);
          if (Number.isNaN(idx) || arrived[idx]) return;
          arrived[idx] = true;
          seenAt[idx] = now;
          any = true;
        });
        if (any) {
          setShown(
            new Set(arrived.flatMap((v, i) => (v ? [i] : [])))
          );
          needsDraw = true;
        }
      },
      { threshold: 0.06 }
    );
    boxes.current.forEach((el) => el && io.observe(el));

    // Don't keep drawing when the grid is scrolled off screen.
    const hostIo = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting;
        if (onScreen) needsDraw = true;
      },
      { rootMargin: "200px 0px" }
    );
    hostIo.observe(root);

    let lastT = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden || !onScreen) return;
      const dt = Math.min((now - lastT) / 1000, 0.05);
      lastT = now;

      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      // Instant velocity, eased into a smooth bend that decays back to 0 when scrolling stops.
      const v = dy / Math.max(dt, 0.008);
      velocity += (v - velocity) * Math.min(1, dt * 16);
      const targetBend =
        clamp(Math.abs(velocity) / 1600, 0, 1.5) * warpRef.current;
      bend += (targetBend - bend) * Math.min(1, dt * 10);
      if (Math.abs(bend) < 0.0005 && Math.abs(velocity) < 1) {
        bend = 0;
        velocity = 0;
      }

      // First-time arrival animation: 650ms once the card crosses the fold.
      let growing = false;
      for (let i = 0; i < items.length; i++) {
        if (arrived[i] && grow[i] < 1) {
          grow[i] = Math.min(1, (now - seenAt[i]) / 650);
          growing = true;
        }
      }

      if (!needsDraw && bend === 0 && !growing) return;
      needsDraw = bend > 0 || growing;

      g.viewport(0, 0, canvas.width, canvas.height);
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT);
      g.enable(g.BLEND);
      g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      g.useProgram(program);
      g.bindVertexArray(vao);
      g.uniform2f(loc.view, vw, vh);
      g.uniform1f(loc.bend, bend);

      for (let i = 0; i < items.length; i++) {
        const r = rects[i];
        const t = textures[i];
        if (!r || !t?.tex) continue;
        const top = r.y - y;
        if (top + r.h < -vh * 0.25 || top > vh * 1.25) continue;

        g.activeTexture(g.TEXTURE0);
        g.bindTexture(g.TEXTURE_2D, t.tex);
        g.uniform1i(loc.tex, 0);
        g.uniform4f(loc.rect, r.x, top, r.w, r.h);
        g.uniform2f(loc.img, t.w, t.h);
        g.uniform2f(loc.box, r.w, r.h);
        g.uniform1f(loc.grow, grow[i]);
        g.uniform1f(loc.alpha, grow[i]);
        g.drawElements(g.TRIANGLES, plane.ix.length, g.UNSIGNED_SHORT, 0);
      }
      g.bindVertexArray(null);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      hostIo.disconnect();
      window.removeEventListener("resize", measure);
      textures.forEach((t) => t.tex && g.deleteTexture(t.tex));
      g.deleteBuffer(vbo);
      g.deleteBuffer(ibo);
      g.deleteVertexArray(vao);
      g.deleteProgram(program);
    };
  }, [items]);

  const slots = items.map((it, i) => {
    const visible = shown.has(i);
    const frame = (
      <div
        ref={(el) => {
          boxes.current[i] = el;
        }}
        data-wg-index={i}
        style={{ aspectRatio: String(aspect) }}
        className="w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100"
      >
        {/* Hidden when WebGL is drawing over this box; visible immediately for reduced motion or no WebGL. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={it.src}
          alt={it.alt}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover transition-transform duration-700 ${
            gl ? "opacity-0" : "opacity-100 group-hover:scale-[1.03]"
          }`}
          style={{ transitionTimingFunction: EASE }}
        />
      </div>
    );

    const caption = (
      <div className="mt-3 flex items-baseline justify-between gap-4">
        <span className="text-[14px] font-medium tracking-[-0.01em] text-black">
          {it.title}
        </span>
        {it.meta && (
          <span className="text-right text-[12px] opacity-60 text-black">{it.meta}</span>
        )}
      </div>
    );

    if (it.href) {
      return (
        <a
          key={`${it.title}-${i}`}
          href={it.href}
          className="group block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current"
          style={{
            opacity: visible ? 1 : 0,
            transition: `opacity 0.6s ${EASE}`,
          }}
        >
          {frame}
          {caption}
        </a>
      );
    }

    if (onItemClick) {
      return (
        <button
          key={`${it.title}-${i}`}
          type="button"
          onClick={() => onItemClick(it, i)}
          className="group block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black"
          style={{
            opacity: visible ? 1 : 0,
            transition: `opacity 0.6s ${EASE}`,
          }}
        >
          {frame}
          {caption}
        </button>
      );
    }

    return (
      <div
        key={`${it.title}-${i}`}
        className="group"
        style={{
          opacity: visible ? 1 : 0,
          transition: `opacity 0.6s ${EASE}`,
        }}
      >
        {frame}
        {caption}
      </div>
    );
  });

  return (
    <div ref={host} className={`relative ${className}`}>
      {gl && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10 h-full w-full"
        />
      )}
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
        {slots}
      </div>
    </div>
  );
}
