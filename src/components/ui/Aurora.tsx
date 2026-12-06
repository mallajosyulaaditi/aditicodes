"use client";

import { useEffect, useRef } from "react";

/**
 * Full-page colour field: a slow, domain-warped pastel cloud field (pink, lavender, blue, butter yellow) rendered with a
 * tiny raw-WebGL fragment shader (no three.js). Fixed behind every page.
 * Falls back to a static CSS gradient when WebGL is unavailable.
 */

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform float uScroll;

// palette (sRGB) — warm white with pastel washes
const vec3 BASE   = vec3(0.984, 0.973, 0.957);  // warm white
const vec3 YELLOW = vec3(0.996, 0.925, 0.690);  // pastel yellow
const vec3 PINK   = vec3(0.984, 0.820, 0.870);  // pastel pink
const vec3 LILAC  = vec3(0.870, 0.820, 0.970);  // pastel purple
const vec3 SKY    = vec3(0.800, 0.890, 0.985);  // pastel blue

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++){ v += a * noise(p); p = p * 2.02 + 3.1; a *= 0.5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes.xy) / min(uRes.x, uRes.y);
  float t = uTime * 0.035;

  // domain warp for silky, liquid blending
  vec2 q = vec2(fbm(p * 1.3 + vec2(0.0, t)), fbm(p * 1.3 + vec2(5.2, -t)));
  vec2 r = vec2(fbm(p * 1.1 + 3.0 * q + vec2(1.7, 9.2) + t * 0.6),
                fbm(p * 1.1 + 3.0 * q + vec2(8.3, 2.8) - t * 0.5));
  float f = fbm(p * 1.2 + 2.6 * r + uScroll * 0.35);

  // mostly white; colour only where the warped field peaks, as soft swashes
  vec3 col = BASE;
  col = mix(col, SKY,    smoothstep(0.55, 0.85, r.x) * 0.85);
  col = mix(col, LILAC,  smoothstep(0.55, 0.85, q.y) * 0.85);
  col = mix(col, PINK,   smoothstep(0.55, 0.82, r.y) * 0.8);
  col = mix(col, YELLOW, smoothstep(0.58, 0.85, f) * 0.8);

  // dither to avoid banding
  col += (hash(gl_FragCoord.xy + uTime) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`;

export function Aurora() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return; // CSS gradient fallback stays visible

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn("[aurora]", gl.getShaderInfoLog(s));
        return null;
      }
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uScroll = gl.getUniformLocation(prog, "uScroll");

    // Render at reduced resolution — the field is soft, so this is invisible and cheap.
    const SCALE = 0.45;
    const resize = () => {
      canvas.width = Math.max(1, Math.floor(window.innerWidth * SCALE));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * SCALE));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let raf = 0;
    let last = 0;
    const draw = (now: number) => {
      // ~30fps is plenty for a slow field
      if (now - last > 33) {
        last = now;
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        gl.uniform1f(uTime, reduced ? 12 : (now - start) / 1000 + 12);
        gl.uniform1f(uScroll, window.scrollY / docH);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        canvas.style.opacity = "1";
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const onScroll = () => reduced && requestAnimationFrame(draw);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background:
          "radial-gradient(40% 35% at 80% 75%, #fbd1de 0%, transparent 70%), radial-gradient(35% 30% at 15% 80%, #cce3fb 0%, transparent 70%), radial-gradient(40% 35% at 70% 15%, #ded1f8 0%, transparent 70%), radial-gradient(30% 28% at 25% 25%, #feecb0 0%, transparent 70%), #fbf8f4",
      }}
    >
      <canvas ref={ref} className="h-full w-full opacity-0 transition-opacity duration-1000" />
    </div>
  );
}
