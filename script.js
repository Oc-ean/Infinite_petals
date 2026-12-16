const PI = Math.PI, TAU = PI * 2, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mob = Math.min(innerWidth, innerHeight) < 700 || matchMedia("(pointer:coarse)").matches;
const N = mob ? 5600 : 10500;
const R = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
const hx = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
const SH = [u => Math.pow(Math.sin(PI * Math.pow(u, .55)), .75), u => Math.sin(PI * Math.pow(u, .75)) * (1 - .25 * u), u => Math.pow(Math.sin(PI * Math.pow(u, .5)), .7), u => Math.pow(Math.sin(PI * Math.pow(u, .65)), .9) * (1 - .2 * u)];
const GREEN = [0x0a4a2a, 0x4fe39a];

function specs(id) {
    const S = [];
    const add = o => { const s = Object.assign({ phi: 0, tb: .1, t0: .3, L: 1, W: .3, k: 0, m: 0, cup: 0, ruf: 0, del: .5, sh: 0, rx: 0, base: [0, 0, 0], c: [0xff0000, 0xffffff] }, o); s.w = s.w || s.L * s.W; S.push(s) };
    const stem = (from, to, bend, w, th, c) => S.push({ kind: 'stem', from, to, bend, w, th, c: c || GREEN, del: 0 });
    const leaf = (x, y, p) => add({ base: [0, y, 0], phi: p, tb: 1, t0: 1.05, L: .95, W: .22, k: .3, m: .5, cup: .5, sh: 1, del: .22, c: GREEN, w: .2 });
    if (id == 0) {
        stem([0, -2.1, 0], [0, 1.2, 0], .12, .6, .04); leaf(0, -1.1, .6); leaf(0, -.6, 3.6);
        for (let i = 0; i < 26; i++) { const r = i / 25; add({ base: [0, 1.2, 0], phi: i * 2.4, tb: .04 + .08 * r, t0: .1 + .95 * r, L: .4 + .6 * r, W: .28 + .4 * r, k: .35 * r, m: .1, cup: 1.3 - .7 * r, ruf: .5 * r, del: .3 + .62 * r, c: r < .45 ? [0x4a0010, 0xc8153f] : [0xd81b4a, 0xff9bb3] }) }
    }
    if (id == 1) {
        stem([0, -2.1, 0], [0, .9, 0], -.1, .6, .04); leaf(0, -1.2, .4); leaf(0, -1.2, 3.5);
        for (let j = 0; j < 6; j++) { const l = j % 2; add({ base: [0, .9, 0], phi: j * 1.0472, tb: .03, t0: .18 + .14 * l, L: 1.05 - .1 * l, W: .5, k: .05, cup: 1.2, sh: 3, del: .4 + j * .09, c: l ? [0xffb3d1, 0xfff0f6] : [0xff8fbf, 0xffd6e8] }) }
    }
    if (id == 2) {
        stem([0, -2.1, 0], [0, .9, 0], .14, .6, .04); leaf(0, -1.3, 1); leaf(0, -.9, 4.1);
        for (let j = 0; j < 6; j++) {
            const l = j % 2; add({ base: [0, .9, 0], phi: j * 1.0472, tb: .1, t0: 1 + .1 * l, L: 1.15, W: .3, k: .3, m: .6, cup: .35, ruf: .2, sh: 1, del: .4 + j * .08, c: [0xf0b432, 0xfffaf0] });
            add({ base: [0, .9, 0], phi: j * 1.0472 + .5, tb: .1, t0: .45, L: .8, W: .025, k: .1, m: .1, del: .8, w: .02, c: [0xffc04d, 0xff7a2f] })
        }
    }
    if (id == 3) {
        stem([0, -2.1, 0], [0, .9, 0], .45, .7, .04); leaf(0, -1.4, .3);
        const o = (phi, t0, L, W, sh, c, d, e = {}) => add(Object.assign({ base: [0, .9, 0], rx: 1.1, phi, tb: .1, t0, L, W, sh, k: .1, cup: .2, del: d, c }, e));
        const sc = [0x6b2fc0, 0xd9b3ff], pc = [0x8f4dd8, 0xf2ddff];
        o(-PI / 2, 1.3, 1.05, .28, 1, sc, .45); o(PI / 2 + .7, 1.35, 1, .27, 1, sc, .5); o(PI / 2 - .7, 1.35, 1, .27, 1, sc, .55);
        o(-.3, 1.3, .95, .62, 3, pc, .62); o(PI + .3, 1.3, .95, .62, 3, pc, .68);
        o(PI / 2, 1.05, .55, .4, 0, [0x7a0a8c, 0xff4fc8], .8, { m: .3, ruf: .5 }); o(-PI / 2, .9, .25, .1, 0, [0xffffff, 0xffe08a], .9, { w: .04 });
    }
    if (id == 4) {
        const F = [-1.7, -1.9, 0], T = [1.5, 1.2, 0]; stem(F, T, .6, 1.4, .055, [0x4a2a1c, 0x8a5a44]);
        for (let b = 0; b < 13; b++) {
            const t = .15 + .85 * b / 12, x = F[0] + (T[0] - F[0]) * t + Math.sin(b * 12.9) * .32, y = F[1] + (T[1] - F[1]) * t + .6 * Math.sin(PI * t) + Math.sin(b * 7.7) * .3, z = Math.sin(b * 4.1) * .3, rx = .5 + (b % 3) * .3, dl = .55 + (b % 4) * .04;
            for (let j = 0; j < 5; j++)add({ base: [x, y, z], rx, phi: j * 1.2566 + b, tb: .1, t0: 1.15, L: .34, W: .19, cup: .5, sh: 2, del: dl, w: .05, c: [0xff7fb0, 0xfff0f6] });
            add({ base: [x, y, z], rx, phi: b, tb: .1, t0: .5, L: .2, W: .03, del: dl + .1, w: .012, c: [0xffc04d, 0xffe08a] })
        }
    }
    return S;
}
function gen(id, o, keepCol) {
    const rnd = R(777 + id * 31), S = specs(id), W = S.reduce((a, s) => a + s.w, 0);
    const p = new Float32Array(N * 3), c = new Float32Array(N * 3), d = new Float32Array(N); let n = 0;
    S.forEach((s, si) => {
        const cnt = si == S.length - 1 ? N - n : Math.round(N * s.w / W);
        for (let j = 0; j < cnt && n < N; j++, n++) {
            const a = rnd(), b = rnd(), e = rnd(), f = rnd(); let x, y, z, col, dl;
            if (s.kind) {
                const t = a, an = b * TAU, r = s.th * (1 - .35 * t);
                x = s.from[0] + (s.to[0] - s.from[0]) * t + s.bend * Math.sin(PI * t) * (id == 4 ? 0 : 1) + Math.cos(an) * r;
                y = s.from[1] + (s.to[1] - s.from[1]) * t + (id == 4 ? s.bend * Math.sin(PI * t) : 0); z = s.from[2] + (s.to[2] - s.from[2]) * t + Math.sin(an) * r;
                dl = .02 + t * .3; const k0 = hx(s.c[0]), k1 = hx(s.c[1]), g = cl(e * .8 + t * .3); col = [0, 1, 2].map(i => (k0[i] + (k1[i] - k0[i]) * g) * (.8 + .4 * f));
            } else {
                let u = a, v = b * 2 - 1; if (s.sh == 2) u *= 1 - .16 * (1 - Math.abs(v));
                const tilt = s.tb + (s.t0 - s.tb) * o, L = s.L * (.8 + .2 * o), ws = s.W * SH[s.sh](u), cup = s.cup * (1.6 - .6 * o);
                const r = L * (Math.sin(tilt) * u + s.k * o * u * u) + .03, h = L * (Math.cos(tilt) * u - s.m * o * u * u), lat = v * ws, ed = cup * v * v * ws;
                const rad = r - ed * .6, up = h + ed * .6 + s.ruf * Math.sin(u * 8 + v * 4 + s.phi * 3) * Math.abs(v) * .1, cp = Math.cos(s.phi), sp = Math.sin(s.phi);
                let lx = cp * rad - sp * lat, ly = up, lz = sp * rad + cp * lat;
                if (s.rx) { const cr = Math.cos(s.rx), sr = Math.sin(s.rx), yy = ly * cr - lz * sr; lz = ly * sr + lz * cr; ly = yy }
                x = lx + s.base[0]; y = ly + s.base[1]; z = lz + s.base[2]; dl = s.del + u * .08 + f * .03;
                const ao = .4 + .6 * Math.min(1, u * 1.5), li = .8 + .3 * Math.cos(s.phi - .8), g = cl(Math.pow(u, .8) + (e - .5) * .25), k0 = hx(s.c[0]), k1 = hx(s.c[1]), fa = ao * li * (.85 + .3 * f) * (1 + .25 * v * v);
                col = [0, 1, 2].map(i => (k0[i] + (k1[i] - k0[i]) * g) * fa);
            }
            p[n * 3] = x; p[n * 3 + 1] = y; p[n * 3 + 2] = z; d[n] = cl(dl, 0, 1); if (keepCol) c.set(col, n * 3);
        }
    });
    return { pos: p, col: c, d };
}
const cfg = [];
{
    const r = R(5), p = new Float32Array(N * 3), c = new Float32Array(N * 3), d = new Float32Array(N), pal = [0xff4f7b, 0xffa6c1, 0xfff0f6, 0xf2b83d, 0xb98cff, 0x8f4dd8, 0xd81b4a].map(hx);
    for (let i = 0; i < N; i++) { const a = r() * TAU, b = Math.acos(2 * r() - 1), rr = 2 + Math.pow(r(), .6) * 5; p[i * 3] = Math.sin(b) * Math.cos(a) * rr * 1.3; p[i * 3 + 1] = Math.cos(b) * rr * .7; p[i * 3 + 2] = Math.sin(b) * Math.sin(a) * rr * .6 - 1; c.set(pal[i % 7].map(v => v * .7), i * 3); d[i] = r() * .6 }
    cfg.push({ pos: p, bud: p, col: c, d })
}
for (let k = 0; k < 5; k++) { const o = gen(k, 1, 1), b = gen(k, .12, 0); cfg.push({ pos: o.pos, bud: b.pos, col: o.col, d: o.d }) }
{
    const p = new Float32Array(N * 3), b = new Float32Array(N * 3), c = new Float32Array(N * 3), d = new Float32Array(N), X = [-3.6, -1.8, 0, 1.8, 3.6], Z = [0, .5, -.4, .5, 0];
    for (let i = 0; i < N; i++) {
        const k = i % 5, f = cfg[k + 1], m = .52;
        for (const [T, S] of [[p, f.pos], [b, f.bud]]) { T[i * 3] = S[i * 3] * m + X[k]; T[i * 3 + 1] = (S[i * 3 + 1] + 2.1) * m * 1.1 - 1.5; T[i * 3 + 2] = S[i * 3 + 2] * m + Z[k] }
        c.set(f.col.subarray(i * 3, i * 3 + 3), i * 3); d[i] = cl(k * .07 + f.d[i] * .6, 0, 1)
    }
    cfg.push({ pos: p, bud: b, col: c, d })
}
cfg.forEach(g => { g.aPos = new THREE.BufferAttribute(g.pos, 3); g.aBud = new THREE.BufferAttribute(g.bud, 3); g.aCol = new THREE.BufferAttribute(g.col, 3); g.aD = new THREE.BufferAttribute(g.d, 1) });

/* digit atlas */
const cv = document.createElement("canvas"); cv.width = 320; cv.height = 128; const cx = cv.getContext("2d");
cx.fillStyle = "#fff"; cx.font = "bold 54px Menlo,Consolas,'Courier New',monospace"; cx.textAlign = "center"; cx.textBaseline = "middle";
for (let i = 0; i < 10; i++)cx.fillText(i, (i % 5) * 64 + 32, Math.floor(i / 5) * 64 + 34);
const tex = new THREE.CanvasTexture(cv); tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("c"), antialias: false, powerPreference: "high-performance" });
renderer.setClearColor(0x060414, 1);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, 1, .1, 100), grp = new THREE.Group(); scene.add(grp);
const geo = new THREE.BufferGeometry(), sd = new Float32Array(N), rs = R(99); for (let i = 0; i < N; i++)sd[i] = rs();
geo.setAttribute("aS", new THREE.BufferAttribute(sd, 1));
const U = { uT: { value: 0 }, uTime: { value: 0 }, uScale: { value: 800 }, uSize: { value: mob ? .085 : .068 }, uMul: { value: 1 }, uDA: { value: 1 }, uDB: { value: 1 }, uGlow: { value: 1 }, uTex: { value: tex } };
const VS = `attribute vec3 aB,aBud,cA,cB;attribute float aD,aS;
uniform float uT,uTime,uScale,uSize,uMul,uDA,uDB,uGlow;
varying vec3 vC;varying float vDg,vAng;
void main(){
 float r=clamp((uT-aD*.4)/.6,0.,1.);
 float e0=r*r*r*(r*(r*6.-15.)+10.);
 float e1=smoothstep(0.,.7,e0),e2=smoothstep(.4,1.,e0);
 vec3 p=mix(mix(position,aBud,e1),aB,e2);
 float tr=sin(3.14159*e0);
 float an=tr*(aS-.5)*2.8;float cs=cos(an),sn=sin(an);p.xz=mat2(cs,-sn,sn,cs)*p.xz;
 p+=tr*vec3(sin(aS*40.+uTime*1.5),cos(aS*31.+uTime*1.2),sin(aS*23.+uTime))*.26;
 p+=mix(uDA,uDB,e0)*vec3(sin(uTime*.31+aS*20.),cos(uTime*.27+aS*13.),sin(uTime*.22+aS*7.))*.28;
 float sw=sin(uTime*1.1+p.y*.8+p.x*.35)*.035*(p.y+2.3);p.x+=sw;p.z+=sw*.6;
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 float dep=clamp(1.3-(-mv.z-4.)*.1,.35,1.);
 float tw=pow(max(0.,sin(uTime*2.5+aS*100.)),24.)*.9;
 vC=(mix(cA,cB,smoothstep(.2,.8,e0))*(.54+tr*.2)+tw*vec3(.45,.4,.43))*dep;
 vDg=mod(floor(fract(aS*91.7)*10.)+floor(tr*7.),10.);
 vAng=(aS-.5)*.6+tr*aS*10.;
 gl_PointSize=uSize*uMul*(.8+.5*fract(aS*17.3))*(1.+tr*.35+tw*.4)*uGlow*uScale/-mv.z;
}`;
const mk = (fs, glow) => new THREE.ShaderMaterial({ uniforms: Object.assign({}, U, { uGlow: { value: glow } }), vertexShader: VS, fragmentShader: fs, transparent: glow > 1, depthWrite: glow == 1, blending: glow > 1 ? THREE.AdditiveBlending : THREE.NormalBlending });
const FS1 = `uniform sampler2D uTex;varying vec3 vC;varying float vDg,vAng;
void main(){vec2 q=gl_PointCoord-.5;float c=cos(vAng),s=sin(vAng);q=mat2(c,-s,s,c)*q;vec2 uv=q+.5;
 if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)discard;
 vec2 t=vec2((mod(vDg,5.)+uv.x)/5.,1.-(floor(vDg/5.)+1.-uv.y)/2.);
 float a=texture2D(uTex,t).a;if(a<.4)discard;gl_FragColor=vec4(vC*mix(.3,1.,smoothstep(.4,.95,a)),1.);}`;
const FS2 = `varying vec3 vC;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d);gl_FragColor=vec4(vC*a*a*.14,1.);}`;
const m1 = mk(FS1, 1), m2 = mk(FS2, 2.1);
const P1 = new THREE.Points(geo, m1), P2 = new THREE.Points(geo, m2); P1.frustumCulled = P2.frustumCulled = false; grp.add(P2, P1);
const setU = (k, v) => { U[k].value = v; m1.uniforms[k].value = v; m2.uniforms[k].value = v };
const ZD = new THREE.BufferAttribute(new Float32Array(N), 1);
function bind(a, b) { const A = cfg[a], B = cfg[b]; geo.setAttribute("position", A.aPos); geo.setAttribute("aB", B.aPos); geo.setAttribute("aBud", a == b ? B.aPos : B.aBud); geo.setAttribute("cA", A.aCol); geo.setAttribute("cB", B.aCol); geo.setAttribute("aD", a == b ? ZD : B.aD); setU("uDA", a == 0 ? 1 : 0); setU("uDB", b == 0 ? 1 : 0) }

/* timeline */

const CAPS = [["The Language of Numbers", "Everything begins as digits in the dark"], ["Red Rose", "Crimson digits spiral into velvet petals"], ["Pink Tulip", "Pastel digits rise from the ground"], ["White Lily", "Pearl and gold unfurl in the night"], ["Purple Orchid", "Violet digits dance into bloom"], ["Cherry Blossom", "Spring drifts in, and blooms all at once"], ["The Digital Garden", "Numbers become flowers. Data becomes beauty. Mathematics becomes romance."]];
const base = [
    { to: 1, tr: 9, hold: 3 },
    { to: 0, tr: 4, hold: .15 },
    { to: 2, tr: 9, hold: 3 },
    { to: 0, tr: 4, hold: .15 },
    { to: 3, tr: 9, hold: 3 },
    { to: 0, tr: 4, hold: .15 },
    { to: 4, tr: 9, hold: 3 },
    { to: 0, tr: 4, hold: .15 },
    { to: 5, tr: 9, hold: 3 },
    { to: 0, tr: 4, hold: .15 },
    { to: 6, tr: 10, hold: 1e9 }
];
let steps, idx, stage, tt, cur = 0, nx = 0, gm = 0;
function show(i) { }
function start(replay) {
    steps = (replay
        ? [{ to: 0, tr: 1, hold: .2 }]
        : [{ to: 0, tr: .01, hold: .3 }]
    ).concat(base);

    idx = 0;
    beginStep();
}
function beginStep() { const s = steps[idx]; nx = s.to; stage = "move"; tt = 0; setU("uT", 0); bind(cur, nx) }
function step(dt) {
    const s = steps[idx]; tt += dt;
    if (stage == "move") { setU("uT", cl(tt / s.tr)); if (tt >= s.tr) { cur = nx; bind(cur, cur); setU("uT", 1); stage = "hold"; tt = 0 } }
    else if (tt >= s.hold && performance.now() - lastInt > 3500 && idx < steps.length - 1) { idx++; beginStep() }
}
document.getElementById("re").onclick = () => { if (stage == "move" && nx == 0) return; start(true) };

const Rt = new THREE.Vector3(), Up = new THREE.Vector3(), Zv = new THREE.Vector3(), TG = new THREE.Vector3();
const C = { th: 0, ph: 1.5, zf: 1, t: new THREE.Vector3() }, Sm = { th: 0, ph: 1.5, zf: 1, dist: 6.5, t: new THREE.Vector3() };
let lastInt = -1e5, pinch = 0, pm = null; const ptr = new Map(), cvs = renderer.domElement; cvs.style.cursor = "grab";
const touch = () => { lastInt = performance.now() };
function pan(dx, dy) { const k = Sm.dist * 2 * Math.tan(cam.fov * PI / 360) / innerHeight; cam.matrixWorld.extractBasis(Rt, Up, Zv); C.t.addScaledVector(Rt, -dx * k).addScaledVector(Up, dy * k).clampLength(0, 4) }
function zoom(f) { C.zf = cl(C.zf * f, .12, 2.4) }
cvs.addEventListener("pointerdown", e => { cvs.setPointerCapture(e.pointerId); ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, b: e.button }); pinch = 0; pm = null; cvs.style.cursor = "grabbing"; touch() });
cvs.addEventListener("pointermove", e => {
    const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; touch();
    if (ptr.size >= 2) { const q = [...ptr.values()], d = Math.hypot(q[0].x - q[1].x, q[0].y - q[1].y), m = { x: (q[0].x + q[1].x) / 2, y: (q[0].y + q[1].y) / 2 }; if (pinch > 0) { zoom(pinch / d); pan(m.x - pm.x, m.y - pm.y) } pinch = d; pm = m }
    else if (p.b > 0 || e.shiftKey) pan(dx, dy); else { C.th -= dx * .006; C.ph = cl(C.ph - dy * .006, .12, PI - .12) }
});
const up = e => { ptr.delete(e.pointerId); pinch = 0; pm = null; if (!ptr.size) cvs.style.cursor = "grab" };
cvs.addEventListener("pointerup", up); cvs.addEventListener("pointercancel", up);
cvs.addEventListener("wheel", e => { e.preventDefault(); zoom(Math.exp(e.deltaY * (e.ctrlKey ? .01 : .0012))); touch() }, { passive: false });
cvs.addEventListener("contextmenu", e => e.preventDefault());
cvs.addEventListener("dblclick", () => { C.th = 0; C.ph = 1.5; C.zf = 1; C.t.set(0, 0, 0); touch() });
addEventListener("keydown", e => { const k = e.key; if (k == "ArrowLeft") C.th += .1; else if (k == "ArrowRight") C.th -= .1; else if (k == "ArrowUp") C.ph = cl(C.ph - .08, .12, PI - .12); else if (k == "ArrowDown") C.ph = cl(C.ph + .08, .12, PI - .12); else if (k == "+" || k == "=") zoom(.9); else if (k == "-") zoom(1.1); else return; touch() });
function resize() {
    const pr = Math.min(devicePixelRatio || 1, mob ? 1.5 : 2); renderer.setPixelRatio(pr); renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
    const sc = renderer.domElement.height / (2 * Math.tan(cam.fov * PI / 360)); setU("uScale", sc)
}
addEventListener("resize", resize); resize();

bind(0, 0); setU("uT", 1); start(false);
let last = performance.now(), T = 0;
renderer.setAnimationLoop(now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now; T += dt; setU("uTime", T); step(dt);
    const uT = U.uT.value, tg = cur == 6 && stage == "hold" ? 1 : (nx == 6 && stage == "move" ? uT * uT * (3 - 2 * uT) : (cur == 6 ? 1 : 0));
    gm += (tg - gm) * Math.min(1, dt * 1.5);
    setU("uMul", 1 - .42 * gm);
    const th = Math.tan(cam.fov * PI / 360), a = cam.aspect, d1 = Math.max(2.9 / th, 2.5 / (th * a)), dg = Math.max(2.4 / th, 5.1 / (th * a));
    const fk = 1 - Math.exp(-dt * 7); if (now - lastInt > 4000 && C.zf > .6) C.th += dt * .05;
    Sm.th += (C.th - Sm.th) * fk; Sm.ph += (C.ph - Sm.ph) * fk; Sm.zf += (C.zf - Sm.zf) * fk; Sm.t.lerp(C.t, fk);
    const D = d1 + (dg - d1) * gm; Sm.dist = D * Sm.zf; TG.set(Sm.t.x, .15 - .2 * gm + Sm.t.y, Sm.t.z);
    cam.position.set(TG.x + Sm.dist * Math.sin(Sm.ph) * Math.sin(Sm.th), TG.y + Sm.dist * Math.cos(Sm.ph), TG.z + Sm.dist * Math.sin(Sm.ph) * Math.cos(Sm.th)); cam.lookAt(TG); cam.updateMatrixWorld();

    renderer.render(scene, cam);
});