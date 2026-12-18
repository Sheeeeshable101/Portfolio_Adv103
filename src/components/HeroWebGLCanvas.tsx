"use client";

import { useEffect, useRef } from "react";

const SHEET_VERT = `
  attribute vec3 aPos;
  uniform float uTime;
  uniform float uIntro;
  uniform vec2 uMouse;
  uniform mat4 uMvp;
  varying float vElevation;
  varying float vDepth;

  void main() {
    vec3 p = aPos;
    float distMouse = length(p.xz - vec2(uMouse.x * 2.2, uMouse.y * 1.4));
    float ripple = sin(p.x * 1.45 + uTime * 0.9) * cos(p.z * 1.35 + uTime * 0.7) * 0.16;
    float wave2 = sin((p.x - p.z) * 0.95 - uTime * 0.55) * 0.09;
    float pointerLift = exp(-distMouse * 0.85) * 0.22;

    float rise = mix(-1.15, 0.0, uIntro);
    float elevation = (ripple + wave2 + pointerLift) * uIntro;
    p.y += rise + elevation;

    vec4 clip = uMvp * vec4(p, 1.0);
    gl_Position = clip;
    gl_PointSize = clamp(3.4 - clip.z * 0.16, 1.8, 3.4);

    vElevation = elevation;
    vDepth = clamp(1.0 - (clip.z - 2.0) / 9.5, 0.36, 1.0);
  }
`;

const SHEET_FRAG = `
  precision mediump float;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uAlpha;
  varying float vElevation;
  varying float vDepth;

  void main() {
    float mixAmt = clamp(vElevation * 2.4 + 0.45, 0.0, 1.0);
    vec3 col = mix(uColorA, uColorB, mixAmt);
    float a = clamp(uAlpha * vDepth, 0.0, 1.0);
    gl_FragColor = vec4(col * a, a);
  }
`;

const SHAPE_VERT = `
  attribute vec3 aPos;
  uniform mat4 uMvp;
  varying float vDepth;

  void main() {
    vec4 clip = uMvp * vec4(aPos, 1.0);
    gl_Position = clip;
    vDepth = clamp(1.0 - (clip.z - 1.5) / 8.5, 0.45, 1.0);
  }
`;

const SHAPE_FRAG = `
  precision mediump float;
  uniform vec3 uColor;
  uniform float uAlpha;
  varying float vDepth;

  void main() {
    float a = clamp(uAlpha * vDepth, 0.0, 1.0);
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

function mat4Scale(s: number): Float32Array {
  const out = new Float32Array(16);
  out[0] = s;
  out[5] = s;
  out[10] = s;
  out[15] = 1;
  return out;
}

function buildGridMesh(cols: number, rows: number, width: number, depth: number) {
  const positions: number[] = [];
  const lineIndices: number[] = [];

  for (let r = 0; r <= rows; r++) {
    const z = (r / rows - 0.5) * depth;
    for (let c = 0; c <= cols; c++) {
      const x = (c / cols - 0.5) * width;
      positions.push(x, 0, z);
    }
  }

  const stride = cols + 1;
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const idx = r * stride + c;
      if (c < cols) {
        lineIndices.push(idx, idx + 1);
      }
      if (r < rows) {
        lineIndices.push(idx, idx + stride);
      }
    }
  }

  return {
    positions: new Float32Array(positions),
    lineIndices: new Uint16Array(lineIndices),
    vertexCount: (cols + 1) * (rows + 1),
  };
}

function buildOctahedronWireframe() {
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
  for (const [a, b] of edges) {
    out.push(...v[a], ...v[b]);
  }
  return new Float32Array(out);
}

export function HeroWebGLCanvas() {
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

    const sheetProgram = createProgram(gl, SHEET_VERT, SHEET_FRAG);
    const shapeProgram = createProgram(gl, SHAPE_VERT, SHAPE_FRAG);
    if (!sheetProgram || !shapeProgram) return;

    const grid = buildGridMesh(36, 22, 11.5, 7.6);
    const gridPosBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, gridPosBuf);
    gl.bufferData(gl.ARRAY_BUFFER, grid.positions, gl.STATIC_DRAW);

    const gridIdxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gridIdxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, grid.lineIndices, gl.STATIC_DRAW);

    const octaVerts = buildOctahedronWireframe();
    const octaBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, octaBuf);
    gl.bufferData(gl.ARRAY_BUFFER, octaVerts, gl.STATIC_DRAW);

    const sheetAttrs = {
      aPos: gl.getAttribLocation(sheetProgram, "aPos"),
      uTime: gl.getUniformLocation(sheetProgram, "uTime"),
      uIntro: gl.getUniformLocation(sheetProgram, "uIntro"),
      uMouse: gl.getUniformLocation(sheetProgram, "uMouse"),
      uMvp: gl.getUniformLocation(sheetProgram, "uMvp"),
      uColorA: gl.getUniformLocation(sheetProgram, "uColorA"),
      uColorB: gl.getUniformLocation(sheetProgram, "uColorB"),
      uAlpha: gl.getUniformLocation(sheetProgram, "uAlpha"),
    };

    const shapeAttrs = {
      aPos: gl.getAttribLocation(shapeProgram, "aPos"),
      uMvp: gl.getUniformLocation(shapeProgram, "uMvp"),
      uColor: gl.getUniformLocation(shapeProgram, "uColor"),
      uAlpha: gl.getUniformLocation(shapeProgram, "uAlpha"),
    };

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isDark = document.documentElement.classList.contains("dark");
    let isInView = true;
    let isDocVisible = !document.hidden;
    let rafId = 0;

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl?.viewport(0, 0, w, h);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (prefersReduced) renderFrame(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const io = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    const onVisChange = () => {
      isDocVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisChange);

    const floatingShapes = [
      { x: -2.55, y: 0.85, z: -0.9, scale: 0.38, speed: 0.45, phase: 0.2 },
      { x: 2.45, y: 1.05, z: -1.15, scale: 0.46, speed: 0.38, phase: 2.1 },
      { x: 0.35, y: 1.42, z: -2.0, scale: 0.32, speed: 0.55, phase: 4.0 },
    ];

    const startTime = performance.now();

    const renderFrame = (now: number) => {
      if (!gl) return;
      const elapsedSec = (now - startTime) * 0.001;
      const introRaw = prefersReduced ? 1 : Math.min(elapsedSec / 1.15, 1);
      const intro = 1 - Math.pow(1 - introRaw, 3);

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      const aspect = canvas.width / Math.max(canvas.height, 1);
      const proj = mat4Perspective((46 * Math.PI) / 180, aspect, 0.1, 30);
      const camTranslate = mat4Translate(mouse.x * -0.18, -0.78 + mouse.y * 0.08, -5.2);
      const camPitch = mat4RotateX(0.36 + mouse.y * 0.03);
      const camYaw = mat4RotateY(mouse.x * 0.04);
      const view = mat4Multiply(camTranslate, mat4Multiply(camPitch, camYaw));
      const vp = mat4Multiply(proj, view);

      // 1. Rising undulating WebGL wireframe sheet + vertices
      gl.useProgram(sheetProgram);
      gl.bindBuffer(gl.ARRAY_BUFFER, gridPosBuf);
      gl.enableVertexAttribArray(sheetAttrs.aPos);
      gl.vertexAttribPointer(sheetAttrs.aPos, 3, gl.FLOAT, false, 0, 0);

      gl.uniform1f(sheetAttrs.uTime, prefersReduced ? 0.8 : elapsedSec);
      gl.uniform1f(sheetAttrs.uIntro, intro);
      gl.uniform2f(sheetAttrs.uMouse, mouse.x, mouse.y);
      gl.uniformMatrix4fv(sheetAttrs.uMvp, false, vp);

      if (isDark) {
        gl.uniform3f(sheetAttrs.uColorA, 0.06, 0.56, 0.74);
        gl.uniform3f(sheetAttrs.uColorB, 0.16, 0.86, 0.96);
        gl.uniform1f(sheetAttrs.uAlpha, 0.44);
      } else {
        gl.uniform3f(sheetAttrs.uColorA, 0.01, 0.25, 0.42);
        gl.uniform3f(sheetAttrs.uColorB, 0.02, 0.38, 0.56);
        gl.uniform1f(sheetAttrs.uAlpha, 0.68);
      }

      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gridIdxBuf);
      gl.drawElements(gl.LINES, grid.lineIndices.length, gl.UNSIGNED_SHORT, 0);

      // Subtle glowing lattice points along sheet intersections
      gl.uniform1f(sheetAttrs.uAlpha, isDark ? 0.72 : 0.86);
      gl.drawArrays(gl.POINTS, 0, grid.vertexCount);

      // 2. Floating low-poly 3D wireframe octahedrons rising with the sheet
      gl.useProgram(shapeProgram);
      gl.bindBuffer(gl.ARRAY_BUFFER, octaBuf);
      gl.enableVertexAttribArray(shapeAttrs.aPos);
      gl.vertexAttribPointer(shapeAttrs.aPos, 3, gl.FLOAT, false, 0, 0);

      if (isDark) {
        gl.uniform3f(shapeAttrs.uColor, 0.22, 0.88, 0.98);
        gl.uniform1f(shapeAttrs.uAlpha, 0.52 * intro);
      } else {
        gl.uniform3f(shapeAttrs.uColor, 0.01, 0.28, 0.46);
        gl.uniform1f(shapeAttrs.uAlpha, 0.78 * intro);
      }

      for (const s of floatingShapes) {
        const bob = Math.sin(elapsedSec * s.speed + s.phase) * 0.14;
        const riseY = -0.8 * (1 - intro);
        const model = mat4Multiply(
          mat4Translate(s.x, s.y + bob + riseY, s.z),
          mat4Multiply(
            mat4RotateY(elapsedSec * s.speed * 0.75 + s.phase),
            mat4Multiply(
              mat4RotateX(elapsedSec * s.speed * 0.45 + s.phase),
              mat4Scale(s.scale * (0.7 + 0.3 * intro))
            )
          )
        );
        const mvp = mat4Multiply(vp, model);
        gl.uniformMatrix4fv(shapeAttrs.uMvp, false, mvp);
        gl.drawArrays(gl.LINES, 0, octaVerts.length / 3);
      }
    };

    const tick = (now: number) => {
      if (isInView && isDocVisible) {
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
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisChange);
      themeObserver.disconnect();
      io.disconnect();
      gl?.deleteBuffer(gridPosBuf);
      gl?.deleteBuffer(gridIdxBuf);
      gl?.deleteBuffer(octaBuf);
      gl?.deleteProgram(sheetProgram);
      gl?.deleteProgram(shapeProgram);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-95"
    />
  );
}
