/* Weather along the edges of the page: a sandstorm over Perita on the left,
   black rain over Fornax on the right.
   Each side is a small WebGL shader on a narrow canvas. They sit above the
   page but never catch clicks. Without WebGL the page simply has no weather
   and no switch for it. The "Weather effects" switch removes both sides
   completely; the choice is remembered. */
(() => {
  "use strict";

  const MAX_BAND = 340; // widest strip, in CSS pixels
  // Older name, kept so earlier choices still count.
  const STORAGE_KEY = "rocty.tau.blackRain";
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const shell = document.querySelector(".hero");
  const toggle = document.querySelector("#weatherToggle");
  if (!shell) return;

  const VERT = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
  const COMMON = `
    precision highp float;
    uniform vec2 size;     // strip size, CSS pixels
    uniform float dpr;
    uniform float time;
    uniform float offset;  // where this strip sits across the page
    uniform float side;    // 0 = left, 1 = right

    float hash(vec2 p) {
      vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
      q += dot(q, q.yzx + 33.33);
      return fract((q.x + q.y) * q.z);
    }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
                 mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
    }
    float fbm(vec2 p) {
      return noise(p) * 0.5 + noise(p * 2.1 + 7.0) * 0.3 + noise(p * 4.3 + 19.0) * 0.2;
    }

    // One depth of streaks falling along +y. x: body, y: light on one edge.
    vec2 streaks(vec2 p, float seed, float cell, float len, float speed,
              float width, float blur, float amount) {
      p.x += p.y * (0.085 + seed * 0.004);
      float col = floor(p.x / cell);
      float r = hash(vec2(col, seed));
      float y = p.y - time * speed * (0.85 + 0.3 * r) + r * 4000.0;
      float gap = len * (2.2 + 2.0 * r);
      float row = floor(y / gap);
      vec2 rnd = vec2(hash(vec2(col + 0.5, row + seed)), hash(vec2(row, col + seed * 3.0)));
      if (rnd.x > amount) return vec2(0.0);
      float l = len * (0.5 + 0.7 * rnd.y);
      float t = (y - row * gap) / l;              // 0 tail, 1 head
      if (t > 1.05) return vec2(0.0);
      float x = p.x - (col + 0.25 + 0.5 * rnd.y) * cell;
      float w = width * (0.6 + 0.6 * rnd.x / amount);
      float along = smoothstep(0.0, 0.65, t) * (1.0 - smoothstep(0.93, 1.05, t));
      float core = 1.0 - smoothstep(w * 0.5 - blur * 0.5, w * 0.5 + blur, abs(x));
      float edge = exp(-pow((x - w * 0.5 - 0.4) / (0.45 + blur * 0.6), 2.0));
      return vec2(core, edge * smoothstep(0.35, 0.95, t)) * along * (0.55 + 0.45 * rnd.y);
    }`;

  const RAIN = `
    void main() {
      vec2 p = vec2(gl_FragCoord.x / dpr, size.y - gl_FragCoord.y / dpr);
      float inward = mix(p.x, size.x - p.x, side) / size.x;
      p.x += offset;

      // Rain arrives in slow gusts that sweep across the strip.
      float gust = 0.72 + 0.28 * noise(vec2(p.x * 0.004 - time * 0.22, time * 0.16 - p.y * 0.0012));

      vec2 far = streaks(p, 1.0, 5.0, 46.0, 760.0, 0.8, 0.7, 0.72 * gust)
               + streaks(p + 31.0, 2.0, 7.0, 64.0, 900.0, 0.9, 0.7, 0.66 * gust);
      vec2 mid = streaks(p, 3.0, 11.0, 105.0, 1240.0, 1.2, 0.6, 0.62 * gust)
               + streaks(p + 77.0, 4.0, 17.0, 140.0, 1450.0, 1.5, 0.6, 0.5 * gust);
      vec2 near = streaks(p, 5.0, 38.0, 230.0, 1950.0, 2.2, 0.9, 0.42 * gust)
                + streaks(p, 6.0, 90.0, 380.0, 2500.0, 5.0, 4.0, 0.3 * gust) * 0.55;

      // Mist gives the black something to be seen against.
      float drift = fbm(vec2(p.x * 0.006 - time * 0.05, p.y * 0.0035 - time * 0.09));
      float fog = 0.08 + 0.17 * drift;
      vec3 fogColor = vec3(0.3, 0.5, 0.43);

      float black = 1.0 - (1.0 - min(far.x, 1.0) * 0.62) * (1.0 - min(mid.x, 1.0) * 0.86)
                        * (1.0 - min(near.x, 1.0) * 0.95);
      float glint = far.y * 0.10 + mid.y * 0.20 + near.y * 0.26;

      float a = fog + (1.0 - fog) * black;
      vec3 c = fogColor * fog * (1.0 - black) + vec3(0.62, 0.78, 0.82) * glint * (1.0 - black * 0.5);
      float fade = 1.0 - smoothstep(0.45, 1.0, inward);
      c += (hash(gl_FragCoord.xy + fract(time) * 91.0) - 0.5) / 255.0;
      gl_FragColor = vec4(max(c, 0.0), clamp(a + glint * 0.3, 0.0, 1.0)) * fade;
    }`;

  const SAND = `
    void main() {
      vec2 p = vec2(gl_FragCoord.x / dpr, size.y - gl_FragCoord.y / dpr);
      float inward = mix(p.x, size.x - p.x, side) / size.x;
      float low = p.y / size.y;
      p.x += offset;

      // Walls of dust roll past, thickening and thinning.
      float gust = noise(vec2(p.x * 0.0016 - time * 0.42, p.y * 0.0011 + time * 0.07));

      // Billows: noise bent by slower noise, dragged along by the wind.
      vec2 q = vec2(p.x * 0.0042 - time * 1.15, p.y * 0.0075 + p.x * 0.0012);
      vec2 bend = vec2(fbm(q * 0.7 + time * 0.12), fbm(q * 0.7 + 31.0 - time * 0.15));
      float cloud = fbm(q + bend * 1.9);
      float wisps = fbm(vec2(p.x * 0.007 - time * 3.1, p.y * 0.034 + bend.y * 3.2));
      float dust = smoothstep(0.22, 0.85, cloud * 0.72 + wisps * 0.36 + (gust - 0.5) * 0.45);
      dust = clamp(dust * (0.62 + 0.38 * low) + 0.08, 0.0, 0.72);

      vec3 shade = mix(vec3(0.22, 0.15, 0.08), vec3(0.64, 0.49, 0.29),
                       smoothstep(0.25, 0.75, cloud * 0.6 + bend.x * 0.5));
      shade = mix(shade, vec3(0.76, 0.61, 0.39), 0.35 * smoothstep(0.5, 0.8, wisps));

      // Grains: the same streaks as the rain, turned on their side.
      vec2 g = vec2(p.y - p.x * 0.20 + 16.0 * bend.x, p.x);
      float amount = 0.25 + 0.55 * gust;
      float fine = streaks(g, 11.0, 4.0, 14.0, 620.0, 0.7, 0.6, amount).x
                 + streaks(g + 53.0, 12.0, 6.0, 24.0, 880.0, 0.9, 0.6, amount).x;
      float big = streaks(g + 19.0, 13.0, 15.0, 46.0, 1250.0, 1.2, 0.7, amount * 0.8).x
                + streaks(g + 87.0, 14.0, 46.0, 110.0, 1800.0, 2.0, 1.6, amount * 0.6).x * 0.6;
      float dark = streaks(g + 131.0, 15.0, 19.0, 26.0, 1050.0, 1.3, 0.6, amount * 0.6).x;

      float light = clamp(fine * 0.42 + big * 0.55, 0.0, 0.8);
      dark = min(dark, 1.0) * 0.6;
      vec3 c = shade * dust;
      float a = dust;
      c = mix(c, vec3(0.13, 0.08, 0.04), dark);
      a = mix(a, 1.0, dark);
      c = mix(c, vec3(0.97, 0.84, 0.60), light);
      a = mix(a, 1.0, light);

      // In narrow margins, clear the dust before it reaches the text.
      float reach = smoothstep(60.0, 200.0, size.x);
      float fade = 1.0 - smoothstep(mix(0.2, 0.42, reach), mix(0.68, 1.0, reach), inward);
      c += (hash(gl_FragCoord.xy + fract(time) * 91.0) - 0.5) / 255.0;
      gl_FragColor = vec4(max(c, 0.0), a) * fade;
    }`;

  function compile(gl, type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return s;
  }

  class Strip {
    constructor(side) {
      this.side = side;
      this.canvas = document.createElement("canvas");
      this.canvas.className = `weather weather-${side ? "right" : "left"}`;
      this.canvas.setAttribute("aria-hidden", "true");
      this.canvas.addEventListener("webglcontextlost", (e) => e.preventDefault());
      this.canvas.addEventListener("webglcontextrestored", () => { this.setup(); layout(); });
      this.gl = this.canvas.getContext("webgl", { alpha: true, antialias: false, depth: false });
      this.canvas.hidden = true;
      if (this.setup()) document.body.append(this.canvas);
    }

    setup() {
      const { gl } = this;
      if (!gl) return false;
      const program = gl.createProgram();
      gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, COMMON + (this.side ? RAIN : SAND)));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const at = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
      this.at = {};
      for (const n of ["size", "dpr", "time", "offset", "side"]) this.at[n] = gl.getUniformLocation(program, n);
      return true;
    }

    resize(w, h) {
      const { gl, at } = this;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.style.width = `${w}px`;
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.uniform2f(at.size, w, h);
      gl.uniform1f(at.dpr, dpr);
      gl.uniform1f(at.offset, this.side ? window.innerWidth - w : 0);
      gl.uniform1f(at.side, this.side);
    }

    draw(time) {
      this.gl.uniform1f(this.at.time, time);
      this.gl.drawArrays(this.gl.TRIANGLES, 0, 3);
    }
  }

  let strips = [];
  let raf = 0;
  let last = 0;
  let clock = 40;
  let on = true;
  try { on = window.localStorage.getItem(STORAGE_KEY) !== "off"; } catch (error) { /* stays on */ }

  function layout() {
    if (!on) return;
    const gutter = Math.max(0, shell.getBoundingClientRect().left);
    // Fill the margin and lap slightly over the panels, short of their text.
    const band = Math.round(Math.min(MAX_BAND, gutter + Math.min(28, gutter * 0.8)));
    for (const s of strips) {
      s.resize(band, window.innerHeight);
      s.draw(clock);
    }
  }

  function tick(now) {
    raf = requestAnimationFrame(tick);
    const gap = now - last;
    if (gap < 13) return; // no extra work on 120 Hz+ screens
    last = now;
    clock = (clock + Math.min(gap, 50) / 1000) % 180; // stay small enough for shader precision
    for (const s of strips) s.draw(clock);
  }

  function run() {
    cancelAnimationFrame(raf);
    if (!on) return;
    if (still.matches) {
      for (const s of strips) s.draw(clock); // a single still frame
    } else {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }

  strips = [new Strip(0), new Strip(1)].filter((s) => s.canvas.isConnected);
  if (!strips.length) return;

  function apply() {
    for (const s of strips) s.canvas.hidden = !on;
    if (toggle) toggle.setAttribute("aria-pressed", String(on));
    layout();
    run();
  }

  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      on = !on;
      try { window.localStorage.setItem(STORAGE_KEY, on ? "on" : "off"); } catch (error) { /* this visit only */ }
      apply();
    });
  }
  apply();
  window.addEventListener("resize", layout);
  still.addEventListener("change", run);
})();
