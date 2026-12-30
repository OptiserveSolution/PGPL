import { useEffect, useRef } from 'react';

export type SplashCursorQuality = 'low' | 'medium' | 'high';
export type SplashCursorTheme = 'dark' | 'light';

export interface SplashCursorProps {
  /** Hex color palette cycled through when `rainbow` is false. */
  colors?: string[];
  /** Cycles through full hue spectrum instead of `colors`. */
  rainbow?: boolean;
  /** How fast ink color shifts across strokes (0 keeps one solid color). */
  colorSpeed?: number;
  /** Width/scale multiplier for strokes and click splashes. */
  size?: number;
  /** Persistence multiplier for how long ink lingers before fading. */
  trail?: number;
  /** Density/opacity multiplier of injected ink. */
  intensity?: number;
  /** How strongly cursor velocity pushes the fluid simulation. */
  force?: number;
  /** Vorticity confinement strength (curling eddies). */
  swirl?: number;
  /** Fluid inertia multiplier after pointer stops moving. */
  momentum?: number;
  /** Depth normal shading strength (0 to 1). */
  shading?: number;
  /** Simulation grid resolution preset. */
  quality?: SplashCursorQuality;
  /** Emit a gentle splash burst on click / pointer down. */
  clickSplash?: boolean;
  /** Play a brief subtle intro stroke when mounted. */
  intro?: boolean;
  /** Visual blending mode tuned for dark or light page backgrounds. */
  theme?: SplashCursorTheme;
  /** Stacking order for the fixed full-viewport overlay canvas. */
  zIndex?: number;
  /** Overall canvas opacity cap (0 to 1) to keep typography legible. */
  opacity?: number;
  /** Only activate on fine-pointer desktop devices (prevents mobile scroll jank). */
  finePointerOnly?: boolean;
}

interface RGBColor {
  r: number;
  g: number;
  b: number;
}

interface DoubleFBO {
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  read: FBO;
  write: FBO;
  swap: () => void;
}

interface FBO {
  texture: WebGLTexture;
  fbo: WebGLFramebuffer;
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  attach: (id: number) => number;
}

interface ShaderProgram {
  program: WebGLProgram;
  uniforms: Record<string, WebGLUniformLocation | null>;
  bind: () => void;
}

const QUALITY_CONFIG: Record<
  SplashCursorQuality,
  { simRes: number; dyeRes: number; pressureIterations: number }
> = {
  low: { simRes: 64, dyeRes: 384, pressureIterations: 10 },
  medium: { simRes: 96, dyeRes: 640, pressureIterations: 14 },
  high: { simRes: 128, dyeRes: 896, pressureIterations: 18 },
};

const BASE_VERTEX_SHADER = `
  precision highp float;
  attribute vec2 aPosition;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform vec2 texelSize;

  void main () {
    vUv = aPosition * 0.5 + 0.5;
    vL = vUv - vec2(texelSize.x, 0.0);
    vR = vUv + vec2(texelSize.x, 0.0);
    vT = vUv + vec2(0.0, texelSize.y);
    vB = vUv - vec2(0.0, texelSize.y);
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const CLEAR_FRAGMENT_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  uniform sampler2D uTexture;
  uniform float value;

  void main () {
    gl_FragColor = value * texture2D(uTexture, vUv);
  }
`;

const SPLAT_FRAGMENT_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D uTarget;
  uniform float aspectRatio;
  uniform vec3 color;
  uniform vec2 point;
  uniform float radius;

  void main () {
    vec2 p = vUv - point.xy;
    p.x *= aspectRatio;
    vec3 splat = exp(-dot(p, p) / radius) * color;
    vec3 base = texture2D(uTarget, vUv).xyz;
    gl_FragColor = vec4(base + splat, 1.0);
  }
`;

const ADVECTION_FRAGMENT_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uSource;
  uniform vec2 texelSize;
  uniform float dt;
  uniform float dissipation;

  void main () {
    vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
    vec4 result = texture2D(uSource, coord);
    float decay = 1.0 + dissipation * dt;
    gl_FragColor = result / decay;
  }
`;

const DIVERGENCE_FRAGMENT_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uVelocity, vL).x;
    float R = texture2D(uVelocity, vR).x;
    float T = texture2D(uVelocity, vT).y;
    float B = texture2D(uVelocity, vB).y;

    vec2 C = texture2D(uVelocity, vUv).xy;
    if (vL.x < 0.0) { L = -C.x; }
    if (vR.x > 1.0) { R = -C.x; }
    if (vT.y > 1.0) { T = -C.y; }
    if (vB.y < 0.0) { B = -C.y; }

    float div = 0.5 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
  }
`;

const CURL_FRAGMENT_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uVelocity, vL).y;
    float R = texture2D(uVelocity, vR).y;
    float T = texture2D(uVelocity, vT).x;
    float B = texture2D(uVelocity, vB).x;
    float vorticity = R - L - T + B;
    gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
  }
`;

const VORTICITY_FRAGMENT_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uVelocity;
  uniform sampler2D uCurl;
  uniform float curl;
  uniform float dt;

  void main () {
    float L = texture2D(uCurl, vL).x;
    float R = texture2D(uCurl, vR).x;
    float T = texture2D(uCurl, vT).x;
    float B = texture2D(uCurl, vB).x;
    float C = texture2D(uCurl, vUv).x;

    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= curl * C;
    force.y *= -1.0;

    vec2 velocity = texture2D(uVelocity, vUv).xy;
    velocity += force * dt;
    velocity = min(max(velocity, -1000.0), 1000.0);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`;

const PRESSURE_FRAGMENT_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;

  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    float divergence = texture2D(uDivergence, vUv).x;
    float pressure = (L + R + B + T - divergence) * 0.25;
    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
  }
`;

const GRADIENT_SUBTRACT_FRAGMENT_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    vec2 velocity = texture2D(uVelocity, vUv).xy;
    velocity.xy -= vec2(R - L, T - B);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`;

const DISPLAY_FRAGMENT_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uTexture;
  uniform float uShading;
  uniform float uLightTheme;

  void main () {
    vec3 c = texture2D(uTexture, vUv).rgb;
    float mag = max(c.r, max(c.g, c.b));

    if (uShading > 0.001) {
      vec3 lc = texture2D(uTexture, vL).rgb;
      vec3 rc = texture2D(uTexture, vR).rgb;
      vec3 tc = texture2D(uTexture, vT).rgb;
      vec3 bc = texture2D(uTexture, vB).rgb;

      float dx = length(rc) - length(lc);
      float dy = length(tc) - length(bc);
      vec3 n = normalize(vec3(dx, dy, 0.028));
      vec3 l = vec3(0.0, 0.0, 1.0);
      float diffuse = clamp(dot(n, l) + 0.72, 0.7, 1.0);
      c *= mix(1.0, diffuse, uShading);
    }

    float a = clamp(pow(mag, 0.85), 0.0, 1.0);
    if (a < 0.004) {
      gl_FragColor = vec4(0.0);
      return;
    }

    if (uLightTheme > 0.5) {
      // Soft normalized ink for crisp readability over white/light editorial surfaces
      vec3 normalized = c / max(mag, 0.001);
      // Slight tone curve keeps emerald rich rather than pastel white
      vec3 ink = pow(clamp(normalized, 0.0, 1.0), vec3(1.12));
      gl_FragColor = vec4(ink * a, a);
    } else {
      gl_FragColor = vec4(c, a);
    }
  }
`;

function hexToRgb(hex: string): RGBColor {
  const cleaned = hex.trim().replace(/^#/, '');
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : cleaned;
  const parsed = Number.parseInt(full, 16);
  if (Number.isNaN(parsed) || full.length !== 6) {
    return { r: 0.063, g: 0.725, b: 0.506 }; // #10b981 fallback
  }
  return {
    r: ((parsed >> 16) & 255) / 255,
    g: ((parsed >> 8) & 255) / 255,
    b: (parsed & 255) / 255,
  };
}

function hsvToRgb(h: number, s: number, v: number): RGBColor {
  const i = Math.floor(h * 6);
  const f = h * 6 - i;
  const p = v * (1 - s);
  const q = v * (1 - f * s);
  const t = v * (1 - (1 - f) * s);
  switch (i % 6) {
    case 0:
      return { r: v, g: t, b: p };
    case 1:
      return { r: q, g: v, b: p };
    case 2:
      return { r: p, g: v, b: t };
    case 3:
      return { r: p, g: q, b: v };
    case 4:
      return { r: t, g: p, b: v };
    default:
      return { r: v, g: p, b: q };
  }
}

function lerpColor(a: RGBColor, b: RGBColor, t: number): RGBColor {
  return {
    r: a.r + (b.r - a.r) * t,
    g: a.g + (b.g - a.g) * t,
    b: a.b + (b.b - a.b) * t,
  };
}

function supportsRenderTargetFormat(
  gl: WebGLRenderingContext | WebGL2RenderingContext,
  internalFormat: number,
  format: number,
  type: number
): boolean {
  const texture = gl.createTexture();
  if (!texture) return false;
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, 4, 4, 0, format, type, null);

  const fbo = gl.createFramebuffer();
  if (!fbo) {
    gl.deleteTexture(texture);
    return false;
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
  const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);

  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(fbo);
  gl.deleteTexture(texture);
  return status === gl.FRAMEBUFFER_COMPLETE;
}

/**
 * Refined, GPU-accelerated WebGL fluid Splash Cursor modeled on React Bits'
 * Splash Cursor (`size=0.6`, `trail=0.55`, `colors=['#10b981']`), enhanced with:
 * - Premultiplied emerald ink tuning for crisp readability on light & dark surfaces
 * - Idle auto-sleep (zero GPU/CPU cost when cursor rests & trail fades)
 * - Live `prefers-reduced-motion` and tab visibility pausing
 * - Clean full WebGL resource disposal on unmount
 */
export function SplashCursor({
  colors = ['#10b981'],
  rainbow = false,
  colorSpeed = 0.85,
  size = 0.6,
  trail = 0.55,
  intensity = 0.72,
  force = 0.85,
  swirl = 2.6,
  momentum = 0.9,
  shading = 0.55,
  quality = 'medium',
  clickSplash = true,
  intro = false,
  theme = 'light',
  zIndex = 35,
  opacity = 0.45,
  finePointerOnly = true,
}: SplashCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const propsRef = useRef({
    colors,
    rainbow,
    colorSpeed,
    size,
    trail,
    intensity,
    force,
    swirl,
    momentum,
    shading,
    clickSplash,
    theme,
  });

  propsRef.current = {
    colors,
    rainbow,
    colorSpeed,
    size,
    trail,
    intensity,
    force,
    swirl,
    momentum,
    shading,
    clickSplash,
    theme,
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia?.('(pointer: fine)');

    const shouldRun = () => {
      if (reducedMotionQuery?.matches) return false;
      if (finePointerOnly && finePointerQuery && !finePointerQuery.matches) return false;
      return true;
    };

    let cleanupSim: (() => void) | null = null;

    const init = () => {
      cleanupSim?.();
      cleanupSim = null;

      if (!shouldRun()) {
        canvas.style.display = 'none';
        return;
      }
      canvas.style.display = 'block';

      const glParams: WebGLContextAttributes = {
        alpha: true,
        depth: false,
        stencil: false,
        antialias: false,
        preserveDrawingBuffer: false,
      };

      const isWebGL2 = Boolean(canvas.getContext('webgl2', glParams));
      const gl = (canvas.getContext('webgl2', glParams) ||
        canvas.getContext('webgl', glParams) ||
        canvas.getContext('experimental-webgl', glParams)) as
        | WebGL2RenderingContext
        | WebGLRenderingContext
        | null;

      if (!gl) {
        canvas.style.display = 'none';
        return;
      }

      const extLinearFiltering = isWebGL2
        ? (gl as WebGL2RenderingContext).getExtension('OES_texture_float_linear')
        : gl.getExtension('OES_texture_half_float_linear');
      const halfFloatExt = isWebGL2
        ? null
        : gl.getExtension('OES_texture_half_float');
      if (isWebGL2) {
        (gl as WebGL2RenderingContext).getExtension('EXT_color_buffer_float');
      }

      const halfFloatType = isWebGL2
        ? (gl as WebGL2RenderingContext).HALF_FLOAT
        : halfFloatExt?.HALF_FLOAT_OES ?? gl.UNSIGNED_BYTE;

      const gl2 = isWebGL2 ? (gl as WebGL2RenderingContext) : null;
      const rgbaFormat =
        gl2 && supportsRenderTargetFormat(gl2, gl2.RGBA16F, gl2.RGBA, halfFloatType)
          ? { internalFormat: gl2.RGBA16F, format: gl2.RGBA }
          : { internalFormat: gl.RGBA, format: gl.RGBA };
      const rgFormat =
        gl2 && supportsRenderTargetFormat(gl2, gl2.RG16F, gl2.RG, halfFloatType)
          ? { internalFormat: gl2.RG16F, format: gl2.RG }
          : rgbaFormat;
      const rFormat =
        gl2 && supportsRenderTargetFormat(gl2, gl2.R16F, gl2.RED, halfFloatType)
          ? { internalFormat: gl2.R16F, format: gl2.RED }
          : rgbaFormat;

      const filterParam = extLinearFiltering ? gl.LINEAR : gl.NEAREST;

      const compileShader = (type: number, source: string): WebGLShader | null => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const shaders: WebGLShader[] = [];
      const programs: WebGLProgram[] = [];
      const textures: WebGLTexture[] = [];
      const framebuffers: WebGLFramebuffer[] = [];

      const createProgram = (fragmentSource: string): ShaderProgram | null => {
        const vs = compileShader(gl.VERTEX_SHADER, BASE_VERTEX_SHADER);
        const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
        if (!vs || !fs) {
          if (vs) gl.deleteShader(vs);
          if (fs) gl.deleteShader(fs);
          return null;
        }
        shaders.push(vs, fs);

        const program = gl.createProgram();
        if (!program) return null;
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.bindAttribLocation(program, 0, 'aPosition');
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.deleteProgram(program);
          return null;
        }
        programs.push(program);

        const uniforms: Record<string, WebGLUniformLocation | null> = {};
        const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
        for (let i = 0; i < count; i++) {
          const info = gl.getActiveUniform(program, i);
          if (info) {
            uniforms[info.name] = gl.getUniformLocation(program, info.name);
          }
        }

        return {
          program,
          uniforms,
          bind: () => gl.useProgram(program),
        };
      };

      const clearProgram = createProgram(CLEAR_FRAGMENT_SHADER);
      const splatProgram = createProgram(SPLAT_FRAGMENT_SHADER);
      const advectionProgram = createProgram(ADVECTION_FRAGMENT_SHADER);
      const divergenceProgram = createProgram(DIVERGENCE_FRAGMENT_SHADER);
      const curlProgram = createProgram(CURL_FRAGMENT_SHADER);
      const vorticityProgram = createProgram(VORTICITY_FRAGMENT_SHADER);
      const pressureProgram = createProgram(PRESSURE_FRAGMENT_SHADER);
      const gradSubtractProgram = createProgram(GRADIENT_SUBTRACT_FRAGMENT_SHADER);
      const displayProgram = createProgram(DISPLAY_FRAGMENT_SHADER);

      if (
        !clearProgram ||
        !splatProgram ||
        !advectionProgram ||
        !divergenceProgram ||
        !curlProgram ||
        !vorticityProgram ||
        !pressureProgram ||
        !gradSubtractProgram ||
        !displayProgram
      ) {
        canvas.style.display = 'none';
        return;
      }

      const vertexBuffer = gl.createBuffer();
      const indexBuffer = gl.createBuffer();
      if (!vertexBuffer || !indexBuffer) {
        canvas.style.display = 'none';
        return;
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]),
        gl.STATIC_DRAW
      );
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.enableVertexAttribArray(0);

      const blit = (target: FBO | null) => {
        if (target === null) {
          gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        } else {
          gl.viewport(0, 0, target.width, target.height);
          gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
        }
        gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
      };

      const createFBO = (
        w: number,
        h: number,
        internalFormat: number,
        format: number,
        type: number,
        param: number
      ): FBO => {
        gl.activeTexture(gl.TEXTURE0);
        const texture = gl.createTexture()!;
        textures.push(texture);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, param);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, param);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);

        const fbo = gl.createFramebuffer()!;
        framebuffers.push(fbo);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
        gl.viewport(0, 0, w, h);
        gl.clear(gl.COLOR_BUFFER_BIT);

        return {
          texture,
          fbo,
          width: w,
          height: h,
          texelSizeX: 1.0 / w,
          texelSizeY: 1.0 / h,
          attach(id: number) {
            gl.activeTexture(gl.TEXTURE0 + id);
            gl.bindTexture(gl.TEXTURE_2D, texture);
            return id;
          },
        };
      };

      const createDoubleFBO = (
        w: number,
        h: number,
        internalFormat: number,
        format: number,
        type: number,
        param: number
      ): DoubleFBO => {
        let fbo1 = createFBO(w, h, internalFormat, format, type, param);
        let fbo2 = createFBO(w, h, internalFormat, format, type, param);
        return {
          width: w,
          height: h,
          texelSizeX: fbo1.texelSizeX,
          texelSizeY: fbo1.texelSizeY,
          get read() {
            return fbo1;
          },
          set read(v) {
            fbo1 = v;
          },
          get write() {
            return fbo2;
          },
          set write(v) {
            fbo2 = v;
          },
          swap() {
            const temp = fbo1;
            fbo1 = fbo2;
            fbo2 = temp;
          },
        };
      };

      const getResolution = (baseRes: number) => {
        let aspectRatio = gl.drawingBufferWidth / Math.max(gl.drawingBufferHeight, 1);
        if (aspectRatio < 1) aspectRatio = 1.0 / aspectRatio;
        const min = Math.round(baseRes);
        const max = Math.round(baseRes * aspectRatio);
        return gl.drawingBufferWidth > gl.drawingBufferHeight
          ? { width: max, height: min }
          : { width: min, height: max };
      };

      const resizeCanvas = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = Math.max(1, Math.floor(window.innerWidth * dpr));
        const h = Math.max(1, Math.floor(window.innerHeight * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          return true;
        }
        return false;
      };

      resizeCanvas();
      const q = QUALITY_CONFIG[quality];
      const simRes = getResolution(q.simRes);
      const dyeRes = getResolution(q.dyeRes);

      const dye = createDoubleFBO(
        dyeRes.width,
        dyeRes.height,
        rgbaFormat.internalFormat,
        rgbaFormat.format,
        halfFloatType,
        filterParam
      );
      const velocity = createDoubleFBO(
        simRes.width,
        simRes.height,
        rgFormat.internalFormat,
        rgFormat.format,
        halfFloatType,
        filterParam
      );
      const divergence = createFBO(
        simRes.width,
        simRes.height,
        rFormat.internalFormat,
        rFormat.format,
        halfFloatType,
        gl.NEAREST
      );
      const curl = createFBO(
        simRes.width,
        simRes.height,
        rFormat.internalFormat,
        rFormat.format,
        halfFloatType,
        gl.NEAREST
      );
      const pressure = createDoubleFBO(
        simRes.width,
        simRes.height,
        rFormat.internalFormat,
        rFormat.format,
        halfFloatType,
        gl.NEAREST
      );

      let colorPhase = 0;
      const sampleColor = (advance = 0): RGBColor => {
        const p = propsRef.current;
        colorPhase = (colorPhase + advance * p.colorSpeed) % 1;
        if (p.rainbow) {
          return hsvToRgb(colorPhase, 0.72, 0.9);
        }
        const palette = p.colors.length > 0 ? p.colors : ['#10b981'];
        if (palette.length === 1) {
          return hexToRgb(palette[0]);
        }
        const scaled = colorPhase * palette.length;
        const idx = Math.floor(scaled) % palette.length;
        const nextIdx = (idx + 1) % palette.length;
        return lerpColor(hexToRgb(palette[idx]), hexToRgb(palette[nextIdx]), scaled - Math.floor(scaled));
      };

      const splat = (
        x: number,
        y: number,
        dx: number,
        dy: number,
        color: RGBColor,
        radiusScale = 1
      ) => {
        const p = propsRef.current;
        const aspect = canvas.width / Math.max(canvas.height, 1);
        let radius = 0.00075 * p.size * radiusScale;
        if (aspect > 1) radius *= aspect;

        splatProgram.bind();
        gl.uniform1i(splatProgram.uniforms.uTarget, velocity.read.attach(0));
        gl.uniform1f(splatProgram.uniforms.aspectRatio, aspect);
        gl.uniform2f(splatProgram.uniforms.point, x, y);
        gl.uniform3f(splatProgram.uniforms.color, dx, dy, 0.0);
        gl.uniform1f(splatProgram.uniforms.radius, radius);
        blit(velocity.write);
        velocity.swap();

        gl.uniform1i(splatProgram.uniforms.uTarget, dye.read.attach(0));
        gl.uniform3f(
          splatProgram.uniforms.color,
          color.r * p.intensity,
          color.g * p.intensity,
          color.b * p.intensity
        );
        blit(dye.write);
        dye.swap();
      };

      let lastX = -1;
      let lastY = -1;
      let lastTime = performance.now();
      let lastActivityTime = 0;
      let rafId = 0;
      let isLost = false;
      let isDisposed = false;

      const stepSimulation = (dt: number) => {
        const p = propsRef.current;
        // Convert trail multiplier (0.55 = crisp, fast fade; higher = longer linger)
        const dyeDissipation = 4.6 / Math.max(0.12, p.trail);
        const velocityDissipation = 2.6 / Math.max(0.2, p.momentum);
        const curlStrength = p.swirl * 9.5;

        gl.disable(gl.BLEND);

        curlProgram.bind();
        gl.uniform2f(curlProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(curlProgram.uniforms.uVelocity, velocity.read.attach(0));
        blit(curl);

        vorticityProgram.bind();
        gl.uniform2f(vorticityProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(vorticityProgram.uniforms.uVelocity, velocity.read.attach(0));
        gl.uniform1i(vorticityProgram.uniforms.uCurl, curl.attach(1));
        gl.uniform1f(vorticityProgram.uniforms.curl, curlStrength);
        gl.uniform1f(vorticityProgram.uniforms.dt, dt);
        blit(velocity.write);
        velocity.swap();

        divergenceProgram.bind();
        gl.uniform2f(
          divergenceProgram.uniforms.texelSize,
          velocity.texelSizeX,
          velocity.texelSizeY
        );
        gl.uniform1i(divergenceProgram.uniforms.uVelocity, velocity.read.attach(0));
        blit(divergence);

        clearProgram.bind();
        gl.uniform1i(clearProgram.uniforms.uTexture, pressure.read.attach(0));
        gl.uniform1f(clearProgram.uniforms.value, 0.8);
        blit(pressure.write);
        pressure.swap();

        pressureProgram.bind();
        gl.uniform2f(pressureProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(pressureProgram.uniforms.uDivergence, divergence.attach(0));
        for (let i = 0; i < q.pressureIterations; i++) {
          gl.uniform1i(pressureProgram.uniforms.uPressure, pressure.read.attach(1));
          blit(pressure.write);
          pressure.swap();
        }

        gradSubtractProgram.bind();
        gl.uniform2f(
          gradSubtractProgram.uniforms.texelSize,
          velocity.texelSizeX,
          velocity.texelSizeY
        );
        gl.uniform1i(gradSubtractProgram.uniforms.uPressure, pressure.read.attach(0));
        gl.uniform1i(gradSubtractProgram.uniforms.uVelocity, velocity.read.attach(1));
        blit(velocity.write);
        velocity.swap();

        advectionProgram.bind();
        gl.uniform2f(
          advectionProgram.uniforms.texelSize,
          velocity.texelSizeX,
          velocity.texelSizeY
        );
        const velocityId = velocity.read.attach(0);
        gl.uniform1i(advectionProgram.uniforms.uVelocity, velocityId);
        gl.uniform1i(advectionProgram.uniforms.uSource, velocityId);
        gl.uniform1f(advectionProgram.uniforms.dt, dt);
        gl.uniform1f(advectionProgram.uniforms.dissipation, velocityDissipation);
        blit(velocity.write);
        velocity.swap();

        gl.uniform2f(advectionProgram.uniforms.texelSize, dye.texelSizeX, dye.texelSizeY);
        gl.uniform1i(advectionProgram.uniforms.uVelocity, velocity.read.attach(0));
        gl.uniform1i(advectionProgram.uniforms.uSource, dye.read.attach(1));
        gl.uniform1f(advectionProgram.uniforms.dissipation, dyeDissipation);
        blit(dye.write);
        dye.swap();
      };

      const render = () => {
        const p = propsRef.current;
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

        displayProgram.bind();
        gl.uniform2f(
          displayProgram.uniforms.texelSize,
          1.0 / Math.max(gl.drawingBufferWidth, 1),
          1.0 / Math.max(gl.drawingBufferHeight, 1)
        );
        gl.uniform1i(displayProgram.uniforms.uTexture, dye.read.attach(0));
        gl.uniform1f(displayProgram.uniforms.uShading, p.shading);
        gl.uniform1f(displayProgram.uniforms.uLightTheme, p.theme === 'light' ? 1.0 : 0.0);
        blit(null);
      };

      const getIdleTimeoutMs = () => {
        // Sleep once trail has fully decayed so resting pages cost 0% GPU/CPU
        return Math.max(1800, propsRef.current.trail * 3800);
      };

      const frame = (now: number) => {
        rafId = 0;
        if (isDisposed || isLost || document.hidden) return;

        const dt = Math.min((now - lastTime) / 1000, 0.033);
        lastTime = now;

        resizeCanvas();
        stepSimulation(dt);
        render();

        if (now - lastActivityTime < getIdleTimeoutMs()) {
          rafId = window.requestAnimationFrame(frame);
        } else {
          // Clear residual sub-threshold pixels cleanly before sleeping
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
        }
      };

      const wake = () => {
        lastActivityTime = performance.now();
        if (!rafId && !isDisposed && !isLost && !document.hidden) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(frame);
        }
      };

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch' && finePointerOnly) return;
        const rectW = Math.max(window.innerWidth, 1);
        const rectH = Math.max(window.innerHeight, 1);
        const x = event.clientX / rectW;
        const y = 1.0 - event.clientY / rectH;

        if (lastX < 0 || lastY < 0) {
          lastX = x;
          lastY = y;
          return;
        }

        const rawDx = x - lastX;
        const rawDy = y - lastY;
        lastX = x;
        lastY = y;

        const dist = Math.hypot(rawDx, rawDy);
        if (dist < 0.0008) return;

        const forceScale = 5200 * propsRef.current.force;
        const dx = Math.max(-220, Math.min(220, rawDx * forceScale));
        const dy = Math.max(-220, Math.min(220, rawDy * forceScale));
        const color = sampleColor(Math.min(dist * 0.45, 0.08));
        splat(x, y, dx, dy, color, 1);
        wake();
      };

      const handlePointerDown = (event: PointerEvent) => {
        if (!propsRef.current.clickSplash) return;
        if (event.pointerType === 'touch' && finePointerOnly) return;

        const x = event.clientX / Math.max(window.innerWidth, 1);
        const y = 1.0 - event.clientY / Math.max(window.innerHeight, 1);
        const color = sampleColor(0.18);
        const angle = Math.random() * Math.PI * 2;
        const burst = 115 * propsRef.current.force;

        splat(x, y, Math.cos(angle) * burst, Math.sin(angle) * burst, color, 1.25);
        wake();
      };

      const handlePointerLeave = () => {
        lastX = -1;
        lastY = -1;
      };

      const handleResize = () => {
        resizeCanvas();
        if (rafId) return;
        render();
      };

      const handleVisibilityChange = () => {
        if (document.hidden && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      const handleContextLost = (event: Event) => {
        event.preventDefault();
        isLost = true;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      const handleContextRestored = () => {
        isLost = false;
        init();
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerdown', handlePointerDown, { passive: true });
      window.addEventListener('resize', handleResize, { passive: true });
      document.addEventListener('pointerleave', handlePointerLeave);
      document.addEventListener('visibilitychange', handleVisibilityChange);
      canvas.addEventListener('webglcontextlost', handleContextLost);
      canvas.addEventListener('webglcontextrestored', handleContextRestored);

      if (intro) {
        const c = sampleColor(0);
        splat(0.45, 0.52, 160, 42, c, 1.4);
        wake();
      }

      cleanupSim = () => {
        isDisposed = true;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerdown', handlePointerDown);
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('pointerleave', handlePointerLeave);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        canvas.removeEventListener('webglcontextlost', handleContextLost);
        canvas.removeEventListener('webglcontextrestored', handleContextRestored);

        if (!isLost) {
          for (const t of textures) gl.deleteTexture(t);
          for (const f of framebuffers) gl.deleteFramebuffer(f);
          for (const p of programs) gl.deleteProgram(p);
          for (const s of shaders) gl.deleteShader(s);
          gl.deleteBuffer(vertexBuffer);
          gl.deleteBuffer(indexBuffer);
        }
      };
    };

    const handleEnvChange = () => init();
    init();

    reducedMotionQuery?.addEventListener('change', handleEnvChange);
    finePointerQuery?.addEventListener('change', handleEnvChange);

    return () => {
      reducedMotionQuery?.removeEventListener('change', handleEnvChange);
      finePointerQuery?.removeEventListener('change', handleEnvChange);
      cleanupSim?.();
    };
  }, [quality, intro, finePointerOnly]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none select-none"
      style={{ zIndex, opacity }}
    />
  );
}
