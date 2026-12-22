import React, { useEffect, useRef, useState } from "react";

type ContourPoint = [number, number, number];
type Contour = ContourPoint[];

interface GlyphDef {
  w: number;
  p: Contour[];
  h?: Contour[];
}

const S = 0.2;
const H = 0.19;
const M1 = 0.415;
const M2 = 0.585;
const R = 0.028;

const round = (
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  a: number,
  b = a,
  c = b,
  d = a
): Contour => [
  [x0, y0, a],
  [x1, y0, b],
  [x1, y1, c],
  [x0, y1, d],
];

const SIX: GlyphDef = {
  w: 1.0,
  p: [
    [
      [0, 0, 0.34],
      [0.96, 0, R],
      [0.96, H, R],
      [S, H, 0.15],
      [S, 0.375, R],
      [1, 0.375, 0.27],
      [1, 1, 0.31],
      [0, 1, 0.34],
    ],
  ],
  h: [round(S, 0.56, 1 - S, 1 - H, 0.04, 0.1, 0.12, 0.14)],
};

const GLYPHS: Record<string, GlyphDef> = {
  A: {
    w: 1.26,
    p: [
      [
        [0, 1, R],
        [0.48, 0, 0.13],
        [0.78, 0, 0.13],
        [1.26, 1, R],
        [1.036, 1, R],
        [0.926, 0.77, 0.05],
        [0.334, 0.77, 0.05],
        [0.224, 1, R],
      ],
    ],
    h: [
      [
        [0.63, 0.155, 0.03],
        [0.844, 0.6, 0.02],
        [0.416, 0.6, 0.02],
      ],
    ],
  },
  B: {
    w: 1.06,
    p: [
      round(0, 0, 0.99, 0.57, 0.05, 0.24, 0.25, 0),
      round(0, 0.43, 1.06, 1, 0, 0.25, 0.27, 0.05),
    ],
    h: [
      round(S, H, 0.8, M1, 0.025, 0.1, 0.1, 0.025),
      round(S, M2, 0.86, 1 - H, 0.025, 0.105, 0.105, 0.025),
    ],
  },
  E: {
    w: 0.92,
    p: [
      [
        [0, 0, 0.13],
        [0.92, 0, R],
        [0.92, H, R],
        [S, H, 0.03],
        [S, M1, 0.03],
        [0.86, M1, R],
        [0.86, M2, R],
        [S, M2, 0.03],
        [S, 1 - H, 0.03],
        [0.92, 1 - H, R],
        [0.92, 1, R],
        [0, 1, 0.13],
      ],
    ],
  },
  N: {
    w: 1.08,
    p: [
      [
        [0, 1, R],
        [0, 0, 0.1],
        [0.3, 0, 0.11],
        [0.88, 0.8, 0.02],
        [0.88, 0, R],
        [1.08, 0, R],
        [1.08, 1, 0.1],
        [0.78, 1, 0.11],
        [0.2, 0.2, 0.02],
        [0.2, 1, R],
      ],
    ],
  },
  O: {
    w: 1.16,
    p: [round(0, 0, 1.16, 1, 0.36)],
    h: [round(S, H, 1.16 - S, 1 - H, 0.17)],
  },
  T: {
    w: 1.04,
    p: [
      [
        [0, 0, R],
        [1.04, 0, R],
        [1.04, H, R],
        [0.62, H, 0.03],
        [0.62, 1, R],
        [0.42, 1, R],
        [0.42, H, 0.03],
        [0, H, R],
      ],
    ],
  },
  V: {
    w: 1.24,
    p: [
      [
        [0, 0, R],
        [0.224, 0, R],
        [0.62, 0.842, 0.03],
        [1.016, 0, R],
        [1.24, 0, R],
        [0.77, 1, 0.13],
        [0.47, 1, 0.13],
      ],
    ],
  },
  "0": {
    w: 1.0,
    p: [round(0, 0, 1, 1, 0.34)],
    h: [round(S, H, 1 - S, 1 - H, 0.155)],
  },
  "1": {
    w: 0.5,
    p: [
      [
        [0, 0, R],
        [0.5, 0, 0.1],
        [0.5, 1, R],
        [0.3, 1, R],
        [0.3, H, 0.03],
        [0, H, R],
      ],
    ],
  },
  "2": {
    w: 1.0,
    p: [
      [
        [0, 0.29, R],
        [0, 0, 0.24],
        [1, 0, 0.29],
        [1, 0.59, 0.26],
        [S, 0.59, 0.06],
        [S, 1 - H, 0.03],
        [1, 1 - H, R],
        [1, 1, R],
        [0, 1, 0.05],
        [0, 0.405, 0.24],
        [0.8, 0.405, 0.1],
        [0.8, H, 0.12],
        [S, H, 0.07],
        [S, 0.29, R],
      ],
    ],
  },
  "3": {
    w: 1.0,
    p: [
      [
        [0, 0, 0.2],
        [0.95, 0, 0.25],
        [0.95, 0.57, 0.25],
        [0.24, 0.57, R],
        [0.24, M1, R],
        [0.75, M1, 0.1],
        [0.75, H, 0.1],
        [S, H, 0.06],
        [S, 0.28, R],
        [0, 0.28, R],
      ],
      [
        [0.24, 0.43, R],
        [1, 0.43, 0.25],
        [1, 1, 0.27],
        [0, 1, 0.2],
        [0, 0.72, R],
        [S, 0.72, R],
        [S, 1 - H, 0.06],
        [0.8, 1 - H, 0.105],
        [0.8, M2, 0.105],
        [0.24, M2, R],
      ],
    ],
  },
  "4": {
    w: 1.02,
    p: [
      [
        [0.5, 0, 0.04],
        [0.86, 0, 0.07],
        [0.86, 0.62, 0.02],
        [1.02, 0.62, R],
        [1.02, 0.8, R],
        [0.86, 0.8, 0.02],
        [0.86, 1, R],
        [0.66, 1, R],
        [0.66, 0.8, 0.02],
        [0, 0.8, 0.07],
        [0, 0.6, 0.06],
      ],
    ],
    h: [
      [
        [0.66, 0.18, 0.03],
        [0.66, 0.62, 0.02],
        [0.26, 0.62, 0.03],
      ],
    ],
  },
  "5": {
    w: 1.0,
    p: [
      [
        [0.03, 0, 0.06],
        [0.95, 0, R],
        [0.95, H, R],
        [0.23, H, 0.03],
        [0.23, 0.375, 0.03],
        [1, 0.375, 0.27],
        [1, 1, 0.31],
        [0, 1, 0.24],
        [0, 0.715, R],
        [S, 0.715, R],
        [S, 1 - H, 0.07],
        [0.8, 1 - H, 0.13],
        [0.8, 0.56, 0.11],
        [0.03, 0.56, 0.06],
      ],
    ],
  },
  "6": SIX,
  "7": {
    w: 0.98,
    p: [
      [
        [0, 0, R],
        [0.98, 0, 0.1],
        [0.98, 0.2, 0.1],
        [0.44, 1, R],
        [0.2, 1, R],
        [0.74, H, 0.03],
        [0, H, R],
      ],
    ],
  },
  "8": {
    w: 1.04,
    p: [round(0.04, 0, 1, 0.57, 0.25), round(0, 0.43, 1.04, 1, 0.26)],
    h: [round(0.24, H, 0.8, M1, 0.1), round(S, M2, 0.84, 1 - H, 0.105)],
  },
  "9": {
    w: 1.0,
    p: SIX.p.map((c) => c.map(([x, y, q]) => [1 - x, 1 - y, q])),
    h: SIX.h?.map((c) => c.map(([x, y, q]) => [1 - x, 1 - y, q])),
  },
  ".": { w: 0.22, p: [round(0, 0.78, 0.22, 1, 0.04)] },
  " ": { w: 0.34, p: [] },
};

const GAP = 0.13;
const KERN: Record<string, number> = {
  VA: -0.45,
  AV: -0.45,
  AT: -0.4,
  TA: -0.4,
  OV: -0.09,
  VO: -0.09,
  TE: -0.03,
  TO: -0.05,
  OT: -0.05,
  NO: -0.015,
  ON: -0.015,
  ".0": -0.02,
  "5.": -0.02,
};
const FALLBACK_FONT = "Michroma";
const FONT_SCALE = 1.39;
const PAD = 0.22;

function measure(text: string, ctx: CanvasRenderingContext2D) {
  let x = 0;
  const run: { ch: string; g?: GlyphDef; x: number; w: number }[] = [];
  const chars = [...text];
  chars.forEach((ch, i) => {
    const g = GLYPHS[ch];
    let w = g ? g.w : 0;
    if (!g) {
      ctx.font = `100px "${FALLBACK_FONT}", sans-serif`;
      w = (ctx.measureText(ch).width / 100) * FONT_SCALE;
    }
    run.push({ ch, g, x, w });
    const next = chars[i + 1];
    x += w;
    if (next) x += g && GLYPHS[next] ? GAP + (KERN[ch + next] || 0) : 0.05;
  });
  return { run, width: x };
}

function contour(ctx: CanvasRenderingContext2D, pts: Contour, reverse: boolean) {
  const c = reverse ? [...pts].reverse() : pts;
  const n = c.length;
  const mid = (a: ContourPoint, b: ContourPoint): [number, number] => [
    (a[0] + b[0]) / 2,
    (a[1] + b[1]) / 2,
  ];
  const dist = (a: ContourPoint, b: ContourPoint) =>
    Math.hypot(a[0] - b[0], a[1] - b[1]);
  ctx.moveTo(...mid(c[n - 1], c[0]));
  for (let i = 0; i < n; i++) {
    const p = c[i];
    const q = c[(i + 1) % n];
    const o = c[(i + n - 1) % n];
    const lo = dist(o, p);
    const lq = dist(q, p);
    const cos =
      ((o[0] - p[0]) * (q[0] - p[0]) + (o[1] - p[1]) * (q[1] - p[1])) /
      (lo * lq);
    const half = Math.acos(Math.max(-1, Math.min(1, cos))) / 2;
    const rad = Math.min(p[2] || 0, (Math.min(lo, lq) / 2) * Math.tan(half));
    if (rad > 0.001) ctx.arcTo(p[0], p[1], q[0], q[1], rad);
    else ctx.lineTo(p[0], p[1]);
    ctx.lineTo(...mid(p, q));
  }
  ctx.closePath();
}

function edt(data: Float64Array, w: number, h: number) {
  const size = Math.max(w, h);
  const f = new Float64Array(size);
  const z = new Float64Array(size + 1);
  const v = new Uint32Array(size);
  const pass = (offset: number, stride: number, n: number) => {
    v[0] = 0;
    z[0] = -1e20;
    z[1] = 1e20;
    f[0] = data[offset];
    for (let q = 1, k = 0, s = 0; q < n; q++) {
      f[q] = data[offset + q * stride];
      do {
        const t = v[k];
        s = (f[q] - f[t] + q * q - t * t) / (q - t) / 2;
      } while (s <= z[k] && --k > -1);
      k++;
      v[k] = q;
      z[k] = s;
      z[k + 1] = 1e20;
    }
    for (let q = 0, k = 0; q < n; q++) {
      while (z[k + 1] < q) k++;
      const t = v[k];
      data[offset + q * stride] = f[t] + (q - t) * (q - t);
    }
  };
  for (let x = 0; x < w; x++) pass(x, w, h);
  for (let y = 0; y < h; y++) pass(y * w, 1, w);
}

function boxBlur(
  a: Float32Array,
  w: number,
  h: number,
  rad: number,
  times: number
) {
  const b = new Float32Array(a.length);
  const k = 1 / (rad * 2 + 1);
  const clamp = (i: number, n: number) => Math.min(n - 1, Math.max(0, i));
  for (let t = 0; t < times; t++) {
    for (let y = 0; y < h; y++) {
      const o = y * w;
      let sum = 0;
      for (let i = -rad; i <= rad; i++) sum += a[o + clamp(i, w)];
      for (let x = 0; x < w; x++) {
        b[o + x] = sum * k;
        sum += a[o + clamp(x + rad + 1, w)] - a[o + clamp(x - rad, w)];
      }
    }
    for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let i = -rad; i <= rad; i++) sum += b[x + w * clamp(i, h)];
      for (let y = 0; y < h; y++) {
        a[x + w * y] = sum * k;
        sum += b[x + w * clamp(y + rad + 1, h)] - b[x + w * clamp(y - rad, h)];
      }
    }
  }
  return a;
}

function buildField(text: string, maxTexels: number) {
  const cv = document.createElement("canvas");
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  if (!ctx) {
    return {
      data: new Float32Array(4),
      w: 1,
      h: 1,
      uw: 1,
      uh: 1,
      width: 1,
    };
  }
  const { run, width } = measure(text, ctx);
  const uw = width + PAD * 2;
  const uh = 1 + PAD * 2;
  const cap = Math.max(24, Math.min(300, Math.floor(maxTexels / uw)));
  const w = (cv.width = Math.ceil(uw * cap));
  const h = (cv.height = Math.ceil(uh * cap));

  ctx.scale(cap, cap);
  ctx.translate(PAD, PAD);
  ctx.fillStyle = ctx.strokeStyle = "#fff";
  for (const { ch, g, x, w: gw } of run) {
    ctx.save();
    ctx.translate(x, 0);
    if (g) {
      ctx.beginPath();
      g.p.forEach((c) => contour(ctx, c, false));
      (g.h || []).forEach((c) => contour(ctx, c, true));
      ctx.fill("nonzero");
    } else if (gw) {
      ctx.scale(FONT_SCALE / 100, FONT_SCALE / 100);
      ctx.font = `100px "${FALLBACK_FONT}", sans-serif`;
      ctx.lineJoin = "round";
      ctx.lineWidth = 3.4;
      ctx.fillText(ch, 0, 100 / FONT_SCALE);
      ctx.strokeText(ch, 0, 100 / FONT_SCALE);
    }
    ctx.restore();
  }

  const px = ctx.getImageData(0, 0, w, h).data;
  const n = w * h;
  const outer = new Float64Array(n);
  const inner = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const a = px[i * 4 + 3] / 255;
    if (a >= 1) inner[i] = 1e20;
    else if (a <= 0) outer[i] = 1e20;
    else {
      const e = 0.5 - a;
      outer[i] = e > 0 ? e * e : 0;
      inner[i] = e < 0 ? e * e : 0;
    }
  }
  edt(outer, w, h);
  edt(inner, w, h);
  const dist = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    dist[i] = (Math.sqrt(inner[i]) - Math.sqrt(outer[i])) / cap;
  }

  const fine = boxBlur(dist.slice(), w, h, 1, 1);
  const soft = boxBlur(
    dist.slice(),
    w,
    h,
    Math.max(1, Math.round(cap * 0.009)),
    3
  );
  const out = new Float32Array(n * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      out[i * 4] = fine[i];
      out[i * 4 + 1] = soft[i];
      out[i * 4 + 2] =
        (soft[y * w + Math.min(w - 1, x + 1)] -
          soft[y * w + Math.max(0, x - 1)]) *
        cap *
        0.5;
      out[i * 4 + 3] =
        (soft[Math.min(h - 1, y + 1) * w + x] -
          soft[Math.max(0, y - 1) * w + x]) *
        cap *
        0.5;
    }
  }
  return { data: out, w, h, uw: w / cap, uh: h / cap, width };
}

const VERT = `#version 300 es
in vec2 a; uniform vec4 uRect; uniform vec2 uRes; out vec2 v;
void main(){ v=a; vec2 p=(uRect.xy+a*uRect.zw)/uRes*2.-1.; gl_Position=vec4(p.x,-p.y,0.,1.); }`;

const buildFrag = (marchSteps: number) => `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform sampler2D uField;
uniform vec2 uUnits;
uniform float uPx;
uniform float uPad;
uniform vec2 uLight;
uniform float uTime;
uniform float uReveal;
uniform vec2 uSpan;
uniform float uAccentStart;

const vec2  DEPTH = vec2(.046,.054);
const float BEVEL = .098;
const int   MARCH_STEPS = ${marchSteps};

float hash(float n){ return fract(sin(n*91.345)*47453.5453); }
float noise(float x){ float i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(hash(i),hash(i+1.),f); }
float line(float x,float c,float w,float aa){ return 1.-smoothstep(w-aa,w+aa,abs(x-c)); }

float studio(float y){
  float l = mix(.86,.60,smoothstep(-.10,.10,y));
  l = mix(l,.47,smoothstep(.08,.24,y));
  l = mix(l,.06,smoothstep(.19,.345,y));
  l = mix(l,.30,smoothstep(.365,.41,y));
  l = mix(l,1.0,smoothstep(.385,.50,y));
  l = mix(l,.80,smoothstep(.60,.69,y));
  l = mix(l,.30,smoothstep(.66,.765,y));
  l = mix(l,.72,smoothstep(.77,.83,y));
  l = mix(l,1.0,smoothstep(.80,.90,y));
  return l;
}

vec3 tint(float l){ return mix(vec3(l*.90,l*.965,l*1.08), vec3(l), smoothstep(.15,.85,l)); }

vec4 field(vec2 p){ return texture(uField,(p+uPad)/uUnits); }

void main(){
  vec2 p = v*uUnits-uPad;
  vec4 f = field(p);
  float d = f.x, aa = max(uPx*.75,.0025);
  float face = smoothstep(-aa,aa,d);

  float wall = -1., hitT = 1., found = 0., prev = d;
  if(face<.999){
    float invSteps = 1.0 / float(MARCH_STEPS);
    for(int i=1;i<=MARCH_STEPS;i++){
      float t=float(i)*invSteps;
      float q=field(p-DEPTH*t).x;
      wall=max(wall,q);
      if(found<.5 && q>0.){ found=1.; hitT=t-clamp(q/max(q-prev,1e-4),0.,1.)*invSteps; }
      prev=q;
    }
  }
  float wallA = smoothstep(-aa,aa,wall);
  float alpha = max(face,wallA);
  if(alpha<.003){ o=vec4(0.); return; }

  vec3 col=vec3(0.);

  if(wallA>0. && face<.999){
    vec2 n=normalize(-field(p-DEPTH*hitT).zw+1e-5);
    float right=max(n.x,0.), down=max(n.y,0.);
    float s=.13+.17*down;
    float st=noise(p.y*4.6+p.x*1.3+uLight.y*1.6+3.);
    s+=right*.58*smoothstep(.56,.84,st);
    s+=down*.36*smoothstep(.30,.85,noise(p.x*1.1+uLight.x*1.2+uTime*.03));
    s*=mix(1.,.72,smoothstep(.1,.7,hitT));
    s+=.24*smoothstep(.62,1.,hitT)*(.45+.55*down);
    s*=mix(.22,1.,smoothstep(.0,.22,hitT));
    col=tint(clamp(s,0.,1.));
  }

  if(face>0.){
    vec2 g=f.zw;
    vec2 dir=normalize(g+1e-5);
    float t=clamp(f.y/BEVEL,0.,1.);
    float slope=(1.-t)*(1.-.35*t);
    vec3 n=normalize(vec3(-g*slope*1.5,1.));
    float lowerRight=dot(-dir,vec2(.655,.755));
    float vertical=abs(dir.x);

    float gx=mix(uSpan.x,uSpan.y,v.x)-.5;
    float sway=.018*sin(uTime*.55)+.010*sin(uTime*.31+gx*5.);
    float bend=uLight.y*.055 + gx*uLight.x*.12 + sway
             + .007*sin(p.x*4.3+1.) + .004*sin(p.x*9.1);
    float y=p.y + bend + n.y*.17;
    float l=studio(y);

    float band=smoothstep(-.02,.07,p.y)*(1.-smoothstep(.27,.37,p.y))*smoothstep(.30,.8,t);
    l-=band*(sin(p.y*6.2832*62.)*.5+.05)*.10*(1.-smoothstep(.006,.011,uPx));

    float wrap=smoothstep(.80,.10,t);
    float lit=studio(clamp(y+.30*(.5-y)*vertical,0.,1.)*.45+.34);
    lit=mix(lit,1.04-.20*smoothstep(.1,1.,lowerRight),.74);
    l=mix(l,lit,wrap*(.55+.40*vertical));

    float la=max(uPx*.6,.002);
    float edge=.90+.14*smoothstep(.6,-.3,lowerRight)+.16*(noise(p.x*1.7+p.y*2.3+7.)-.5)*smoothstep(.0,.8,lowerRight);
    edge*=mix(.74,1.,smoothstep(.0,.014,d));
    l=mix(l,edge,smoothstep(.046,.024,d));
    float brk=.55+.45*smoothstep(.25,.65,noise(p.x*2.1-p.y*3.1+20.));
    float ink=mix(.10,.92,smoothstep(-.55,.75,lowerRight))*brk;
    float lw=mix(.0022,.0068,smoothstep(-.4,.8,lowerRight));
    l=mix(l,.02,line(d,.039,lw,la)*ink);
    l=mix(l,min(1.,l+.45),line(d,.0530,.005,la*2.)*.7*smoothstep(-.6,.6,lowerRight));

    vec3 L=normalize(vec3(uLight.x*.7-.25,uLight.y*.5-.55,.75));
    l+=.20*pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),60.)*smoothstep(.02,.06,d);

    col=mix(col,tint(clamp(l,0.,1.04)),face);

    // Highlight "5.0" with luminous crimson-platinum metallic bevel and heightened contrast
    float accentMask = smoothstep(uAccentStart - 0.012, uAccentStart + 0.012, v.x);
    if (accentMask > 0.001) {
      float edgeGlow = 1.0 - smoothstep(0.0, 0.055, d);
      vec3 accented = col * vec3(1.20, 0.86, 0.90) + vec3(0.45, 0.06, 0.14) * edgeGlow;
      col = mix(col, clamp(accented, 0.0, 1.08), accentMask);
    }
  }

  float sx=mix(uSpan.x,uSpan.y,v.x)+(p.y-.5)*-.035;
  float head=mix(-.15,1.25,uReveal);
  float exposed=1.-smoothstep(head-.16,head+.02,sx);
  float strip=exp(-pow((sx-head+.03)/.045,2.))*(1.-smoothstep(.9,1.,uReveal));
  col=col*mix(.10,1.,exposed)+vec3(.95,.98,1.)*strip*(.25+.75*dot(col,vec3(.333)))*face*.9;

  col+=(hash(dot(gl_FragCoord.xy,vec2(.129,.782)))-.5)/255.;
  o=vec4(clamp(col,0.,1.)*alpha,alpha);
}`;

const UNIFORM_NAMES = [
  "uRect",
  "uRes",
  "uUnits",
  "uPx",
  "uPad",
  "uLight",
  "uTime",
  "uReveal",
  "uSpan",
  "uAccentStart",
] as const;

type UniformKey = (typeof UNIFORM_NAMES)[number];

interface BennovateChromeWordmarkProps {
  text?: string;
  stacked?: boolean;
  paused?: boolean;
  prefersReducedMotion?: boolean;
  maxTexels?: number;
  dprCap?: number;
  /** Reduces raymarch steps and post-reveal frame rate on mobile/low-end GPUs. */
  lightweight?: boolean;
  className?: string;
}

export default function BennovateChromeWordmark({
  text = "BENNOVATE 5.0",
  stacked = false,
  paused = false,
  prefersReducedMotion = false,
  maxTexels = 2200,
  dprCap = 1.75,
  lightweight = false,
  className = "",
}: BennovateChromeWordmarkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const reducedRef = useRef(prefersReducedMotion);
  const hasRevealedRef = useRef(false);
  const wakeRef = useRef<(() => void) | null>(null);
  const [fallback, setFallback] = useState(false);

  pausedRef.current = paused;
  reducedRef.current = prefersReducedMotion;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const gl = canvas.getContext("webgl2", {
      premultipliedAlpha: true,
      antialias: false,
      alpha: true,
      powerPreference: lightweight ? "low-power" : "high-performance",
    });
    if (!gl || gl.isContextLost()) {
      setFallback(true);
      return undefined;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallback(true);
      return undefined;
    }

    const marchSteps = lightweight ? 12 : 24;
    const shaders: WebGLShader[] = [];
    for (const [type, src] of [
      [gl.VERTEX_SHADER, VERT],
      [gl.FRAGMENT_SHADER, buildFrag(marchSteps)],
    ] as const) {
      const s = gl.createShader(type);
      if (!s) continue;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(program, s);
      shaders.push(s);
    }
    gl.bindAttribLocation(program, 0, "a");
    gl.linkProgram(program);
    shaders.forEach((s) => gl.deleteShader(s));

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      setFallback(true);
      return undefined;
    }

    gl.useProgram(program);
    const uniforms = {} as Record<UniformKey, WebGLUniformLocation | null>;
    for (const k of UNIFORM_NAMES) {
      uniforms[k] = gl.getUniformLocation(program, k);
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const upperText = text.replace(/\s+/g, " ").trim().toUpperCase();
    const words = upperText.split(" ");
    const rows =
      stacked && words.length > 1
        ? [words.slice(0, -1).join(" "), words[words.length - 1]]
        : [upperText];

    const maxSize = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), maxTexels);
    const lines = rows.map((rowText) => {
      const f = buildField(rowText, maxSize);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA16F,
        f.w,
        f.h,
        0,
        gl.RGBA,
        gl.FLOAT,
        f.data
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return {
        ...f,
        tex,
        accentStart:
          rowText.includes("5.0") && rowText !== "5.0"
            ? 0.775
            : rowText === "5.0"
              ? 0.0
              : 2.0,
        rect: [0, 0, 1, 1] as [number, number, number, number],
        span: [0, 1] as [number, number],
        cap: 100,
      };
    });

    const state = {
      raf: 0,
      visible: true,
      alive: true,
      start: hasRevealedRef.current ? performance.now() - 3000 : performance.now(),
      lastDraw: 0,
    };

    const layout = () => {
      const W = container.clientWidth;
      const Ht = container.clientHeight;
      if (!W || !Ht) return;
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      const cw = Math.max(1, Math.round(W * dpr));
      const ch = Math.max(1, Math.round(Ht * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      const [a, b] = lines;
      const availW = W * 0.94;
      const first = Math.min(availW / a.width, Ht / (b ? 2.55 : a.uh));
      const caps = [first];
      if (b) {
        caps.push(
          Math.max(
            first,
            Math.min((availW * 0.8) / b.width, first * 1.4, Ht - first * 1.5)
          )
        );
      }
      const gap = b ? first * 0.42 : 0;
      let y = (Ht - (caps.reduce((s, c) => s + c, 0) + gap)) / 2;
      lines.forEach((l, i) => {
        const c = caps[i];
        const x = (W - l.width * c) / 2;
        l.cap = c * dpr;
        l.rect = [
          (x - PAD * c) * dpr,
          (y - PAD * c) * dpr,
          l.uw * c * dpr,
          l.uh * c * dpr,
        ];
        l.span = [l.rect[0] / cw, (l.rect[0] + l.rect[2]) / cw];
        y += c + gap;
      });
    };

    const draw = (now: number, force = false) => {
      state.raf = 0;
      if (!state.alive || gl.isContextLost()) return;
      const calm = reducedRef.current;
      const age = Math.max(0, (now - state.start) / 1000);
      const minInterval = lightweight ? (age < 2.4 ? 26 : 42) : 0;

      if (!force && minInterval > 0 && now - state.lastDraw < minInterval) {
        if (!calm && !pausedRef.current && state.visible) {
          state.raf = requestAnimationFrame((t) => draw(t));
        }
        return;
      }
      state.lastDraw = now;

      const k = Math.min(1, Math.max(0, (age - 0.15) / 2.1));
      const reveal = calm
        ? 1
        : k < 0.5
          ? 4 * k * k * k
          : 1 - Math.pow(-2 * k + 2, 3) / 2;
      if (reveal >= 0.99) {
        hasRevealedRef.current = true;
      }

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
      gl.uniform1f(uniforms.uPad, PAD);
      gl.uniform2f(uniforms.uLight, 0, 0);
      gl.uniform1f(uniforms.uTime, calm ? 0 : age);
      gl.uniform1f(uniforms.uReveal, reveal);
      for (const l of lines) {
        gl.bindTexture(gl.TEXTURE_2D, l.tex);
        gl.uniform4f(uniforms.uRect, ...l.rect);
        gl.uniform2f(uniforms.uUnits, l.uw, l.uh);
        gl.uniform1f(uniforms.uPx, 1 / Math.max(1, l.cap));
        gl.uniform2f(uniforms.uSpan, ...l.span);
        gl.uniform1f(uniforms.uAccentStart, l.accentStart);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      if (!calm && !pausedRef.current && state.visible) {
        state.raf = requestAnimationFrame((t) => draw(t));
      }
    };

    const wake = () => {
      if (!state.raf && state.alive && state.visible) {
        state.raf = requestAnimationFrame((t) => draw(t));
      }
    };
    wakeRef.current = wake;

    const ro = new ResizeObserver(() => {
      layout();
      draw(performance.now(), true);
    });
    ro.observe(container);

    const io = new IntersectionObserver((entries) => {
      state.visible = entries.some((e) => e.isIntersecting);
      if (state.visible && !pausedRef.current) wake();
    });
    io.observe(container);

    const onLost = (e: Event) => {
      e.preventDefault();
      state.alive = false;
      cancelAnimationFrame(state.raf);
      setFallback(true);
    };
    canvas.addEventListener("webglcontextlost", onLost);

    layout();
    draw(performance.now(), true);

    return () => {
      state.alive = false;
      wakeRef.current = null;
      cancelAnimationFrame(state.raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      lines.forEach((l) => gl.deleteTexture(l.tex));
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
    };
  }, [text, stacked, maxTexels, dprCap, lightweight]);

  useEffect(() => {
    if (!paused && !prefersReducedMotion) {
      wakeRef.current?.();
    }
  }, [paused, prefersReducedMotion]);

  if (fallback) {
    return (
      <div
        ref={containerRef}
        className={`flex items-center justify-center pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <span
          className="uppercase font-normal tracking-wider leading-none"
          style={{
            fontFamily: `"${FALLBACK_FONT}", "Eurostile Extended", "Arial Black", sans-serif`,
            fontSize: "clamp(26px, 7.2vw, 124px)",
            color: "transparent",
            background:
              "linear-gradient(#fff 20%, #a3a9b2 27%, #7b818b 36%, #262b33 45%, #fff 53%, #fff 62%, #6b717b 70%, #fff 80%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          {text}
        </span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
