import * as THREE from "three";

/** Shape ids understood by the fragment shader. */
export const SHAPES = {
  roundRect: 0,
  circle: 1,
  hexagon: 2,
  arch: 3,
  pill: 4,
  diamond: 5,
} as const;
export type ShapeName = keyof typeof SHAPES;

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/*
 * Draws a video texture "object-fit: cover" into a plane and cuts the plane
 * into a shape with a signed-distance function, so edges stay crisp at any size.
 */
const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uMap;
  uniform float uAspect;     // plane width / height
  uniform float uTexAspect;  // video width / height
  uniform int   uShape;
  uniform float uRadius;
  uniform float uOpacity;
  uniform float uHover;
  uniform float uDim;
  uniform float uTime;
  uniform vec3  uRim;

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  float sdHexagon(vec2 p, float r) {
    const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
    p = abs(p.yx);
    p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
    p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
    return length(p) * sign(p.y);
  }

  float shapeSDF(vec2 p) {
    vec2 b = vec2(uAspect * 0.5, 0.5);
    if (uShape == 1) return length(p) - 0.5;
    if (uShape == 2) return sdHexagon(p, 0.43) - 0.02;
    if (uShape == 3) {
      float w = b.x;
      float cy = 0.5 - w;
      float circle = length(p - vec2(0.0, cy)) - w;
      float box = sdRoundBox(p - vec2(0.0, (cy - 0.5) * 0.5), vec2(w, (cy + 0.5) * 0.5), 0.0);
      float body = min(circle, box);
      // soften the bottom corners
      float bottom = sdRoundBox(p, b, uRadius);
      return p.y < cy ? max(body, bottom) : body;
    }
    if (uShape == 4) return sdRoundBox(p, b, min(b.x, b.y));
    if (uShape == 5) {
      float c = 0.70710678;
      vec2 q = mat2(c, -c, c, c) * p;
      return sdRoundBox(q, vec2(0.335), 0.06);
    }
    return sdRoundBox(p, b, uRadius);
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
    float d = shapeSDF(p);
    float aa = fwidth(d) * 1.2;
    float mask = 1.0 - smoothstep(-aa, aa, d);
    if (mask <= 0.001) discard;

    // cover-fit the video into the plane
    vec2 uv = vUv;
    float r = uAspect / uTexAspect;
    if (r > 1.0) uv.y = (uv.y - 0.5) / r + 0.5;
    else uv.x = (uv.x - 0.5) * r + 0.5;
    uv = (uv - 0.5) * (1.0 - 0.07 * uHover) + 0.5;

    vec3 col = texture2D(uMap, uv).rgb;

    // grade: gentle contrast, dim satellites until hovered
    col = mix(col, smoothstep(0.0, 1.0, col), 0.25);
    float dim = mix(uDim, 1.0, uHover);
    col *= dim;

    // inner vignette following the shape
    float inner = smoothstep(-0.22, 0.0, d);
    col *= 1.0 - inner * 0.45;

    // rim light: thin white edge that turns red on hover
    float rim = 1.0 - smoothstep(0.0, aa * 2.5, abs(d + aa * 1.5));
    vec3 rimCol = mix(vec3(1.0), uRim, uHover);
    col = mix(col, rimCol, rim * (0.22 + 0.6 * uHover));

    gl_FragColor = vec4(col, mask * uOpacity);
  }
`;

export function createShapeMaterial(shape: ShapeName, aspect: number, map: THREE.Texture) {
  return new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uMap: { value: map },
      uAspect: { value: aspect },
      uTexAspect: { value: 16 / 9 },
      uShape: { value: SHAPES[shape] },
      uRadius: { value: 0.06 },
      uOpacity: { value: 0 },
      uHover: { value: 0 },
      uDim: { value: 0.78 },
      uTime: { value: 0 },
      uRim: { value: new THREE.Color("#ffe600") },
    },
  });
}

/** Soft additive glow used behind the centre screen. */
export function createGlowMaterial(color = "#ffe600") {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: new THREE.Color(color) }, uStrength: { value: 0 } },
    vertexShader: vertex,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      uniform vec3 uColor;
      uniform float uStrength;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        float a = pow(max(0.0, 1.0 - d), 2.4) * uStrength;
        gl_FragColor = vec4(uColor * a, a);
      }
    `,
  });
}
