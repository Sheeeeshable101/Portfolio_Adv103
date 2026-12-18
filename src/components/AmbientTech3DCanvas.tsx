"use client";

import { useEffect, useRef } from "react";

const LINE_VERT = `
  attribute vec3 aPos;
  uniform mat4 uMvp;
  varying float vDepth;

  void main() {
    vec4 clip = uMvp * vec4(aPos, 1.0);
    gl_Position = clip;
    vDepth = clamp(1.0 - (clip.z - 1.5) / 14.0, 0.38, 1.0);
  }
`;

const LINE_FRAG = `
  precision mediump float;
  uniform vec3 uColor;
  uniform float uAlpha;
  varying float vDepth;

  void main() {
    float a = clamp(uAlpha * vDepth, 0.0, 1.0);
    gl_FragColor = vec4(uColor * a, a);
  }
`;

const POINT_VERT = `
  attribute vec3 aPos;
  attribute float aSize;
  uniform mat4 uMvp;
  uniform float uPixelRatio;
  varying float vDepth;

  void main() {
    vec4 clip = uMvp * vec4(aPos, 1.0);
    gl_Position = clip;
    float depthScale = clamp(7.5 / max(clip.z, 1.2), 0.55, 2.4);
    gl_PointSize = aSize * depthScale * uPixelRatio;
    vDepth = clamp(1.0 - (clip.z - 1.5) / 15.0, 0.34, 1.0);
  }
`;

const POINT_FRAG = `
  precision mediump float;
  uniform vec3 uColor;
  uniform float uAlpha;
  varying float vDepth;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float halo = smoothstep(0.5, 0.08, dist);
    float core = smoothstep(0.24, 0.0, dist);
    float intensity = halo * 0.65 + core * 0.55;
    float a = clamp(uAlpha * vDepth * intensity, 0.0, 1.0);
    gl_FragColor = vec4(uColor * a, a);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(
  gl: WebGLRenderingContext,
  vertSrc: string,
  fragSrc: string
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return null;
  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  return program;
}

function mat4Multiply(a: Float32Array, b: Float32Array): Float32Array {
  const out = new Float32Array(16);
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      out[col * 4 + row] =
        a[0 * 4 + row] * b[col * 4 + 0] +
        a[1 * 4 + row] * b[col * 4 + 1] +
        a[2 * 4 + row] * b[col * 4 + 2] +
        a[3 * 4 + row] * b[col * 4 + 3];
    }
  }
  return out;
}

function mat4Perspective(fovRad: number, aspect: number, near: number, far: number): Float32Array {
  const f = 1.0 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  const out = new Float32Array(16);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[14] = 2 * far * near * nf;
  return out;
}

function mat4Translate(x: number, y: number, z: number): Float32Array {
  const out = new Float32Array(16);
  out[0] = 1;
  out[5] = 1;
  out[10] = 1;
  out[15] = 1;
  out[12] = x;
  out[13] = y;
  out[14] = z;
  return out;
}

function mat4RotateX(rad: number): Float32Array {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const out = new Float32Array(16);
  out[0] = 1;
  out[5] = c;
  out[6] = s;
  out[9] = -s;
  out[10] = c;
  out[15] = 1;
  return out;
}

function mat4RotateY(rad: number): Float32Array {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const out = new Float32Array(16);
  out[0] = c;
  out[2] = -s;
  out[5] = 1;
  out[8] = s;
  out[10] = c;
  out[15] = 1;
  return out;
}

function mat4RotateZ(rad: number): Float32Array {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const out = new Float32Array(16);
  out[0] = c;
  out[1] = s;
  out[4] = -s;
  out[5] = c;
  out[10] = 1;
  out[15] = 1;
  return out;
}

function mat4ScaleXYZ(sx: number, sy: number, sz: number): Float32Array {
  const out = new Float32Array(16);
  out[0] = sx;
  out[5] = sy;
  out[10] = sz;
  out[15] = 1;
  return out;
}

// Golden-ratio 3D Icosahedron wireframe (30 edges)
function buildIcosahedronLines(): Float32Array {
  const t = (1 + Math.sqrt(5)) / 2;
  const raw = [
    [-1, t, 0],
    [1, t, 0],
    [-1, -t, 0],
    [1, -t, 0],
    [0, -1, t],
    [0, 1, t],
    [0, -1, -t],
    [0, 1, -t],
    [t, 0, -1],
    [t, 0, 1],
    [-t, 0, -1],
    [-t, 0, 1],
  ].map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return [x / len, y / len, z / len];
  });

  const faces = [
    [0, 11, 5],
    [0, 5, 1],
    [0, 1, 7],
    [0, 7, 10],
    [0, 10, 11],
    [1, 5, 9],
    [5, 11, 4],
    [11, 10, 2],
    [10, 7, 6],
    [7, 1, 8],
    [3, 9, 4],
    [3, 4, 2],
    [3, 2, 6],
    [3, 6, 8],
    [3, 8, 9],
    [4, 9, 5],
    [2, 4, 11],
    [6, 2, 10],
    [8, 6, 7],
    [9, 8, 1],
  ];

  const seen = new Set<string>();
  const out: number[] = [];
  for (const [a, b, c] of faces) {
    const pairs: [number, number][] = [
      [a, b],
      [b, c],
      [c, a],
    ];
    for (const [u, v] of pairs) {
      const key = u < v ? `${u}-${v}` : `${v}-${u}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(...raw[u], ...raw[v]);
    }
  }
  return new Float32Array(out);
}

function buildOctahedronLines(): Float32Array {
  const v = [
    [0, 1, 0],
    [1, 0, 0],
    [0, 0, 1],
    [-1, 0, 0],
    [0, 0, -1],
    [0, -1, 0],
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [5, 1],
    [5, 2],
    [5, 3],
    [5, 4],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 1],
  ];
  const out: number[] = [];
  for (const [a, b] of edges) out.push(...v[a], ...v[b]);
  return new Float32Array(out);
}

function buildCubeLines(): Float32Array {
  const v = [
    [-0.5, -0.5, -0.5],
    [0.5, -0.5, -0.5],
    [0.5, 0.5, -0.5],
    [-0.5, 0.5, -0.5],
    [-0.5, -0.5, 0.5],
    [0.5, -0.5, 0.5],
    [0.5, 0.5, 0.5],
    [-0.5, 0.5, 0.5],
  ];
  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ];
  const out: number[] = [];
  for (const [a, b] of edges) out.push(...v[a], ...v[b]);
  return new Float32Array(out);
}

function buildRingLines(segments: number): Float32Array {
  const out: number[] = [];
  for (let i = 0; i < segments; i++) {
    const a0 = (i / segments) * Math.PI * 2;
    const a1 = ((i + 1) / segments) * Math.PI * 2;
    out.push(Math.cos(a0), 0, Math.sin(a0), Math.cos(a1), 0, Math.sin(a1));
  }
  return new Float32Array(out);
}

// 3D Twin-Strand Helix Data Ribbon
function buildHelixLines(steps: number): Float32Array {
  const out: number[] = [];
  const length = 7.4;
  const radius = 0.72;
  const turns = 2.6;

  const pt = (t: number, phase: number): [number, number, number] => {
    const x = (t - 0.5) * length;
    const angle = t * Math.PI * 2 * turns + phase;
    return [x, Math.sin(angle) * radius, Math.cos(angle) * radius];
  };

  for (let i = 0; i < steps; i++) {
    const t0 = i / steps;
    const t1 = (i + 1) / steps;
    const a0 = pt(t0, 0);
    const a1 = pt(t1, 0);
    const b0 = pt(t0, Math.PI);
    const b1 = pt(t1, Math.PI);

    out.push(...a0, ...a1);
    out.push(...b0, ...b1);
    if (i % 3 === 0) {
      out.push(...a0, ...b0);
    }
  }
  return new Float32Array(out);
}

// Mid-page subtle 3D architectural wave lattice
function buildWaveGridLines(cols: number, rows: number, width: number, depth: number): Float32Array {
  const out: number[] = [];
  const pt = (c: number, r: number): [number, number, number] => {
    const x = (c / cols - 0.5) * width;
    const z = (r / rows - 0.5) * depth;
    const y = Math.sin(x * 0.9) * Math.cos(z * 0.9) * 0.28;
    return [x, y, z];
  };

  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const p = pt(c, r);
      if (c < cols) {
        const right = pt(c + 1, r);
        out.push(...p, ...right);
      }
      if (r < rows) {
        const down = pt(c, r + 1);
        out.push(...p, ...down);
      }
    }
  }
  return new Float32Array(out);
}

interface DriftParticle {
  bx: number;
  by: number;
  bz: number;
  speed: number;
  phase: number;
  size: number;
  x: number;
  y: number;
  z: number;
}

export function AmbientTech3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext("webgl", {
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }
    if (!gl) return;

    const lineProgram = createProgram(gl, LINE_VERT, LINE_FRAG);
    const pointProgram = createProgram(gl, POINT_VERT, POINT_FRAG);
    if (!lineProgram || !pointProgram) return;

    const createStaticBuf = (data: Float32Array) => {
      const buf = gl!.createBuffer();
      gl!.bindBuffer(gl!.ARRAY_BUFFER, buf);
      gl!.bufferData(gl!.ARRAY_BUFFER, data, gl!.STATIC_DRAW);
      return { buf, count: data.length / 3 };
    };

    const icosa = createStaticBuf(buildIcosahedronLines());
    const octa = createStaticBuf(buildOctahedronLines());
    const cube = createStaticBuf(buildCubeLines());
    const ring = createStaticBuf(buildRingLines(56));
    const helix = createStaticBuf(buildHelixLines(48));
    const waveGrid = createStaticBuf(buildWaveGridLines(18, 12, 9.6, 5.4));

    // Deterministic pseudo-random constellation particles spanning the full scroll depth
    const hash = (n: number) => {
      const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
      return s - Math.floor(s);
    };

    const particleCount = 115;
    const particles: DriftParticle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const bx = (hash(i * 3 + 1) - 0.5) * 11.5;
      const by = 1.6 - hash(i * 3 + 2) * 23.0;
      const bz = -1.2 - hash(i * 3 + 3) * 5.2;
      particles.push({
        bx,
        by,
        bz,
        speed: 0.25 + hash(i * 7 + 4) * 0.45,
        phase: hash(i * 11 + 5) * Math.PI * 2,
        size: 3.0 + hash(i * 13 + 6) * 4.2,
        x: bx,
        y: by,
        z: bz,
      });
    }

    const particlePosData = new Float32Array(particleCount * 3);
    const particleSizeData = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      particleSizeData[i] = particles[i].size;
    }

    const particlePosBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, particlePosBuf);
    gl.bufferData(gl.ARRAY_BUFFER, particlePosData, gl.DYNAMIC_DRAW);

    const particleSizeBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, particleSizeBuf);
    gl.bufferData(gl.ARRAY_BUFFER, particleSizeData, gl.STATIC_DRAW);

    const maxConnSegments = 220;
    const connData = new Float32Array(maxConnSegments * 6);
    const connBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, connBuf);
    gl.bufferData(gl.ARRAY_BUFFER, connData, gl.DYNAMIC_DRAW);

    const lineLocs = {
      aPos: gl.getAttribLocation(lineProgram, "aPos"),
      uMvp: gl.getUniformLocation(lineProgram, "uMvp"),
      uColor: gl.getUniformLocation(lineProgram, "uColor"),
      uAlpha: gl.getUniformLocation(lineProgram, "uAlpha"),
    };

    const pointLocs = {
      aPos: gl.getAttribLocation(pointProgram, "aPos"),
      aSize: gl.getAttribLocation(pointProgram, "aSize"),
      uMvp: gl.getUniformLocation(pointProgram, "uMvp"),
      uPixelRatio: gl.getUniformLocation(pointProgram, "uPixelRatio"),
      uColor: gl.getUniformLocation(pointProgram, "uColor"),
      uAlpha: gl.getUniformLocation(pointProgram, "uAlpha"),
    };

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isDark = document.documentElement.classList.contains("dark");
    let isDocVisible = !document.hidden;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let rafId = 0;

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const scroll = { current: 0, target: 0 };

    const updateScrollTarget = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scroll.target = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    updateScrollTarget();

    const onPointerMove = (e: PointerEvent) => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      mouse.tx = (e.clientX / w - 0.5) * 2;
      mouse.ty = (e.clientY / h - 0.5) * 2;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(1, Math.floor(window.innerWidth * dpr));
      const h = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl?.viewport(0, 0, w, h);
      updateScrollTarget();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (prefersReduced) renderFrame(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const onVisChange = () => {
      isDocVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisChange);

    // 3D Data-Center Monolith Towers (Middle Section — Background & Company Visits)
    const monoliths = [
      { x: -3.2, y: -6.8, z: -2.0, sx: 0.55, sy: 1.45, sz: 0.55, speed: 0.28, phase: 0.4 },
      { x: 3.15, y: -7.4, z: -1.6, sx: 0.65, sy: 1.85, sz: 0.65, speed: 0.24, phase: 1.7 },
      { x: -2.4, y: -9.2, z: -2.8, sx: 0.48, sy: 1.25, sz: 0.48, speed: 0.34, phase: 2.8 },
      { x: 2.55, y: -9.7, z: -2.2, sx: 0.52, sy: 1.5, sz: 0.52, speed: 0.3, phase: 4.1 },
      { x: 0.45, y: -8.3, z: -3.8, sx: 0.72, sy: 1.65, sz: 0.72, speed: 0.2, phase: 5.2 },
    ];

    const startTime = performance.now();

    const drawWireframe = (
      mesh: { buf: WebGLBuffer | null; count: number },
      mvp: Float32Array,
      color: [number, number, number],
      alpha: number
    ) => {
      if (!gl || !mesh.buf || alpha <= 0.005) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buf);
      gl.enableVertexAttribArray(lineLocs.aPos);
      gl.vertexAttribPointer(lineLocs.aPos, 3, gl.FLOAT, false, 0, 0);
      gl.uniformMatrix4fv(lineLocs.uMvp, false, mvp);
      gl.uniform3f(lineLocs.uColor, color[0], color[1], color[2]);
      gl.uniform1f(lineLocs.uAlpha, alpha);
      gl.drawArrays(gl.LINES, 0, mesh.count);
    };

    const renderFrame = (now: number) => {
      if (!gl) return;
      const t = prefersReduced ? 1.2 : (now - startTime) * 0.001;

      mouse.x += (mouse.tx - mouse.x) * 0.045;
      mouse.y += (mouse.ty - mouse.y) * 0.045;
      scroll.current += (scroll.target - scroll.current) * (prefersReduced ? 1 : 0.075);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      const aspect = canvas.width / Math.max(canvas.height, 1);
      const proj = mat4Perspective((46 * Math.PI) / 180, aspect, 0.1, 40);

      // Camera descends gracefully through the 3D cyber-corridor as user scrolls
      const camY = -1.2 - scroll.current * 16.8;
      const sidebarShift = window.innerWidth >= 1024 ? 0.36 : 0;
      const camPos = mat4Translate(
        -sidebarShift + mouse.x * -0.35,
        -camY + mouse.y * 0.2,
        -6.6
      );
      const camYaw = mat4RotateY(mouse.x * 0.06);
      const camPitch = mat4RotateX(mouse.y * 0.045);
      const vp = mat4Multiply(proj, mat4Multiply(camPos, mat4Multiply(camPitch, camYaw)));

      const primaryCol: [number, number, number] = isDark
        ? [0.16, 0.86, 0.96]
        : [0.01, 0.28, 0.46];
      const secondaryCol: [number, number, number] = isDark
        ? [0.26, 0.78, 0.98]
        : [0.02, 0.22, 0.44];
      const deepCol: [number, number, number] = isDark
        ? [0.08, 0.58, 0.76]
        : [0.04, 0.26, 0.4];
      const themeScale = isDark ? 1.28 : 2.15;

      gl.useProgram(lineProgram);

      // ------------------------------------------------------------------
      // ZONE 1 (Profile & Tech Stack): Orbital 3D Geodesic Core + Gyro Rings
      // ------------------------------------------------------------------
      const coreCenterX = 2.65;
      const coreCenterY = -2.4 + Math.sin(t * 0.6) * 0.16;
      const coreCenterZ = -1.2;

      const coreMvp = mat4Multiply(
        vp,
        mat4Multiply(
          mat4Translate(coreCenterX, coreCenterY, coreCenterZ),
          mat4Multiply(
            mat4RotateY(t * 0.34),
            mat4Multiply(mat4RotateX(t * 0.22), mat4ScaleXYZ(1.05, 1.05, 1.05))
          )
        )
      );
      drawWireframe(icosa, coreMvp, primaryCol, 0.34 * themeScale);

      const innerCoreMvp = mat4Multiply(
        vp,
        mat4Multiply(
          mat4Translate(coreCenterX, coreCenterY, coreCenterZ),
          mat4Multiply(
            mat4RotateY(-t * 0.55),
            mat4Multiply(mat4RotateZ(t * 0.3), mat4ScaleXYZ(0.56, 0.56, 0.56))
          )
        )
      );
      drawWireframe(octa, innerCoreMvp, secondaryCol, 0.42 * themeScale);

      const gyroRing1 = mat4Multiply(
        vp,
        mat4Multiply(
          mat4Translate(coreCenterX, coreCenterY, coreCenterZ),
          mat4Multiply(
            mat4RotateX(0.95 + Math.sin(t * 0.35) * 0.15),
            mat4Multiply(mat4RotateY(t * 0.45), mat4ScaleXYZ(1.62, 1.62, 1.62))
          )
        )
      );
      drawWireframe(ring, gyroRing1, primaryCol, 0.28 * themeScale);

      const gyroRing2 = mat4Multiply(
        vp,
        mat4Multiply(
          mat4Translate(coreCenterX, coreCenterY, coreCenterZ),
          mat4Multiply(
            mat4RotateZ(1.05),
            mat4Multiply(mat4RotateX(t * 0.38), mat4ScaleXYZ(1.92, 1.92, 1.92))
          )
        )
      );
      drawWireframe(ring, gyroRing2, deepCol, 0.24 * themeScale);

      // Left companion floating cube prism for Profile / Skills balance
      const leftPrism = mat4Multiply(
        vp,
        mat4Multiply(
          mat4Translate(-3.1, -3.5 + Math.cos(t * 0.5) * 0.2, -1.9),
          mat4Multiply(
            mat4RotateY(t * 0.32),
            mat4Multiply(mat4RotateX(t * 0.24), mat4ScaleXYZ(0.92, 0.92, 0.92))
          )
        )
      );
      drawWireframe(cube, leftPrism, secondaryCol, 0.26 * themeScale);

      // ------------------------------------------------------------------
      // ZONE 2 (Experience & Company Visits): 3D Data-Center Monoliths + Wave Grid
      // ------------------------------------------------------------------
      const midGridMvp = mat4Multiply(
        vp,
        mat4Multiply(
          mat4Translate(0.2, -10.5, -2.5),
          mat4Multiply(
            mat4RotateX(0.24 + Math.sin(t * 0.3) * 0.04),
            mat4RotateY(Math.sin(t * 0.22) * 0.08)
          )
        )
      );
      drawWireframe(waveGrid, midGridMvp, deepCol, 0.22 * themeScale);

      for (const m of monoliths) {
        const bob = Math.sin(t * m.speed + m.phase) * 0.18;
        const mvp = mat4Multiply(
          vp,
          mat4Multiply(
            mat4Translate(m.x, m.y + bob, m.z),
            mat4Multiply(
              mat4RotateY(t * m.speed * 0.7 + m.phase),
              mat4Multiply(
                mat4RotateX(0.18),
                mat4ScaleXYZ(m.sx, m.sy, m.sz)
              )
            )
          )
        );
        drawWireframe(cube, mvp, primaryCol, 0.28 * themeScale);
      }

      // ------------------------------------------------------------------
      // ZONE 3 (Certificate & Documents): 3D Twin-Strand Helix Data Ribbon
      // ------------------------------------------------------------------
      const helixMvp = mat4Multiply(
        vp,
        mat4Multiply(
          mat4Translate(0.2, -13.8, -1.8),
          mat4Multiply(
            mat4RotateZ(-0.22),
            mat4Multiply(
              mat4RotateX(t * 0.36),
              mat4RotateY(Math.sin(t * 0.25) * 0.16)
            )
          )
        )
      );
      drawWireframe(helix, helixMvp, primaryCol, 0.32 * themeScale);

      // Floating diamond octahedrons flanking Certificate & Documents
      const diamondPositions = [
        { x: -3.05, y: -12.9, z: -1.6, s: 0.48, p: 0.5 },
        { x: 3.15, y: -14.7, z: -1.5, s: 0.54, p: 2.3 },
      ];
      for (const d of diamondPositions) {
        const dMvp = mat4Multiply(
          vp,
          mat4Multiply(
            mat4Translate(d.x, d.y + Math.sin(t * 0.65 + d.p) * 0.18, d.z),
            mat4Multiply(
              mat4RotateY(t * 0.48 + d.p),
              mat4Multiply(mat4RotateX(t * 0.3), mat4ScaleXYZ(d.s, d.s, d.s))
            )
          )
        );
        drawWireframe(octa, dMvp, secondaryCol, 0.36 * themeScale);
      }

      // ------------------------------------------------------------------
      // ZONE 4 (Contact & Footer): 3D Concentric Cyber-Horizon Orbital Rings
      // ------------------------------------------------------------------
      const radarX = 2.1;
      const radarY = -18.2;
      const radarZ = -1.6;
      const radarRadii = [1.15, 1.75, 2.35];
      radarRadii.forEach((rad, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        const rMvp = mat4Multiply(
          vp,
          mat4Multiply(
            mat4Translate(radarX, radarY, radarZ),
            mat4Multiply(
              mat4RotateX(1.18 + i * 0.12),
              mat4Multiply(
                mat4RotateY(t * 0.25 * dir + i),
                mat4ScaleXYZ(rad, rad, rad)
              )
            )
          )
        );
        drawWireframe(ring, rMvp, i === 0 ? primaryCol : deepCol, (0.32 - i * 0.06) * themeScale);
      });

      const contactCore = mat4Multiply(
        vp,
        mat4Multiply(
          mat4Translate(radarX, radarY + Math.sin(t * 0.7) * 0.12, radarZ),
          mat4Multiply(
            mat4RotateY(-t * 0.45),
            mat4Multiply(mat4RotateX(t * 0.28), mat4ScaleXYZ(0.62, 0.62, 0.62))
          )
        )
      );
      drawWireframe(icosa, contactCore, primaryCol, 0.34 * themeScale);

      // ------------------------------------------------------------------
      // FULL-JOURNEY 3D PARALLAX PARTICLE CONSTELLATION + DYNAMIC EDGES
      // ------------------------------------------------------------------
      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];
        p.x = p.bx + Math.sin(t * p.speed + p.phase) * 0.26;
        p.y = p.by + Math.cos(t * p.speed * 0.8 + p.phase) * 0.22;
        p.z = p.bz + Math.sin(t * p.speed * 0.6 + p.phase * 1.3) * 0.2;
        particlePosData[i * 3] = p.x;
        particlePosData[i * 3 + 1] = p.y;
        particlePosData[i * 3 + 2] = p.z;
      }

      // Connect nearby visible particles in the camera's active vertical slice
      let segIdx = 0;
      const maxDistSq = 2.45 * 2.45;
      for (let i = 0; i < particleCount && segIdx < maxConnSegments; i++) {
        const a = particles[i];
        if (Math.abs(a.y - camY) > 6.5) continue;
        for (let j = i + 1; j < particleCount && segIdx < maxConnSegments; j++) {
          const b = particles[j];
          const dy = a.y - b.y;
          if (Math.abs(dy) > 2.45) continue;
          const dx = a.x - b.x;
          const dz = a.z - b.z;
          const dSq = dx * dx + dy * dy + dz * dz;
          if (dSq < maxDistSq) {
            const off = segIdx * 6;
            connData[off] = a.x;
            connData[off + 1] = a.y;
            connData[off + 2] = a.z;
            connData[off + 3] = b.x;
            connData[off + 4] = b.y;
            connData[off + 5] = b.z;
            segIdx++;
          }
        }
      }

      if (segIdx > 0 && connBuf) {
        gl.bindBuffer(gl.ARRAY_BUFFER, connBuf);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, connData.subarray(0, segIdx * 6));
        gl.enableVertexAttribArray(lineLocs.aPos);
        gl.vertexAttribPointer(lineLocs.aPos, 3, gl.FLOAT, false, 0, 0);
        gl.uniformMatrix4fv(lineLocs.uMvp, false, vp);
        gl.uniform3f(lineLocs.uColor, secondaryCol[0], secondaryCol[1], secondaryCol[2]);
        gl.uniform1f(lineLocs.uAlpha, 0.16 * themeScale);
        gl.drawArrays(gl.LINES, 0, segIdx * 2);
      }

      // Draw luminous glowing 3D particle orbs
      gl.useProgram(pointProgram);
      gl.bindBuffer(gl.ARRAY_BUFFER, particlePosBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, particlePosData);
      gl.enableVertexAttribArray(pointLocs.aPos);
      gl.vertexAttribPointer(pointLocs.aPos, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, particleSizeBuf);
      gl.enableVertexAttribArray(pointLocs.aSize);
      gl.vertexAttribPointer(pointLocs.aSize, 1, gl.FLOAT, false, 0, 0);

      gl.uniformMatrix4fv(pointLocs.uMvp, false, vp);
      gl.uniform1f(pointLocs.uPixelRatio, dpr);
      gl.uniform3f(pointLocs.uColor, primaryCol[0], primaryCol[1], primaryCol[2]);
      gl.uniform1f(pointLocs.uAlpha, isDark ? 0.76 : 0.88);
      gl.drawArrays(gl.POINTS, 0, particleCount);
    };

    const tick = (now: number) => {
      if (isDocVisible) {
        renderFrame(now);
      }
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (prefersReduced) {
      renderFrame(performance.now());
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisChange);
      themeObserver.disconnect();
      gl?.deleteBuffer(icosa.buf);
      gl?.deleteBuffer(octa.buf);
      gl?.deleteBuffer(cube.buf);
      gl?.deleteBuffer(ring.buf);
      gl?.deleteBuffer(helix.buf);
      gl?.deleteBuffer(waveGrid.buf);
      gl?.deleteBuffer(particlePosBuf);
      gl?.deleteBuffer(particleSizeBuf);
      gl?.deleteBuffer(connBuf);
      gl?.deleteProgram(lineProgram);
      gl?.deleteProgram(pointProgram);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
