import {RefObject, useEffect, useRef, useState} from 'react';

interface WaterCanvasProps {
  interactionRef: RefObject<HTMLElement | null>;
}

const MAX_RIPPLES = 10;
const RIPPLE_LIFETIME_SEC = 4.0;
const AUTO_DROP_INTERVAL_MS = 4000;
const RENDER_SCALE = 0.75;
const MAX_DPR = 1.5;

const VERTEX_SHADER_SOURCE = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_SOURCE = `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec4 uRipples[${MAX_RIPPLES}];

  // Very gentle overlapping sine waves (calm lake surface, not sea waves)
  float ambientWaves(vec2 p, float t) {
    float h = 0.0;
    h += sin(dot(p, vec2(0.943, 0.332)) * 4.6 + t * 0.52) * 0.011;
    h += sin(dot(p, vec2(-0.606, 0.795)) * 6.2 - t * 0.41) * 0.0085;
    h += sin(dot(p, vec2(0.270, -0.963)) * 8.4 + t * 0.64) * 0.0055;
    h += sin(dot(p, vec2(-0.916, -0.400)) * 10.6 + t * 0.47) * 0.004;
    h += sin(dot(p, vec2(0.721, 0.693)) * 13.8 - t * 0.73) * 0.0028;
    h += sin(dot(p, vec2(-0.301, 0.954)) * 3.2 + t * 0.31) * 0.010;
    return h;
  }

  // Circular expanding droplets fading out gently over 4 seconds
  float rippleHeight(vec2 uv, float aspect, float t) {
    float h = 0.0;
    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec4 r = uRipples[i];
      if (r.w <= 0.001) continue;

      float age = t - r.z;
      if (age < 0.0 || age > ${RIPPLE_LIFETIME_SEC.toFixed(1)}) continue;

      vec2 diff = (uv - r.xy) * vec2(aspect, 1.0);
      float d = length(diff);

      float progress = age / ${RIPPLE_LIFETIME_SEC.toFixed(1)};
      float fade = pow(1.0 - progress, 1.55) * smoothstep(0.0, 0.14, age);

      // Primary expanding ring
      float front1 = age * 0.18;
      float env1 = exp(-pow((d - front1) * 14.5, 2.0));
      float wave1 = sin((d - front1) * 52.0) * env1;

      // Subtle trailing ring for natural surface tension feel
      float front2 = max(0.0, age - 0.24) * 0.16;
      float env2 = exp(-pow((d - front2) * 17.0, 2.0)) * smoothstep(0.24, 0.48, age);
      float wave2 = sin((d - front2) * 46.0) * env2 * 0.45;

      h += (wave1 + wave2) * fade * r.w * 0.036;
    }
    return h;
  }

  float totalHeight(vec2 uv, float aspect, float t) {
    vec2 p = uv * vec2(aspect, 1.0);
    return ambientWaves(p, t) + rippleHeight(uv, aspect, t);
  }

  // Slow-moving underwater caustics lattice
  float causticsPattern(vec2 p, float t) {
    vec2 q = p * 4.4;
    vec2 i = q;
    float c = 0.0;

    float t1 = t * 0.22;
    i = q + vec2(
      sin(q.y * 1.15 + t1) + cos(q.x * 0.85 - t1 * 0.8),
      cos(q.x * 1.10 - t1 * 0.9) + sin(q.y * 0.92 + t1 * 1.1)
    ) * 0.65;
    float layer1 = abs(sin(i.x + sin(i.y + t1 * 0.7)) * cos(i.y + cos(i.x - t1 * 0.6)));

    float t2 = t * 0.18 + 2.4;
    vec2 r = mat2(0.8, -0.6, 0.6, 0.8) * (p * 5.6);
    vec2 j = r + vec2(
      cos(r.y * 1.05 - t2) + sin(r.x * 0.95 + t2 * 0.7),
      sin(r.x * 1.20 + t2 * 0.85) - cos(r.y * 0.88 - t2)
    ) * 0.58;
    float layer2 = abs(sin(j.x + cos(j.y - t2 * 0.5)) * cos(j.y + sin(j.x + t2 * 0.65)));

    c = pow(clamp(1.0 - min(layer1, layer2), 0.0, 1.0), 4.2);
    return c;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    float t = uTime;

    // Finite-difference surface normal
    float eps = 0.0032;
    float hL = totalHeight(uv - vec2(eps, 0.0), aspect, t);
    float hR = totalHeight(uv + vec2(eps, 0.0), aspect, t);
    float hD = totalHeight(uv - vec2(0.0, eps), aspect, t);
    float hU = totalHeight(uv + vec2(0.0, eps), aspect, t);

    vec3 normal = normalize(vec3((hL - hR) * 19.0, (hD - hU) * 19.0, 1.0));

    // Refract gradient coordinate softly using surface normal
    vec2 refrUv = clamp(uv + normal.xy * 0.028, 0.0, 1.0);
    float g = smoothstep(0.0, 1.0, refrUv.y);

    // Requested gradient: #3385B8 at bottom -> soft mid blue -> #E0F5FC at top
    vec3 bottomColor = vec3(0.2000, 0.5216, 0.7216); // #3385B8
    vec3 midColor = vec3(0.5569, 0.8039, 0.9176);    // luminous serene bridge
    vec3 topColor = vec3(0.8784, 0.9608, 0.9882);    // #E0F5FC

    vec3 baseColor = mix(bottomColor, midColor, smoothstep(0.0, 0.58, g));
    baseColor = mix(baseColor, topColor, smoothstep(0.45, 1.0, g));

    // Subtle refraction tint variation
    baseColor += vec3(0.04, 0.06, 0.08) * normal.y;

    // Soft underwater caustics (stronger gently in deeper lower region)
    vec2 causticUv = refrUv * vec2(aspect, 1.0) + normal.xy * 0.04;
    float caustic = causticsPattern(causticUv, t);
    float causticMask = mix(1.0, 0.35, g);
    vec3 causticColor = vec3(0.91, 0.98, 1.0);
    baseColor = mix(baseColor, causticColor, caustic * 0.14 * causticMask);

    // Delicate specular sunlight glints
    vec3 lightDir = normalize(vec3(-0.30, 0.58, 0.76));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfVec = normalize(lightDir + viewDir);
    float ndh = max(dot(normal, halfVec), 0.0);

    float specTight = pow(ndh, 72.0) * 0.40;
    float specSoft = pow(ndh, 18.0) * 0.11;
    vec3 specColor = vec3(0.97, 0.995, 1.0);

    vec3 color = baseColor + specColor * (specTight + specSoft);

    // Subtle fresnel luminosity on top edge for seamless sky-mist blend
    float topMist = smoothstep(0.84, 1.0, uv.y);
    color = mix(color, topColor, topMist * 0.35);

    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function WaterCanvas({interactionRef}: WaterCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = interactionRef.current;
    if (!canvas || !container) return;

    const gl =
      canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      }) ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
    if (!vertexShader || !fragmentShader) {
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setWebglFailed(true);
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setWebglFailed(true);
      return;
    }

    gl.useProgram(program);

    // Fullscreen quad (2 triangles)
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const aPosition = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'uTime');
    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uRipples = gl.getUniformLocation(program, 'uRipples[0]');

    // Flat Float32Array storing MAX_RIPPLES * 4 floats (x, y, startTime, strength)
    const rippleData = new Float32Array(MAX_RIPPLES * 4);
    let nextRippleIdx = 0;

    let simTime = 0;
    let lastTimestamp = performance.now();
    let rafId: number | null = null;
    let isVisible = true;
    let isPageHidden = document.hidden;
    let lastPointerSpawn = 0;
    let lastPointerX = -1;
    let lastPointerY = -1;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    const addRipple = (normX: number, normY: number, strength = 0.85) => {
      const base = nextRippleIdx * 4;
      rippleData[base] = normX;
      rippleData[base + 1] = normY;
      rippleData[base + 2] = simTime;
      rippleData[base + 3] = strength;
      nextRippleIdx = (nextRippleIdx + 1) % MAX_RIPPLES;
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const width = Math.max(1, Math.round(rect.width * dpr * RENDER_SCALE));
      const height = Math.max(1, Math.round(rect.height * dpr * RENDER_SCALE));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const drawFrame = () => {
      gl.uniform1f(uTime, simTime);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform4fv(uRipples, rippleData);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const loop = (now: number) => {
      if (!isVisible || isPageHidden || reducedMotion) {
        rafId = null;
        return;
      }
      const delta = Math.min((now - lastTimestamp) / 1000, 0.1);
      lastTimestamp = now;
      simTime += delta;
      drawFrame();
      rafId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (reducedMotion || !isVisible || isPageHidden || rafId !== null) return;
      lastTimestamp = performance.now();
      rafId = window.requestAnimationFrame(loop);
    };

    // Initial sizing & frame
    resize();
    // Seed one subtle calm droplet so the surface breathes immediately
    if (!reducedMotion) {
      addRipple(0.68, 0.42, 0.65);
    }
    drawFrame();

    // Auto-drop every ~2 seconds at random gentle location
    let dropTimer: number | null = null;
    const startAutoDrops = () => {
      if (reducedMotion || dropTimer !== null) return;
      dropTimer = window.setInterval(() => {
        if (!isVisible || isPageHidden || reducedMotion) return;
        const rx = 0.08 + Math.random() * 0.84;
        const ry = 0.10 + Math.random() * 0.80;
        addRipple(rx, ry, 0.55 + Math.random() * 0.3);
      }, AUTO_DROP_INTERVAL_MS);
    };

    const stopAutoDrops = () => {
      if (dropTimer !== null) {
        window.clearInterval(dropTimer);
        dropTimer = null;
      }
    };

    // Pointer & touch handlers attached to the full Hero section
    const spawnAtClient = (clientX: number, clientY: number, strength: number, force = false) => {
      if (reducedMotion || !isVisible) return;
      const now = performance.now();
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = (clientX - rect.left) / rect.width;
      const ny = 1.0 - (clientY - rect.top) / rect.height;
      if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;

      if (!force) {
        const dx = nx - lastPointerX;
        const dy = ny - lastPointerY;
        const dist = Math.hypot(dx, dy);
        if (now - lastPointerSpawn < 180 && dist < 0.06) return;
      }

      lastPointerSpawn = now;
      lastPointerX = nx;
      lastPointerY = ny;
      addRipple(nx, ny, strength);
    };

    const handlePointerMove = (e: PointerEvent) => {
      spawnAtClient(e.clientX, e.clientY, 0.62, false);
    };

    const handlePointerDown = (e: PointerEvent) => {
      spawnAtClient(e.clientX, e.clientY, 0.95, true);
    };

    const handleResize = () => {
      resize();
      if (reducedMotion) {
        drawFrame();
      }
    };

    const handleVisibilityChange = () => {
      isPageHidden = document.hidden;
      if (isPageHidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleMotionPreference = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stopLoop();
        stopAutoDrops();
        drawFrame();
      } else {
        startAutoDrops();
        startLoop();
      }
    };

    // Pause rendering when Hero scrolls out of view
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      {threshold: 0.01},
    );
    observer.observe(container);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      stopLoop();
      stopAutoDrops();
      setWebglFailed(true);
    };

    canvas.addEventListener('webglcontextlost', handleContextLost, false);
    container.addEventListener('pointermove', handlePointerMove, {passive: true});
    container.addEventListener('pointerdown', handlePointerDown, {passive: true});
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionPreference);

    startAutoDrops();
    startLoop();

    return () => {
      stopLoop();
      stopAutoDrops();
      observer.disconnect();
      canvas.removeEventListener('webglcontextlost', handleContextLost, false);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionPreference);

      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, [interactionRef]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{
        background: 'linear-gradient(to top, #3385B8 0%, #8ECDE9 56%, #E0F5FC 100%)',
      }}
    >
      {!webglFailed && (
        <canvas
          ref={canvasRef}
          className="block w-full h-full"
        />
      )}
    </div>
  );
}
