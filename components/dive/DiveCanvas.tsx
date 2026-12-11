"use client";

import { useEffect, useRef } from "react";
import {
  DIVE_PICTURES,
  getPictureUrl,
  type PictureSize,
} from "@/data/divePictures";

export interface DiveState {
  t: number;
  speed: number;
  hasInteracted: boolean;
}

interface DiveCanvasProps {
  onLoadProgress: (progress: number) => void;
  onReady: () => void;
  onStateChange: (state: DiveState) => void;
  pushRef: React.MutableRefObject<((amount: number) => void) | null>;
}

const VERTEX_SHADER = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  v_uv.y = 1.0 - v_uv.y;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform vec2 u_res;
uniform float u_f;
uniform float u_time;
uniform float u_reducedMotion;

uniform sampler2D u_tex0;
uniform sampler2D u_tex1;
uniform sampler2D u_tex2;

uniform vec3 u_water0; // (top, halfWidth, widening) - top < 0 means no water
uniform vec3 u_water1;
uniform vec3 u_water2;

uniform float u_texSize0;
uniform float u_texSize1;
uniform float u_texSize2;

vec4 sampleFirmed(sampler2D tex, vec2 uv, float texSize, float screenSide) {
  vec4 c = texture(tex, uv);
  if (texSize <= 0.0) return c;
  float pxPerTexel = screenSide / texSize;
  float strength = clamp((pxPerTexel - 0.7) * 1.1, 0.0, 1.4);
  if (strength <= 0.001) return c;

  float step = 1.0 / texSize;
  vec3 n = texture(tex, uv + vec2(0.0, -step)).rgb;
  vec3 s = texture(tex, uv + vec2(0.0, step)).rgb;
  vec3 e = texture(tex, uv + vec2(step, 0.0)).rgb;
  vec3 w = texture(tex, uv + vec2(-step, 0.0)).rgb;

  vec3 avg = (n + s + e + w) * 0.25;
  vec3 mn = min(min(n, s), min(e, w));
  vec3 mx = max(max(n, s), max(e, w));
  vec3 firmed = clamp(c.rgb + (c.rgb - avg) * strength, mn, mx);
  return vec4(firmed, c.a);
}

vec2 applyWater(vec2 uv, vec3 water, float time) {
  if (water.x < 0.0 || u_reducedMotion > 0.5) return uv;
  float top = water.x;
  float halfW = water.y;
  float widen = water.z;
  if (uv.y < top) return uv;

  float depth = (uv.y - top) / max(1.0 - top, 0.001);
  float curHalfW = halfW + widen * depth;
  float dx = abs(uv.x - 0.5);
  if (dx > curHalfW) return uv;

  // Fade toward edges of ring (0.25..0.75 is inner ring)
  float edgeFade = smoothstep(0.0, 0.12, depth) * smoothstep(1.0, 0.85, uv.y);
  float sideFade = smoothstep(curHalfW, curHalfW * 0.75, dx);
  float ripple = sin(uv.y * 140.0 - time * 1.8 + sin(uv.x * 22.0) * 1.5) * 0.0009;
  return vec2(uv.x + ripple * edgeFade * sideFade, uv.y);
}

vec4 sampleLayer(sampler2D tex, vec2 uv, vec3 water, float texSize, float screenSide) {
  vec2 wuv = applyWater(uv, water, u_time);
  return sampleFirmed(tex, wuv, texSize, screenSide);
}

void main() {
  float maxDim = max(u_res.x, u_res.y);
  vec2 p = (v_uv - 0.5) * u_res / maxDim; // -0.5..0.5 on larger axis

  float scale0 = pow(2.0, u_f);
  vec2 uv0 = p / scale0 + 0.5;
  vec2 uv1 = (p / (scale0 * 0.5)) + 0.5;
  vec2 uv2 = (p / (scale0 * 0.25)) + 0.5;

  vec4 col = sampleLayer(u_tex0, uv0, u_water0, u_texSize0, maxDim * scale0);

  // Layer 1 (middle half with smooth radial/box dissolve)
  if (uv1.x >= 0.0 && uv1.x <= 1.0 && uv1.y >= 0.0 && uv1.y <= 1.0) {
    float edge1 = max(abs(uv1.x - 0.5), abs(uv1.y - 0.5));
    float closeFactor = smoothstep(0.65, 1.0, u_f);
    float feather1 = mix(0.22, 0.0001, closeFactor);
    float alpha1 = (1.0 - smoothstep(0.5 - feather1, 0.5, edge1)) * smoothstep(0.0, 0.35, u_f + 0.35);
    if (alpha1 > 0.001) {
      vec4 c1 = sampleLayer(u_tex1, uv1, u_water1, u_texSize1, maxDim * scale0 * 0.5);
      col = mix(col, c1, alpha1);
    }
  }

  // Layer 2 (inner quarter with smooth dissolve)
  if (uv2.x >= 0.0 && uv2.x <= 1.0 && uv2.y >= 0.0 && uv2.y <= 1.0) {
    float edge2 = max(abs(uv2.x - 0.5), abs(uv2.y - 0.5));
    float alpha2 = (1.0 - smoothstep(0.28, 0.5, edge2)) * smoothstep(0.15, 0.9, u_f);
    if (alpha2 > 0.001) {
      vec4 c2 = sampleLayer(u_tex2, uv2, u_water2, u_texSize2, maxDim * scale0 * 0.25);
      col = mix(col, c2, alpha2);
    }
  }

  outColor = col;
}`;

const TOTAL = DIVE_PICTURES.length;
const DRIFT_SPEED = 0.085;
const MAX_SPEED = 3.2;

function wrapIndex(i: number): number {
  return ((i % TOTAL) + TOTAL) % TOTAL;
}

export function DiveCanvas({
  onLoadProgress,
  onReady,
  onStateChange,
  pushRef,
}: DiveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Compile shaders
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uF = gl.getUniformLocation(prog, "u_f");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uReduced = gl.getUniformLocation(prog, "u_reducedMotion");
    const uTex0 = gl.getUniformLocation(prog, "u_tex0");
    const uTex1 = gl.getUniformLocation(prog, "u_tex1");
    const uTex2 = gl.getUniformLocation(prog, "u_tex2");
    const uWater0 = gl.getUniformLocation(prog, "u_water0");
    const uWater1 = gl.getUniformLocation(prog, "u_water1");
    const uWater2 = gl.getUniformLocation(prog, "u_water2");
    const uTexSize0 = gl.getUniformLocation(prog, "u_texSize0");
    const uTexSize1 = gl.getUniformLocation(prog, "u_texSize1");
    const uTexSize2 = gl.getUniformLocation(prog, "u_texSize2");

    // Texture store
    const textures: (WebGLTexture | null)[] = new Array(TOTAL).fill(null);
    const texSizes: number[] = new Array(TOTAL).fill(512);
    const loadingSizes: Set<string> = new Set();
    let activeSharpDownloads = 0;

    const createTex = (img: HTMLImageElement, idx: number, size: number) => {
      const tex = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_MIN_FILTER,
        gl.LINEAR_MIPMAP_LINEAR
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      if (textures[idx]) {
        gl.deleteTexture(textures[idx]);
      }
      textures[idx] = tex;
      texSizes[idx] = size;
    };

    const loadImage = (idx: number, size: PictureSize): Promise<void> => {
      const key = `${idx}-${size}`;
      if (loadingSizes.has(key) || texSizes[idx] >= size) {
        return Promise.resolve();
      }
      loadingSizes.add(key);
      if (size >= 2048) activeSharpDownloads++;

      return new Promise((resolve) => {
        const img = new window.Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          createTex(img, idx, size);
          loadingSizes.delete(key);
          if (size >= 2048) activeSharpDownloads--;
          resolve();
        };
        img.onerror = () => {
          loadingSizes.delete(key);
          if (size >= 2048) activeSharpDownloads--;
          resolve();
        };
        img.src = getPictureUrl(DIVE_PICTURES[idx].baseUrl, size);
      });
    };

    // Preload all 33 at 512px
    let loaded512 = 0;
    Promise.all(
      DIVE_PICTURES.map((_, idx) =>
        loadImage(idx, 512).then(() => {
          loaded512++;
          onLoadProgress(loaded512 / TOTAL);
        })
      )
    ).then(() => {
      onReady();
    });

    // Resize handler with 9.5M pixel cap
    const resize = () => {
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      while (w * dpr * (h * dpr) > 9_500_000 && dpr > 0.5) {
        dpr -= 0.25;
      }
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    // Dive state
    let t = 4.1;
    let speed = reducedMotion ? 0 : DRIFT_SPEED;
    let driftDir = 1;
    let paused = false;
    let hasInteracted = false;

    const markInteracted = () => {
      if (!hasInteracted) {
        hasInteracted = true;
      }
    };

    const addPush = (delta: number) => {
      markInteracted();
      if (delta !== 0) driftDir = delta > 0 ? 1 : -1;
      speed = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, speed + delta));
    };

    pushRef.current = addPush;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      let dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 16;
      if (e.deltaMode === 2) dy *= window.innerHeight;
      const clamped = Math.max(-240, Math.min(240, dy));
      addPush(clamped * 0.0022);
    };

    let dragging = false;
    let lastY = 0;
    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest("a, button")) return;
      dragging = true;
      lastY = e.clientY;
      canvas.style.cursor = "grabbing";
      markInteracted();
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dy = lastY - e.clientY;
      lastY = e.clientY;
      addPush(dy * 0.008);
    };
    const onPointerUp = () => {
      dragging = false;
      canvas.style.cursor = "grab";
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        addPush(0.9);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        addPush(-0.9);
      } else if (e.key === " ") {
        e.preventDefault();
        paused = !paused;
        markInteracted();
      }
    };

    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      const dy = currentY - lastScrollY;
      lastScrollY = currentY;
      if (Math.abs(dy) > 0) {
        addPush(Math.max(-180, Math.min(180, dy)) * 0.004);
      }
    };

    canvas.style.cursor = "grab";
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("keydown", onKeyDown);

    // Animation loop
    let rafId = 0;
    let lastTime = performance.now();
    let lastUiSync = 0;

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!paused) {
        t += speed * dt;
      }

      const targetDrift = reducedMotion ? 0 : DRIFT_SPEED * driftDir;
      const rate = Math.abs(speed) > Math.abs(targetDrift) ? 1.6 : 0.8;
      speed += (targetDrift - speed) * (1 - Math.exp(-rate * dt));

      const k = Math.floor(t);
      const f = t - k;
      const i0 = wrapIndex(k);
      const i1 = wrapIndex(k + 1);
      const i2 = wrapIndex(k + 2);

      // Stream sharper textures when moving slowly
      if (Math.abs(speed) <= 1.4) {
        const isPhone = window.innerWidth < 760;
        const sharpSize: PictureSize =
          !isPhone && canvas.width > 1100
            ? 4096
            : canvas.width > 560
            ? 2048
            : 1024;

        // 1024px window
        for (let offset = -5; offset <= 9; offset++) {
          const idx = wrapIndex(k + offset);
          if (texSizes[idx] < 1024) {
            loadImage(idx, 1024);
          }
        }
        // Sharp window (max 3 concurrent)
        if (activeSharpDownloads < 3 && sharpSize > 1024) {
          const dir = speed >= 0 ? 1 : -1;
          for (let step = 0; step <= 3; step++) {
            if (activeSharpDownloads >= 3) break;
            const idx = wrapIndex(k + step * dir);
            if (texSizes[idx] < sharpSize) {
              loadImage(idx, sharpSize);
            }
          }
        }
      }

      gl.useProgram(prog);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uF, f);
      gl.uniform1f(uTime, now * 0.001);
      gl.uniform1f(uReduced, reducedMotion ? 1.0 : 0.0);

      const bindSlot = (
        slot: number,
        uniformLoc: WebGLUniformLocation | null,
        waterLoc: WebGLUniformLocation | null,
        sizeLoc: WebGLUniformLocation | null,
        idx: number
      ) => {
        gl.activeTexture(gl.TEXTURE0 + slot);
        gl.bindTexture(gl.TEXTURE_2D, textures[idx]);
        gl.uniform1i(uniformLoc, slot);
        gl.uniform1f(sizeLoc, texSizes[idx]);
        const w = DIVE_PICTURES[idx].water;
        if (w) {
          gl.uniform3f(waterLoc, w.top, w.halfWidth, w.widening);
        } else {
          gl.uniform3f(waterLoc, -1.0, 0.0, 0.0);
        }
      };

      bindSlot(0, uTex0, uWater0, uTexSize0, i0);
      bindSlot(1, uTex1, uWater1, uTexSize1, i1);
      bindSlot(2, uTex2, uWater2, uTexSize2, i2);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (now - lastUiSync > 32) {
        lastUiSync = now;
        onStateChange({ t, speed, hasInteracted });
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onLoadProgress, onReady, onStateChange, pushRef]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 h-full w-full touch-none bg-[#070d20]"
    />
  );
}
