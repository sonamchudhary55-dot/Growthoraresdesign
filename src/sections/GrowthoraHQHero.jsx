import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import hqLogoSrc from "../assets/growthora-hq-logo.png";
import {
  deptGeo,
  DEPTS,
  FLOOR_PLAN,
  TOUR_GROUPS,
  TOUR_HOLDS,
  TOUR_LOOK_TARGETS,
  TOUR_NAMES,
  TOUR_STOPS,
  TOUR_VPS,
} from "./growthoraHqData";

const H = 0.8;
const cl = (v, a, b) => Math.max(a, Math.min(b, v));

export default function GrowthoraHQHero({ onScrollExplore }) {
  const containerRef = useRef(null);
  const simRef = useRef(null);

  const [empCount, setEmpCount] = useState(50);
  const [tourState, setTourState] = useState("TOUR_OUTSIDE");
  const [tourIdx, setTourIdx] = useState(-1);
  const [tourDone, setTourDone] = useState(0);
  const [curStopIdx, setCurStopIdx] = useState(0);
  const [whereText, setWhereText] = useState("Current location: Main entrance");
  const [caption, setCaption] = useState(
    "Welcome to Growthora Advisory. Take a guided tour of our workplace and discover the teams behind our growth."
  );

  // Consultation info drawer when picking from Department menu
  const [consultDept, setConsultDept] = useState(null);
  const [showBookForm, setShowBookForm] = useState(false);
  const [bookName, setBookName] = useState("");
  const [bookMobile, setBookMobile] = useState("");
  const [bookEmail, setBookEmail] = useState("");
  const [bookTime, setBookTime] = useState("Morning");
  const [bookConsent, setBookConsent] = useState(false);
  const [bookErr, setBookErr] = useState("");
  const [bookStatus, setBookStatus] = useState("");

  const say = useCallback((msg) => {
    setCaption(msg || "");
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const canvas = renderer.domElement;
    canvas.className = "ighq-canvas";
    container.prepend(canvas);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 300);

    scene.add(new THREE.HemisphereLight(0xfff1e0, 0xb59c86, 1.3));
    const sun = new THREE.DirectionalLight(0xffe2bd, 1.7);
    sun.position.set(16, 28, 22);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -28, right: 28, top: 28, bottom: -28, far: 90 });
    sun.shadow.bias = -0.0006;
    scene.add(sun);

    const B = new THREE.Group();
    B.position.y = H;
    scene.add(B);

    const M = (c, o) =>
      new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, metalness: 0.05, ...o });

    const orange = M(0xe9660c, { roughness: 0.4 });
    const white = M(0xf3ece4);
    const stone = M(0xdcd1c4);
    const dark = M(0x30343c, { metalness: 0.5, roughness: 0.4 });
    const wood = M(0xc9a27a);
    const floorM = M(0xece3d7);
    const wall = M(0xe9dccb);
    const glass = new THREE.MeshStandardMaterial({
      color: 0xcfeaf2,
      transparent: true,
      opacity: 0.15,
      roughness: 0.05,
      metalness: 0.2,
      depthWrite: false,
    });
    const doorM = new THREE.MeshStandardMaterial({
      color: 0xcdeaf3,
      transparent: true,
      opacity: 0.32,
      roughness: 0.05,
      metalness: 0.3,
      depthWrite: false,
    });
    const glow = new THREE.MeshBasicMaterial({ color: 0xffe2b0 });
    const screen = M(0x9fd0ff, { emissive: 0x7fb8ff, emissiveIntensity: 0.9 });
    const grass = M(0x5c9a40, { roughness: 1 });
    const leaf = M(0x3f8a3a, { roughness: 0.9 });
    const trunk = M(0x6b4a2a);

    const box = (p, w, h, d, x, y, z, m, cast = true) => {
      const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      o.position.set(x, y, z);
      o.castShadow = cast;
      o.receiveShadow = true;
      p.add(o);
      return o;
    };

    const pane = (sx, sy, sz, x, y, z) => {
      const o = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), glass);
      o.position.set(x, y, z);
      o.renderOrder = 2;
      B.add(o);
      return o;
    };

    const slab = (x0, x1, z0, z1, y) =>
      box(B, x1 - x0, 0.3, z1 - z0, (x0 + x1) / 2, y - 0.15, (z0 + z1) / 2, floorM);

    let rs = 7;
    const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);

    // Embedded Growthora PNG Logo
    const LOGO = new Image();
    LOGO.src = hqLogoSrc;

    const drawLogo = (c, x, y, r, halo) => {
      const draw = () => {
        if (!LOGO.naturalWidth) return;
        const k = (1.125 * r) / Math.max(LOGO.naturalWidth, LOGO.naturalHeight);
        const w = LOGO.naturalWidth * k;
        const h = LOGO.naturalHeight * k;
        c.save();
        if (halo) {
          c.shadowColor = "rgba(255,255,255,.95)";
          c.shadowBlur = r * 0.09;
          c.drawImage(LOGO, x - w / 2, y - h / 2, w, h);
        }
        c.drawImage(LOGO, x - w / 2, y - h / 2, w, h);
        c.restore();
        if (c.canvas.t) c.canvas.t.needsUpdate = true;
      };
      if (LOGO.complete && LOGO.naturalWidth) draw();
      else LOGO.addEventListener("load", draw);
    };

    const textures = [];
    const makeTex = (w, h, fn) => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const ctx = c.getContext("2d");
      fn(ctx);
      const t = new THREE.CanvasTexture(c);
      c.t = t;
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      textures.push(t);
      return t;
    };

    const signT = makeTex(1400, 350, (c) => {
      drawLogo(c, 185, 175, 165, 1);
      c.fillStyle = "#fff";
      c.font = '600 170px "Trebuchet MS", "Segoe UI", sans-serif';
      c.textBaseline = "middle";
      c.fillText("GROWTHORA", 360, 185);
    });

    const discT = makeTex(512, 512, (c) => {
      drawLogo(c, 256, 256, 250, 1);
    });

    const addFlat = (t, w, h, x, y, z, ry, transparent) => {
      const o = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: t, transparent: Boolean(transparent), toneMapped: false })
      );
      o.position.set(x, y, z);
      o.rotation.y = ry || 0;
      B.add(o);
    };

    /* ================= SITE, STAIRS, TREES & LIGHTS ================= */
    box(scene, 100, 0.3, 90, 0, -0.15, 6, M(0xe4d9cc));
    box(B, 19, H, 11.4, 0, -H / 2, 0.6, stone);
    [-1, 1].forEach((s) => {
      box(scene, 11, 0.12, 6, s * 10.5, 0.04, 9, grass);
      box(scene, 1.6, 0.7, 4.4, s * 5.3, 0.35, 8, stone);
      box(scene, 1.2, 0.5, 4, s * 5.3, 0.9, 8, leaf);
    });
    for (let i = 0; i < 5; i++) {
      const t = 0.16 * (i + 1);
      box(scene, 12, t, 0.78, 0, t / 2, 9.8 - i * 0.76, stone);
    }
    const addTree = (x, z, s) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      scene.add(g);
      const tMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.18 * s, 1.6 * s, 6), trunk);
      tMesh.position.y = 0.8 * s;
      tMesh.castShadow = true;
      g.add(tMesh);
      for (let i = 0; i < 4; i++) {
        const f = new THREE.Mesh(new THREE.IcosahedronGeometry((0.9 - i * 0.1) * s, 1), leaf);
        f.position.set((rnd() - 0.5) * 0.7 * s, (2 + i * 0.45) * s, (rnd() - 0.5) * 0.7 * s);
        f.castShadow = true;
        g.add(f);
      }
    };
    [
      [-13, 5, 1.5],
      [-12.5, -3, 1.3],
      [13, 6, 1.4],
      [13.5, -2, 1.6],
      [-10, 12, 1],
      [11, 12.5, 1.1],
      [-14, 12, 1.2],
    ].forEach((a) => addTree(...a));

    for (let i = 0; i < 14; i++) {
      const x = (i < 7 ? -1 : 1) * (6 + rnd() * 9);
      const z = 7 + rnd() * 5;
      const b = new THREE.Mesh(
        new THREE.SphereGeometry(0.35 + rnd() * 0.3, 8, 6),
        rnd() > 0.7 ? M(0xe58fb0) : leaf
      );
      b.position.set(x, 0.35, z);
      scene.add(b);
    }
    [-8, 8].forEach((x) => {
      box(scene, 0.12, 1.2, 0.12, x, 0.6, 13.5, dark);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.14), glow);
      b.position.set(x, 1.3, 13.5);
      scene.add(b);
    });

    /* ================= BUILDING SHELL ================= */
    const RZ = 2.6;
    [0, 3.2, 6.4].forEach((y) => {
      slab(-9, -4, -4.5, 4.5, y);
      slab(4, 9, -4.5, RZ, y);
    });
    slab(-4, 4, -4.5, 4.5, 0);
    slab(-4, 4, -4.5, -1, 3.2);
    slab(-4, 4, -4.5, -1, 6.4);
    slab(-4, 4, 3, 4.5, 6.4);
    slab(-2.3, 4, -1, 3, 6.4);
    slab(-4, -3.5, -1, 3, 6.4);
    slab(-9, 4, -4.5, 4.5, 9.6);
    slab(4, 9, -4.5, RZ, 9.6);

    box(B, 13.4, 0.55, 0.35, -2.3, 9.85, 4.6, white);
    box(B, 5.4, 0.55, 0.35, 6.5, 9.85, RZ + 0.1, white);
    box(B, 18.4, 0.55, 0.35, 0, 9.85, -4.65, white);
    box(B, 0.35, 0.55, 9.4, -9.05, 9.85, 0, white);
    box(B, 0.35, 0.55, 7.4, 9.05, 9.85, -0.95, white);
    box(B, 18, 9.6, 0.3, 0, 4.8, -4.65, wall);
    box(B, 0.55, 9.6, 0.55, -9.05, 4.8, 4.4, orange);

    [0, 3.2, 6.4].forEach((y) =>
      box(B, 16, 1.4, 0.05, 0, y + 1.7, -4.82, M(0x35505e, { metalness: 0.6, roughness: 0.2 }))
    );

    pane(5, 9.6, 0.03, -6.5, 4.8, 4.5);
    pane(5, 6.4, 0.03, 6.5, 6.4, RZ);
    pane(0.6, 3.2, 0.03, 4.3, 1.6, RZ);
    pane(3.2, 3.2, 0.03, 7.4, 1.6, RZ);
    pane(0.03, 9.6, 9, -9, 4.8, 0);
    pane(0.03, 9.6, 7.1, 9, 4.8, -0.95);

    for (let f = 1; f <= 3; f++) {
      box(B, 5.2, 0.45, 0.35, -6.5, f * 3.2 - 0.1, 4.62, white);
      box(B, 5.2, 0.45, 0.35, 6.5, f * 3.2 - 0.1, RZ + 0.12, white);
    }
    for (let k = 0; k <= 4; k++) {
      box(B, 0.06, 9.6, 0.08, -(4 + k * 1.25), 4.8, 4.52, dark, false);
      box(B, 0.06, 9.6, 0.08, 4 + k * 1.25, 4.8, RZ + 0.02, dark, false);
      box(B, 0.08, 9.6, 0.06, -9, 4.8, -4 + k * 2, dark, false);
      box(B, 0.08, 9.6, 0.06, 9, 4.8, -3.5 + k * 1.5, dark, false);
    }

    [-1, 1].forEach((s) => {
      box(B, 1, 9.6, 1.1, s * 3.7, 4.8, 4.85, orange);
      if (s < 0) {
        box(B, 0.25, 3.2, 6.8, -3.9, 1.6, -1.1, orange);
      } else {
        box(B, 0.25, 3.2, 3.4, 3.9, 1.6, 0.6, orange);
        box(B, 0.25, 0.4, 3.4, 3.9, 2.7, -2.8, orange);
      }
      box(B, 0.25, 2.9, 0.6, s * 3.9, 4.65, -4.2, orange);
      box(B, 0.25, 2.9, 4.4, s * 3.9, 4.65, 0.1, orange);
      box(B, 0.25, 0.5, 1.8, s * 3.9, 5.85, -3, orange);
      box(B, 0.25, 3.2, 0.6, s * 4, 8, -4.2, white);
      box(B, 0.25, 3.2, 6.6, s * 4, 8, 1.2, white);
      box(B, 0.25, 0.9, 1.8, s * 4, 9.15, -3, white);
      addFlat(discT, 2, 2, s * 3.76, 2.6, s < 0 ? -2.2 : 0.6, s > 0 ? -Math.PI / 2 : Math.PI / 2, true);
    });

    box(B, 9.4, 3.2, 1.1, 0, 8, 4.85, orange);
    addFlat(signT, 6.8, 1.7, 0, 8, 5.42, 0, true);
    box(B, 7.4, 0.22, 1.5, 0, 6.25, 4.95, white);
    for (let i = -6; i <= 6; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.06), glow);
      b.position.set(i * 0.55, 6.1, 5.5);
      B.add(b);
    }

    // Entrance glass + automatic sliding doors + sensor
    pane(6.4, 6.4, 0.04, 0, 3.2, 4.7);
    box(B, 6.4, 0.08, 0.08, 0, 2.7, 4.7, dark, false);
    [-1.25, 1.25].forEach((x) => box(B, 0.08, 2.7, 0.08, x, 1.35, 4.7, dark, false));

    const doors = [-1, 1].map((s) => {
      const g = new THREE.Group();
      g.position.set(s * 0.6, 0, 4.78);
      B.add(g);
      const p = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.65, 0.04), doorM);
      p.position.y = 1.32;
      p.renderOrder = 3;
      g.add(p);
      box(g, 1.2, 0.06, 0.07, 0, 2.64, 0, dark, false);
      box(g, 1.2, 0.06, 0.07, 0, 0.03, 0, dark, false);
      box(g, 0.06, 2.65, 0.07, -s * 0.57, 1.32, 0, dark, false);
      return g;
    });
    const sensorMat = new THREE.MeshBasicMaterial({ color: 0xff4020 });
    const sensor = new THREE.Mesh(new THREE.SphereGeometry(0.07), sensorMat);
    sensor.position.set(0, 2.85, 4.85);
    B.add(sensor);

    /* ---------- LOBBY, RECEPTION, STAIRS ---------- */
    for (let i = 0; i < 16; i++) {
      box(B, 1.1, 0.25, 0.28, 2.9, 0.2 * (i + 1) - 0.12, 3 - (i + 0.5) * 0.25, white);
      box(B, 1.1, 0.25, 0.28, -2.9, 3.2 + 0.2 * (i + 1) - 0.12, -1 + (i + 0.5) * 0.25, white);
    }
    const SL = Math.hypot(4, 3.2);
    const sth = Math.atan2(3.2, 4);
    [
      [2.3, 2.1, sth],
      [-2.3, 5.3, -sth],
    ].forEach(([x, y, r]) => {
      const g = pane(0.03, 1, SL, x, y, 1);
      g.rotation.x = r;
      const h = box(B, 0.05, 0.05, SL, x, y + 0.5, 1, dark, false);
      h.rotation.x = r;
    });
    pane(4.4, 1, 0.03, 0, 3.7, -1);
    box(B, 4.4, 0.05, 0.05, 0, 4.2, -1, dark, false);

    const ringM = new THREE.MeshBasicMaterial({ color: 0xffd9a0 });
    [
      [1.7, 5.9],
      [1.2, 5.5],
      [0.8, 5.1],
    ].forEach(([r, y]) => {
      const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.04, 8, 48), ringM);
      t.rotation.x = Math.PI / 2;
      t.position.set(0, y, 1.2);
      B.add(t);
    });

    const rug = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 0.03, 40), M(0xf0a050));
    rug.position.set(0.9, 0.02, 0.8);
    B.add(rug);
    const sofa = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.38, 12, 40, Math.PI * 1.4), orange);
    sofa.rotation.set(Math.PI / 2, 0, -Math.PI * 1.2);
    sofa.position.set(0.9, 0.4, 0.8);
    sofa.castShadow = true;
    B.add(sofa);

    [
      [0.9, 0.8],
      [-0.25, 2.1],
      [2.2, 2.2],
    ].forEach(([x, z], i) => {
      const c = new THREE.Mesh(
        new THREE.CylinderGeometry(i ? 0.4 : 0.5, i ? 0.4 : 0.5, i ? 0.42 : 0.7, 20),
        i ? orange : white
      );
      c.position.set(x, i ? 0.21 : 0.35, z);
      c.castShadow = true;
      B.add(c);
    });

    const marble = M(0xf7f4ef, { roughness: 0.2 });
    box(B, 2.3, 1.05, 0.8, -1.2, 0.52, 3, marble);
    box(B, 2.4, 0.07, 0.9, -1.2, 1.08, 3, wood);
    box(B, 2.1, 0.06, 0.04, -1.2, 0.14, 3.42, glow, false);
    const diagStripe = box(B, 1.5, 0.14, 0.03, -1.2, 0.6, 3.42, orange, false);
    diagStripe.rotation.z = 0.35;
    box(B, 0.5, 0.3, 0.04, -1.2, 1.3, 2.85, dark, false);

    const leafG = new THREE.ConeGeometry(0.14, 1, 5);
    const plant = (x, y, z, s) => {
      const p = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25 * s, 0.2 * s, 0.55 * s, 12),
        M(0xc9ccd0, { metalness: 0.7, roughness: 0.3 })
      );
      p.position.set(x, y + 0.27 * s, z);
      B.add(p);
      for (let i = 0; i < 7; i++) {
        const l = new THREE.Mesh(leafG, leaf);
        l.scale.setScalar(s * 1.2);
        const a = (i / 7) * 6.28;
        l.position.set(x + Math.cos(a) * 0.12 * s, y + 0.9 * s, z + Math.sin(a) * 0.12 * s);
        l.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
        B.add(l);
      }
    };
    plant(-3.2, 0, 4.4, 1.5);
    plant(3.2, 0, 4.4, 1.5);
    plant(3.35, 3.2, -4.15, 1.2);
    plant(-3.35, 3.2, -4.15, 1.2);
    plant(3.3, 6.4, 3.8, 1.3);
    [0, 3.2, 6.4].forEach((y) => {
      plant(-4.4, y, -4, 1.1);
      if (y) plant(8, y, -4, 1.1);
    });

    const lp = (x, y, z, i, d) => {
      const l = new THREE.PointLight(0xffe0b8, i * 3.1, d, 1.6);
      l.position.set(x, y, z);
      B.add(l);
    };
    lp(0, 2.4, 0, 0.9, 11);
    lp(0, 5.4, 1, 0.7, 10);
    lp(0, 8, 0, 0.6, 9);

    /* ---------- PEOPLE WITH CHEST LOGO BADGE ---------- */
    const skins = [0xf0c8a0, 0xc68c5f, 0x9a6a45, 0x7a4e32];
    const tops = [0xf5f2ec, 0xe9eef4, 0xf1ebe0, 0xe6eee9, 0xf4eee6, 0xe8ecf2, 0xf2f0e8];
    const bots = [0x0d0e11, 0x111216, 0x0b0b0d];
    const hairs = [0x1e1410, 0x3b2a1c, 0x6b4a2a];
    const UB = new THREE.BoxGeometry(1, 1, 1);
    const US = new THREE.SphereGeometry(1, 12, 10);
    const mc = {};
    const mat = (c) => mc[c] || (mc[c] = M(c));

    const part = (p, g, m, sx, sy, sz, x, y, z) => {
      const o = new THREE.Mesh(g, m);
      o.scale.set(sx, sy, sz);
      o.position.set(x, y, z);
      p.add(o);
      return o;
    };

    const chestT = makeTex(256, 256, (c) => drawLogo(c, 128, 128, 100, false));
    const chestM = new THREE.MeshBasicMaterial({
      map: chestT,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      toneMapped: false,
    });
    const chestG = new THREE.PlaneGeometry(0.15, 0.15);

    const person = (seated, i) => {
      const g = new THREE.Group();
      const b = new THREE.Group();
      g.add(b);
      b.position.y = seated ? -0.27 : 0;
      const sk = mat(skins[i % 4]);
      const tp = mat(tops[(i * 3 + 1) % 7]);
      const bt = mat(bots[i % 3]);
      part(b, UB, tp, 0.4, 0.6, 0.24, 0, 1.05, 0);
      part(b, US, sk, 0.13, 0.14, 0.13, 0, 1.5, 0);
      part(b, US, mat(hairs[(i * 5) % 3]), 0.14, 0.09, 0.14, 0, 1.58, -0.01);
      const lg = new THREE.Mesh(chestG, chestM);
      lg.position.set(0.09, 1.2, 0.126);
      lg.renderOrder = 2;
      b.add(lg);

      const arm = (s) => {
        const p = new THREE.Group();
        p.position.set(s * 0.26, 1.3, 0);
        b.add(p);
        part(p, UB, tp, 0.115, 0.2, 0.115, 0, -0.1, 0);
        part(p, UB, sk, 0.085, 0.31, 0.085, 0, -0.355, 0);
        part(p, US, sk, 0.05, 0.05, 0.05, 0, -0.53, 0);
        if (seated) p.rotation.x = -1.1;
        return p;
      };
      const leg = (s) => {
        const p = new THREE.Group();
        p.position.set(s * 0.1, 0.75, 0);
        b.add(p);
        part(p, UB, bt, 0.15, 0.75, 0.15, 0, -0.375, 0);
        if (seated) {
          p.rotation.x = -1.5;
          p.scale.y = 0.6;
          part(b, UB, bt, 0.14, 0.45, 0.14, s * 0.1, 0.5, 0.43);
        }
        return p;
      };
      return {
        g,
        b,
        aL: arm(-1),
        aR: arm(1),
        lL: leg(-1),
        lR: leg(1),
        seated,
        ph: i * 1.7,
      };
    };

    const seatedP = [];
    const walkers = [];
    const idle = [];
    let pid = 0;

    const addLap = (x, y, z, d) => {
      box(B, 0.42, 0.025, 0.28, x, y, z, dark, false);
      const l = box(B, 0.42, 0.27, 0.02, x, y + 0.13, z - d * 0.16, dark, false);
      l.rotation.x = -d * 0.18;
      const sc = box(B, 0.38, 0.23, 0.006, x, y + 0.13, z - d * 0.147, screen, false);
      sc.rotation.x = -d * 0.18;
    };

    const addRoomWorkers = (cx, y, tzs) => {
      for (const tz of tzs) {
        box(B, 2.8, 0.07, 1.1, cx, y + 0.76, tz, white);
        box(B, 0.15, 0.74, 0.9, cx, y + 0.37, tz, dark);
        box(B, 2.6, 0.04, 0.5, cx, y + 2.86, tz, glow, false);
        for (const sd of [1, -1]) {
          for (const dx of [-0.75, 0.75]) {
            const pz = tz + sd * 0.98;
            const p = person(true, pid++);
            p.g.position.set(cx + dx, y, pz);
            p.g.rotation.y = sd > 0 ? Math.PI : 0;
            B.add(p.g);
            seatedP.push(p);
            box(B, 0.46, 0.06, 0.46, cx + dx, y + 0.46, pz + sd * 0.05, dark, false);
            box(B, 0.46, 0.5, 0.05, cx + dx, y + 0.75, pz + sd * 0.3, dark, false);
            addLap(cx + dx, y + 0.81, tz + sd * 0.3, sd);
          }
        }
      }
      lp(cx, y + 2.5, tzs[0] - 1, 0.45, 9);
    };

    const addWalker = (path, speed, idx, off) => {
      const p = person(false, idx);
      B.add(p.g);
      const seg = [];
      let totalL = 0;
      for (let k = 1; k < path.length; k++) {
        const a = new THREE.Vector3(...path[k - 1]);
        const b = new THREE.Vector3(...path[k]);
        const l = a.distanceTo(b);
        seg.push({ a, b, l, s: totalL });
        totalL += l;
      }
      const w = { p, g: p.g, seg, L: totalL, speed, s: (off || 0) % totalL, dir: 1, wait: 0 };
      walkers.push(w);
      return w;
    };

    // First floor right wing Digital Marketing workers
    addRoomWorkers(6.5, 3.2, [-2.4]);

    // Ground floor Sales Cubicles (10 stations with headsets)
    const salesP = [];
    [
      [6.4, -3.8],
      [8.1, -3.8],
      [6.4, -2.2],
      [8.1, -2.2],
      [6.4, -0.6],
      [8.1, -0.6],
      [6.4, 1],
      [8.1, 1],
      [0.9, -3.8],
      [2.6, -3.8],
    ].forEach(([x, z], i) => {
      box(B, 1.3, 0.06, 0.6, x, 0.76, z, white);
      [-0.6, 0.6].forEach((d) => box(B, 0.06, 0.74, 0.5, x + d, 0.37, z, dark));
      box(B, 0.56, 0.34, 0.03, x, 1.04, z - 0.12, dark, false);
      box(B, 0.5, 0.28, 0.01, x, 1.04, z - 0.103, screen, false);
      box(B, 0.05, 0.14, 0.05, x, 0.87, z - 0.12, dark, false);
      box(B, 0.38, 0.015, 0.13, x, 0.8, z + 0.14, dark, false);
      box(B, 0.06, 0.02, 0.09, x + 0.3, 0.8, z + 0.14, dark, false);
      box(B, 0.09, 0.11, 0.09, x + 0.42, 0.85, z, i % 2 ? orange : white, false);
      box(B, 0.22, 0.03, 0.3, x - 0.42, 0.81, z, i % 3 ? white : orange, false);
      box(B, 0.46, 0.06, 0.46, x, 0.46, z + 0.65, dark, false);
      box(B, 0.46, 0.5, 0.05, x, 0.75, z + 0.9, dark, false);
      box(B, 0.08, 0.45, 0.08, x, 0.23, z + 0.65, dark, false);
      const p = person(true, pid++);
      p.g.position.set(x, 0, z + 0.6);
      p.g.rotation.y = Math.PI;
      B.add(p.g);
      seatedP.push(p);
      salesP.push(p);
    });
    salesP.forEach((p, i) => {
      const m = i % 3 ? dark : orange;
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.02, 6, 16, Math.PI), m);
      band.position.set(0, 1.52, 0);
      p.b.add(band);
      [-1, 1].forEach((k) => part(p.b, US, m, 0.04, 0.065, 0.055, k * 0.16, 1.5, 0));
      part(p.b, UB, dark, 0.015, 0.015, 0.15, 0.15, 1.43, 0.08);
    });
    box(B, 1.1, 1.3, 0.4, 4.7, 0.65, -4.3, wood);
    box(B, 0.9, 0.03, 0.05, 4.7, 0.85, -4.08, dark, false);
    lp(6.5, 2.6, -1, 0.5, 9);
    [-3.2, -1.6, 0, 1.6].forEach((z) => box(B, 2.6, 0.04, 0.4, 7.25, 2.86, z, glow, false));
    plant(4.45, 0, -2, 0.9);
    plant(4.45, 0, 0.4, 0.9);

    /* ---------- GROUND FLOOR: ENTRANCE, RECEPTION, HR CABIN, SALES, EXIT ---------- */
    let cabinDoor = null;
    {
      const sign = (w, h, pw, ph, fn, x, y, z, ry) =>
        addFlat(
          makeTex(pw, ph, (c) => {
            c.textAlign = "center";
            c.textBaseline = "middle";
            fn(c);
          }),
          w,
          h,
          x,
          y,
          z,
          ry,
          true
        );
      const txt = (c, t, x, y, px, col) => {
        c.fillStyle = col || "#0e2244";
        c.font = `600 ${px}px "Trebuchet MS", sans-serif`;
        c.fillText(t, x, y);
      };
      const chair = (x, z, d) => {
        box(B, 0.5, 0.08, 0.5, x, 0.48, z, dark);
        box(B, 0.5, 0.55, 0.07, x, 0.8, z + d * 0.24, dark);
        box(B, 0.08, 0.45, 0.08, x, 0.23, z, dark);
      };
      const shelf = (x, z, ry) => {
        const g = new THREE.Group();
        g.position.set(x, 0, z);
        g.rotation.y = ry;
        B.add(g);
        box(g, 2, 2.2, 0.3, 0, 1.1, 0, wood);
        for (let r = 0; r < 3; r++) {
          box(g, 1.8, 0.03, 0.05, 0, 0.6 + r * 0.6, 0.18, glow, false);
          for (let i = 0; i < 5; i++) {
            box(
              g,
              0.16,
              0.24 + ((i + r) % 3) * 0.07,
              0.1,
              -0.7 + i * 0.35,
              0.77 + r * 0.6,
              0.19,
              (i + r) % 2 ? white : dark,
              false
            );
          }
        }
      };
      const glassWall = (x, z0, z1) => {
        const m = (z0 + z1) / 2;
        pane(0.03, 2.6, m - z0, x, 1.3, (z0 + m) / 2);
        cabinDoor = pane(0.03, 2.6, z1 - m, x, 1.3, (m + z1) / 2);
        cabinDoor.userData.z = (m + z1) / 2;
        [z0, m, z1].forEach((z) => box(B, 0.06, 2.6, 0.06, x, 1.3, z, dark, false));
        box(B, 0.07, 0.07, z1 - z0, x, 2.6, m, dark, false);
      };

      // Reception backdrop + Growthora Advisory brand board
      box(B, 2.4, 2.6, 0.12, -2, 1.3, 1.6, wood);
      sign(
        2,
        1.2,
        500,
        300,
        (c) => {
          drawLogo(c, 250, 100, 98, true);
          txt(c, "Growthora", 250, 205, 70);
          txt(c, "Advisory", 250, 260, 38);
        },
        -2,
        1.75,
        1.68,
        0
      );
      plant(-3.4, 0, 1.9, 0.9);

      // HR Cabin
      glassWall(-4.15, 1, 4.3);
      shelf(-8.7, 2.2, Math.PI / 2);
      shelf(-6.8, -4.3, 0);
      chair(-7, 1.15, -1);
      chair(-6, 1.15, -1);
      chair(-6.5, 3.15, 1);
      plant(-8.4, 0, 3.8, 1.1);
      sign(1, 0.6, 200, 120, (c) => txt(c, "HR", 100, 60, 90), -4.9, 2, -4.43, 0);

      // Sales Wall
      sign(1.7, 0.6, 340, 120, (c) => txt(c, "Sales", 170, 60, 90), 5.7, 2.2, -4.43, 0);
      [0.3, 0.5, 0.75, 1.05].forEach((h, i) =>
        box(B, 0.16, h, 0.06, 7 + i * 0.24, 1.75 + h / 2, -4.42, i % 2 ? orange : dark, false)
      );
      plant(8.6, 0, 2.2, 0.8);

      // Exit Walkway & Neon Sign
      box(B, 1.5, 0.012, 2.2, 0, 0.008, 3.5, M(0xe8b98a), false);
      sign(
        0.9,
        0.34,
        240,
        90,
        (c) => {
          c.fillStyle = "#14934a";
          c.fillRect(0, 0, 240, 90);
          txt(c, "EXIT", 120, 48, 58, "#fff");
        },
        2.2,
        2.45,
        4.6,
        Math.PI
      );
    }

    addWalker(
      [
        [0, 0, 2.2],
        [2.9, 0, 3.5],
        [2.9, 3.2, -1],
        [0, 3.2, -1.7],
      ],
      0.9,
      40,
      1
    );
    addWalker(
      [
        [-2.9, 3.2, -1],
        [-2.9, 6.4, 3],
        [-2, 6.4, 3.8],
      ],
      0.8,
      41,
      0
    );
    const visitor = addWalker(
      [
        [0, -H, 14],
        [0, -H, 10.4],
        [0, 0, 6.3],
        [0, 0, 3.6],
        [-0.7, 0, 3.9],
      ],
      1.1,
      42,
      0
    );
    addWalker(
      [
        [-1.6, 0, -3],
        [-1.6, 0, 1.2],
      ],
      0.7,
      43,
      2
    );

    const rp = makePersonHost();
    function makePersonHost() {
      return person(false, 44);
    }
    rp.g.position.set(-1.2, 0, 2.25);
    B.add(rp.g);

    /* ---------- FIRST FLOOR: OPERATIONS, CONFERENCE (ANIMATED LED), DIGITAL MARKETING ---------- */
    let ledDraw = () => {};
    {
      const Y = 3.2;
      const sign = (w, h, pw, ph, fn, x, y, z, ry) =>
        addFlat(
          makeTex(pw, ph, (c) => {
            c.textAlign = "center";
            c.textBaseline = "middle";
            fn(c);
          }),
          w,
          h,
          x,
          y,
          z,
          ry,
          true
        );
      const txt = (c, t, x, y, px, col) => {
        c.fillStyle = col || "#0e2244";
        c.font = `600 ${px}px "Trebuchet MS", sans-serif`;
        c.fillText(t, x, y);
      };

      // Digital Marketing
      sign(2.6, 0.65, 520, 130, (c) => txt(c, "Digital Marketing", 260, 65, 60), 6.3, Y + 2.25, -4.43, 0);
      const mega = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.55, 16), orange);
      mega.position.set(4.65, Y + 2.25, -4.25);
      mega.rotation.z = Math.PI / 2;
      B.add(mega);
      box(B, 0.08, 1.4, 2.6, 8.85, Y + 1.5, -1.6, white);
      [0.35, 0.55, 0.5, 0.75, 1].forEach((h, i) =>
        box(B, 0.03, h, 0.28, 8.79, Y + 0.95 + h / 2, -0.65 - i * 0.45, i % 2 ? dark : orange, false)
      );
      plant(8.4, Y, 0.9, 1);

      // Operations Centre Room
      sign(
        2,
        0.47,
        600,
        140,
        (c) => {
          c.fillStyle = "#e9660c";
          c.fillRect(0, 128, 600, 8);
          txt(c, "OPERATIONS", 300, 62, 88);
        },
        0,
        Y + 2.45,
        -4.43,
        0
      );
      addFlat(
        makeTex(720, 160, (c) => {
          c.fillStyle = "#0e2244";
          c.fillRect(0, 0, 720, 160);
          c.textAlign = "left";
          c.fillStyle = "#fff";
          c.font = '600 22px "Trebuchet MS", sans-serif';
          c.fillText("Operations dashboard", 18, 30);
          c.fillStyle = "#8fa3c8";
          c.font = '14px "Trebuchet MS", sans-serif';
          c.fillText("Illustrative figures", 560, 30);
          [
            ["Tasks done", "1,248"],
            ["On-time", "98%"],
            ["Open items", "36"],
            ["Client rating", "4.8/5"],
          ].forEach(([k, v], i) => {
            c.fillStyle = "#ffc48a";
            c.font = '17px "Trebuchet MS", sans-serif';
            c.fillText(k, 24 + i * 172, 84);
            c.fillStyle = "#fff";
            c.font = '600 38px "Trebuchet MS", sans-serif';
            c.fillText(v, 24 + i * 172, 128);
          });
        }),
        3.6,
        0.8,
        0,
        Y + 1.75,
        -4.46,
        0
      );

      [-1.6, 1.6].forEach((x) => {
        box(B, 1, 0.55, 0.35, x, Y + 2.5, -4.3, wood);
        box(B, 0.96, 0.02, 0.02, x, Y + 2.5, -4.12, dark, false);
      });
      [-1.45, 1.45].forEach((x) => {
        box(B, 0.6, 1.85, 0.4, x, Y + 0.93, -2.3, wood);
        box(B, 0.02, 1.7, 0.02, x, Y + 0.93, -2.09, dark, false);
      });
      box(B, 3.8, 0.04, 0.4, 0, Y + 2.86, -3.5, glow, false);
      lp(0, Y + 2.5, -3, 0.4, 7);

      [-1.8, -1.08, -0.36, 0.36, 1.08, 1.8].forEach((x, i) => {
        box(B, 0.7, 0.06, 0.5, x, Y + 0.76, -3.95, white);
        box(B, 0.06, 0.74, 0.4, x, Y + 0.37, -3.95, dark);
        box(B, 0.46, 0.3, 0.03, x, Y + 1.04, -4.1, dark, false);
        box(B, 0.41, 0.25, 0.01, x, Y + 1.04, -4.08, screen, false);
        box(B, 0.05, 0.12, 0.05, x, Y + 0.86, -4.1, dark, false);
        box(B, 0.3, 0.015, 0.1, x, Y + 0.8, -3.8, dark, false);
        box(B, 0.1, 0.02, 0.14, x + 0.25, Y + 0.8, -3.82, i % 2 ? orange : dark, false);
        const p = person(true, pid++);
        p.g.position.set(x, Y, -3.3);
        p.g.rotation.y = Math.PI;
        B.add(p.g);
        seatedP.push(p);
        box(B, 0.4, 0.06, 0.4, x, Y + 0.46, -3.3, dark, false);
        box(B, 0.4, 0.45, 0.05, x, Y + 0.72, -3.07, dark, false);
      });

      [-2.2, 2.2].forEach((x) => {
        pane(0.03, 2.6, 2.5, x, Y + 1.3, -3.25);
        box(B, 0.06, 2.6, 0.06, x, Y + 1.3, -2, dark, false);
        box(B, 0.06, 0.06, 2.5, x, Y + 2.6, -3.25, dark, false);
      });
      [-1.4, 1.4].forEach((x) => pane(1.6, 2.6, 0.03, x, Y + 1.3, -2));
      box(B, 4.4, 0.07, 0.07, 0, Y + 2.6, -2, dark, false);
      plant(2, Y, -2.35, 0.6);
      plant(-2, Y, -2.9, 0.6);

      // Conference Room + Live Animated Presentation Screen
      box(B, 1.4, 0.09, 3.8, -6.6, Y + 0.76, -0.8, wood);
      [-2, 0.4].forEach((z) => box(B, 0.5, 0.72, 0.3, -6.6, Y + 0.36, z, white));
      for (const sd of [-1, 1]) {
        for (const z of [-2.1, -0.8, 0.5]) {
          const x = -6.6 + sd;
          const p = person(true, pid++);
          p.g.position.set(x, Y, z);
          p.g.rotation.y = (-sd * Math.PI) / 2;
          B.add(p.g);
          seatedP.push(p);
          box(B, 0.46, 0.06, 0.46, x, Y + 0.46, z, dark, false);
          box(B, 0.06, 0.55, 0.46, x + sd * 0.27, Y + 0.78, z, dark, false);
          box(B, 0.28, 0.02, 0.4, -6.6 + sd * 0.45, Y + 0.82, z, dark, false);
        }
      }
      plant(-8.4, Y, 1.8, 1.1);
      plant(-8.4, Y, -4, 1.1);
      lp(-6.6, Y + 2.6, -1, 0.6, 8);
      box(B, 4.4, 2.45, 0.08, -6.6, Y + 1.75, -4.46, dark, false);
      pane(0.03, 2.6, 3.3, -4.15, Y + 1.3, 2.65);
      box(B, 0.07, 0.07, 3.3, -4.15, Y + 2.6, 2.65, dark, false);
      [1, 4.3].forEach((z) => box(B, 0.06, 2.6, 0.06, -4.15, Y + 1.3, z, dark, false));

      const cvLed = document.createElement("canvas");
      cvLed.width = 640;
      cvLed.height = 350;
      const gCtx = cvLed.getContext("2d");
      const lt = new THREE.CanvasTexture(cvLed);
      lt.colorSpace = THREE.SRGBColorSpace;
      textures.push(lt);
      addFlat(lt, 4.2, 2.3, -6.6, Y + 1.75, -4.4, 0, false);

      let lastLed = -1;
      ledDraw = (t) => {
        if (t - lastLed < 0.1) return;
        lastLed = t;
        const n = Math.floor(t / 4) % 3;
        const k = Math.min(1, (t % 4) / 2.5);
        gCtx.fillStyle = "#0e2244";
        gCtx.fillRect(0, 0, 640, 350);
        gCtx.textAlign = "left";
        gCtx.fillStyle = "#fff";
        gCtx.font = '600 26px "Trebuchet MS", sans-serif';
        gCtx.fillText("Growthora Advisory: growth and achievements", 24, 40);
        gCtx.fillStyle = "#ffc48a";
        gCtx.font = '600 30px "Trebuchet MS", sans-serif';
        gCtx.fillText(["Company growth", "Business strategy", "Milestones"][n], 230, 95);
        if (n === 0) {
          gCtx.fillStyle = "#7be07b";
          gCtx.font = '600 26px "Trebuchet MS", sans-serif';
          gCtx.fillText("+38% YoY growth", 240, 334);
          [50, 80, 70, 115, 140, 175].forEach((v, i) => {
            gCtx.fillStyle = "#e9660c";
            gCtx.fillRect(240 + i * 60, 300 - v * k, 38, v * k);
          });
        } else {
          ["Listen to the client", "Plan the route", "Deliver and review"].forEach((x, i) => {
            if (k > i * 0.3) {
              gCtx.fillStyle = "#e9660c";
              gCtx.fillRect(240, 135 + i * 55, 22, 22);
              gCtx.fillStyle = "#fff";
              gCtx.font = '24px "Trebuchet MS", sans-serif';
              gCtx.fillText(x, 278, 154 + i * 55);
            }
          });
        }
        gCtx.fillStyle = "#9a6a45";
        gCtx.beginPath();
        gCtx.arc(105, 130, 34, 0, Math.PI * 2);
        gCtx.fill();
        gCtx.fillStyle = "#f2efe8";
        gCtx.fillRect(62, 170, 86, 92);
        gCtx.fillStyle = "#14161a";
        gCtx.fillRect(62, 262, 86, 58);
        if (LOGO.naturalWidth) {
          const lk = 36 / Math.max(LOGO.naturalWidth, LOGO.naturalHeight);
          gCtx.drawImage(LOGO, 114, 184, LOGO.naturalWidth * lk, LOGO.naturalHeight * lk);
        }
        gCtx.strokeStyle = "#f2efe8";
        gCtx.lineWidth = 18;
        gCtx.beginPath();
        gCtx.moveTo(140, 190);
        gCtx.lineTo(195, 165 + Math.sin(t * 3) * 25);
        gCtx.stroke();
        gCtx.fillStyle = "#7a2f2f";
        gCtx.fillRect(78, 143, 54, 3 + Math.abs(Math.sin(t * 9)) * 6);
        gCtx.fillStyle = "#8fa3c8";
        gCtx.font = '16px "Trebuchet MS", sans-serif';
        gCtx.fillText("Illustrative chart", 480, 335);
        lt.needsUpdate = true;
      };
      ledDraw(0);
    }

    /* ---------- TOP FLOOR: BRANCH MANAGER, SUB MANAGER, FOUNDER CABIN ---------- */
    {
      const Y = 6.4;
      const sign = (w, h, pw, ph, fn, x, y, z) =>
        addFlat(
          makeTex(pw, ph, (c) => {
            c.textAlign = "center";
            c.textBaseline = "middle";
            fn(c);
          }),
          w,
          h,
          x,
          y,
          z,
          0,
          true
        );
      const txt = (c, t, x, y, px, col) => {
        c.fillStyle = col || "#0e2244";
        c.font = `600 ${px}px "Trebuchet MS", sans-serif`;
        c.fillText(t, x, y);
      };
      const navy = M(0x0e2244);
      const chair = (x, z, d, m = dark, h = 0.55) => {
        box(B, 0.5, 0.08, 0.5, x, Y + 0.48, z, m);
        box(B, 0.5, h, 0.08, x, Y + 0.52 + h / 2, z + d * 0.25, m);
        box(B, 0.08, 0.45, 0.08, x, Y + 0.23, z, dark);
      };
      const shelf = (x, z, ry, w = 2) => {
        const g = new THREE.Group();
        g.position.set(x, Y, z);
        g.rotation.y = ry;
        B.add(g);
        box(g, w, 2.3, 0.28, 0, 1.15, 0, wood);
        for (let r = 0; r < 3; r++) {
          box(g, w - 0.2, 0.03, 0.05, 0, 0.6 + r * 0.62, 0.17, glow, false);
          for (let i = 0; i < 4; i++) {
            box(
              g,
              0.16,
              0.22 + ((i + r) % 3) * 0.08,
              0.1,
              (i - 1.5) * w * 0.2,
              0.76 + r * 0.62,
              0.18,
              (i + r) % 2 ? white : dark,
              false
            );
          }
        }
      };
      const glassWall = (x, z0, z1) => {
        pane(0.03, 2.6, z1 - z0, x, Y + 1.3, (z0 + z1) / 2);
        [z0, (z0 + z1) / 2, z1].forEach((z) => box(B, 0.06, 2.6, 0.06, x, Y + 1.3, z, dark, false));
        box(B, 0.07, 0.07, z1 - z0, x, Y + 2.6, (z0 + z1) / 2, dark, false);
      };

      // Branch Manager
      glassWall(-4.15, 1, 4.3);
      shelf(-8.7, 2.2, Math.PI / 2);
      shelf(-6.5, -4.25, 0, 2.6);
      box(B, 2.4, 0.5, 0.06, -6.5, Y + 0.45, 1.48, navy);
      chair(-7, 1.05, -1, navy);
      chair(-6, 1.05, -1, navy);
      chair(-6.5, 3.2, 1, navy, 0.85);
      plant(-8.4, Y, 3.8, 1.1);
      sign(2.4, 0.45, 480, 90, (c) => txt(c, "Branch Manager", 240, 45, 54), -6.5, Y + 2.65, -4.4);

      // Sub Manager
      glassWall(4.15, 0.2, 2.45);
      shelf(8.7, 1, -Math.PI / 2, 1.6);
      shelf(6.5, -4.25, 0, 2);
      box(B, 2.25, 0.04, 1.04, 7, Y + 0.81, 1.2, white, false);
      box(B, 3, 0.012, 2.4, 7, Y + 0.01, 1.1, M(0xf0c9a0), false);
      chair(6.55, 0.3, -1, white);
      chair(7.45, 0.3, -1, white);
      chair(7, 2.3, 1, orange, 0.75);
      plant(8.4, Y, -0.6, 1);
      sign(2.2, 0.45, 440, 90, (c) => txt(c, "Sub Manager", 220, 45, 54), 6.5, Y + 2.65, -4.4);

      // Client-facing logo walls behind managers
      [
        [-6.5, 4.2, 1.9],
        [7, 2.56, 1.6],
      ].forEach(([x, z, w]) => {
        box(B, w, 2.6, 0.04, x, Y + 1.3, z, wood);
        addFlat(discT, 1.2, 1.2, x, Y + 2, z - 0.03, Math.PI, true);
      });

      // Founder Cabin
      box(B, 3.3, 0.1, 1.3, 0.9, Y + 0.84, 1.4, wood);
      box(B, 3, 0.6, 0.07, 0.9, Y + 0.48, 2.02, wood);
      box(B, 2.8, 0.05, 0.03, 0.9, Y + 0.6, 2.07, glow, false);
      addLap(0.35, Y + 0.91, 1.35, -1);
      chair(0.9, 0.1, -1, dark, 1);
      chair(0.2, 2.3, 1, orange);
      chair(1.6, 2.3, 1, orange);
      box(B, 4.2, 0.012, 3.2, 0.9, Y + 0.01, 1.3, M(0xd9b48c), false);
      shelf(-0.85, -0.9, 0, 1.5);
      shelf(2.8, -0.9, 0, 1.5);
      box(B, 2.1, 2.5, 0.12, 0.9, Y + 1.25, -0.95, wood);
      addFlat(discT, 1, 1, 0.9, Y + 2.03, -0.87, 0, true);
      sign(
        1.5,
        0.8,
        540,
        300,
        (c) => {
          c.fillStyle = "#0e2244";
          c.fillRect(0, 0, 540, 300);
          ["Business analysis", "Company growth", "Office monitoring"].forEach((t, i) =>
            txt(c, t, 270, 35 + i * 42, 30, "#fff")
          );
          [30, 55, 45, 80, 100, 130].forEach((v, i) => {
            c.fillStyle = "#e9660c";
            c.fillRect(105 + i * 58, 285 - v, 36, v);
          });
        },
        0.9,
        Y + 1.12,
        -0.88
      );
      plant(-3.6, Y, 4, 1.3);
      plant(3.6, Y, 1.4, 1.2);
    }

    /* ---------- MANAGEMENT FLOOR CORRIDOR + SLIDING CABIN DOORS ---------- */
    const mDoors = [];
    {
      const Y = 6.4;
      const navy = M(0x0e2244);
      const gold = M(0xc69a45, { metalness: 0.6, roughness: 0.35 });
      const addName = (t, w, x, y, z, ry) =>
        addFlat(
          makeTex(512, 100, (c) => {
            c.fillStyle = "#fff7ee";
            c.fillRect(0, 0, 512, 100);
            c.fillStyle = "#2a1709";
            c.font = '600 46px "Trebuchet MS", sans-serif';
            c.textAlign = "center";
            c.textBaseline = "middle";
            c.fillText(t, 256, 52);
          }),
          w,
          w * 0.195,
          x,
          y,
          z,
          ry,
          false
        );

      const addSlidingDoor = (x, z, w, axis, m, slide, y = Y, exit = false) => {
        const g = new THREE.Group();
        g.position.set(x, y, z);
        if (axis === "z") g.rotation.y = -Math.PI / 2;
        B.add(g);
        const leafGrp = new THREE.Group();
        g.add(leafGrp);
        const p = new THREE.Mesh(new THREE.BoxGeometry(w, 2.3, 0.03), doorM);
        p.position.y = 1.15;
        leafGrp.add(p);
        [-1, 1].forEach((k) => box(leafGrp, 0.08, 2.3, 0.07, k * (w / 2 - 0.04), 1.15, 0, m, false));
        box(leafGrp, w, 0.09, 0.07, 0, 2.26, 0, m, false);
        box(leafGrp, 0.05, 0.4, 0.11, -w / 2 + 0.2, 1.1, 0, gold, false);
        [-1, 1].forEach((k) => box(g, 0.1, 2.4, 0.14, k * (w / 2 + 0.05), 1.2, 0, m));
        box(g, w + 0.2, 0.12, 0.14, 0, 2.4, 0, m);
        mDoors.push({ leaf: leafGrp, x, y, z, slide, exit, o: 0 });
      };

      addSlidingDoor(-4.16, -3, 1.7, "z", navy, 1.6);
      addSlidingDoor(4.16, -3, 1.7, "z", orange, 1.6);
      addSlidingDoor(0.9, 3.45, 1.4, "x", wood, 1.45);
      addSlidingDoor(-4.16, -3, 1.7, "z", navy, 1.6, 3.2);
      addSlidingDoor(4.16, -3, 1.7, "z", orange, 1.6, 3.2);
      addSlidingDoor(0, -2, 1.2, "x", dark, 1.25, 3.2);
      addSlidingDoor(2.2, 4.82, 1.4, "x", M(0x14934a), 1.45, 0, true);

      addName("Entry", 1.2, 0, 2.98, 4.86, 0);
      addName("Exit gate", 1.2, 2.2, 2.75, 4.88, 0);
      addName("Branch Manager", 1.7, -3.85, Y + 2.65, -3, Math.PI / 2);
      addName("Sub Manager", 1.7, 3.85, Y + 2.65, -3, -Math.PI / 2);
      addName("Founder", 1.5, 0.9, Y + 2.75, 3.5, 0);

      const wallX = (x0, x1, z) => {
        const w = x1 - x0;
        const c = (x0 + x1) / 2;
        pane(w, 2.6, 0.03, c, Y + 1.3, z);
        box(B, w, 0.07, 0.07, c, Y + 2.6, z, dark, false);
        [x0, x1].forEach((x) => box(B, 0.06, 2.6, 0.06, x, Y + 1.3, z, dark, false));
      };
      wallX(-1.65, 0.15, 3.45);
      wallX(1.65, 3.75, 3.45);
      wallX(-1.65, 3.75, -1.12);
      pane(0.03, 2.6, 4.57, -1.65, Y + 1.3, 1.165);
      box(B, 0.07, 0.07, 4.57, -1.65, Y + 2.6, 1.165, dark, false);
      box(B, 0.06, 2.6, 0.06, -1.65, Y + 1.3, 1.15, dark, false);
    }

    /* ---------- ROOF ---------- */
    [
      [-7, -1],
      [-5.6, -1.2],
      [-6.2, -2.6],
      [7, 1.5],
    ].forEach(([x, z]) => {
      box(B, 1.3, 0.9, 1.1, x, 10.05, z, M(0xcfd3d6, { metalness: 0.6, roughness: 0.4 }));
      const f = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.05, 16), dark);
      f.position.set(x, 10.52, z);
      B.add(f);
    });
    box(B, 5, 1.5, 2.2, 2.2, 10.4, -2.2, M(0x3a3f45, { metalness: 0.5 }));
    for (let i = 0; i < 8; i++) {
      box(B, 4.7, 0.05, 0.02, 2.2, 9.8 + i * 0.17, -1.07, M(0x6b7178), false);
    }

    /* ---------- DEPARTMENTS & EXECUTIVES ---------- */
    const lab = (t) =>
      makeTex(512, 110, (c) => {
        c.fillStyle = "#fff7ee";
        c.fillRect(0, 0, 512, 110);
        c.fillStyle = "#e9660c";
        c.fillRect(0, 0, 14, 110);
        c.fillStyle = "#2a1709";
        c.font = '600 38px "Trebuchet MS", sans-serif';
        c.textBaseline = "middle";
        c.fillText(t, 32, 55);
      });

    const execs = [];
    Object.keys(FLOOR_PLAN).forEach((id, i) => {
      const g = deptGeo(id);
      const y = FLOOR_PLAN[id].y;
      const [dx, dz] = g.desk;
      if (id !== "conf" && id !== "sales" && id !== "design") {
        box(B, 2.2, 0.07, 1, dx, y + 0.76, dz, wood);
        box(B, 0.15, 0.74, 0.8, dx, y + 0.37, dz, dark);
        box(B, 0.5, 0.32, 0.04, dx + 0.6, y + 1, dz, screen, false);
        addFlat(
          lab(DEPTS[id].n),
          1.7,
          0.37,
          dx - 0.1,
          y + 1.05,
          dz,
          FLOOR_PLAN[id].s === "L" || FLOOR_PLAN[id].s === "R" ? Math.PI : 0,
          false
        );
      }
      const ex = person(false, 70 + i);
      ex.g.position.set(g.ex[0], y, g.ex[1]);
      ex.g.rotation.y = g.erot;
      if (id === "conf") ex.g.position.set(-8.2, y, -3.3);
      if (id === "design") ex.g.position.set(-1.95, y, -2.4);
      if (id === "sales") ex.g.position.set(4.5, 0, 1.7);
      B.add(ex.g);
      execs.push({ p: ex, id });
    });

    const totalEmployees = seatedP.length + walkers.length + 1;
    queueMicrotask(() => setEmpCount(totalEmployees));

    // Visitor (Client) + Marker
    const client = person(false, 60);
    client.g.visible = false;
    B.add(client.g);
    part(client.aR, UB, dark, 0.3, 0.2, 0.08, 0, -0.6, 0.1);
    const marker = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.28, 8),
      new THREE.MeshBasicMaterial({ color: 0xff7a1a })
    );
    marker.rotation.x = Math.PI;
    client.g.add(marker);

    // Guided tour helpers & state
    const host = rp;
    const P = (a) => new THREE.Vector3(...a);
    const face = (o, p) => {
      o.rotation.y = Math.atan2(p.x - o.position.x, p.z - o.position.z);
    };
    const moveChar = (p, pos, on, d) => {
      if (on) face(p.g, pos);
      p.g.position.copy(pos);
      const s = on ? Math.sin(d * 5) * 0.6 : 0;
      p.lL.rotation.x = s;
      p.lR.rotation.x = -s;
      p.aL.rotation.x = -s * 0.7;
      p.aR.rotation.x = s * 0.7;
    };

    const tour = {
      state: "TOUR_OUTSIDE",
      cur: 0,
      done: 0,
      idx: -1,
      review: false,
      left: false,
      hold: 0,
      wait: 0,
      yaw: 0,
      pitch: 0,
      gate: false,
      talk: false,
      curId: "out0",
      trail: [],
      cum: [0],
      hs: 0,
      vs: 0,
      dOpen: 0,
      tP: new THREE.Vector3(0, 4.6, 25.5),
      tL: new THREE.Vector3(0, 5.15, 4.7),
      look: new THREE.Vector3(0, 5.15, 4.7),
    };

    const setTrail = (pts) => {
      tour.trail = pts.map(P);
      tour.cum = [0];
      for (let i = 1; i < tour.trail.length; i++) {
        tour.cum.push(tour.cum[i - 1] + tour.trail[i].distanceTo(tour.trail[i - 1]));
      }
    };
    const len = () => tour.cum[tour.cum.length - 1] || 0;
    const at = (s) => {
      const clamped = cl(s, 0, len());
      let i = 1;
      while (i < tour.cum.length - 1 && clamped > tour.cum[i]) i++;
      return tour.trail[i - 1]
        .clone()
        .lerp(
          tour.trail[i],
          (clamped - tour.cum[i - 1]) / (tour.cum[i] - tour.cum[i - 1] || 1)
        );
    };

    const syncUI = (s, i, d, rev, stopCur) => {
      tour.state = s;
      tour.idx = i;
      tour.done = d;
      tour.review = rev;
      tour.cur = stopCur;
      setTourState(s);
      setTourIdx(i);
      setTourDone(d);
      setCurStopIdx(stopCur);

      let locTxt;
      if (s === "TOUR_COMPLETE") locTxt = "Tour complete";
      else if (i < 0) locTxt = "Current location: Main entrance";
      else {
        const namePart =
          i === 9
            ? s === "TOUR_EXIT"
              ? "Exit gate"
              : s === "TOUR_RECEPTION_FAREWELL"
                ? "Reception · Farewell"
                : "Returning to Reception"
            : TOUR_NAMES[i] || "Exit";
        locTxt = `Current location: ${namePart}${rev ? " (revisit)" : ""} · ${i + 1} of ${TOUR_NAMES.length}`;
      }
      setWhereText(locTxt);
    };

    const setupStopView = (stopIdx) => {
      const F = TOUR_LOOK_TARGETS[stopIdx];
      const v = TOUR_VPS[stopIdx];
      tour.hold = tour.review
        ? stopIdx < tour.done
          ? 4
          : 5
        : TOUR_HOLDS[stopIdx];
      tour.yaw = Math.atan2(F[0] - v[0], F[1] - v[2]);
      tour.pitch = -0.08;
    };

    const greet = () => {
      tour.curId = "rcp";
      tour.talk = false;
      const rev = tour.cur >= tour.done ? false : tour.review;
      syncUI("TOUR_RECEPTION", 0, tour.done, rev, 0);
      face(host.g, client.g.position);
      face(client.g, host.g.position);
      say(
        tour.done
          ? "Welcome back to reception."
          : "Welcome to Growthora Advisory. It’s a pleasure to have you here. Let me show you around our office."
      );
      setupStopView(0);
    };

    const arrive = () => {
      if (tour.state === "TOUR_ENTER") {
        tour.cur = 0;
        greet();
      } else if (tour.state === "TOUR_EXIT") {
        tour.gate = false;
        tour.talk = false;
        syncUI("TOUR_COMPLETE", TOUR_NAMES.length, TOUR_NAMES.length, false, tour.cur);
        say("Thank you for visiting Growthora Advisory. Tour complete.");
      } else {
        const idxNum = Number(tour.state.slice(5));
        if (!idxNum) {
          greet();
          return;
        }
        const st = TOUR_STOPS[idxNum - 1];
        const nextDone = Math.max(tour.done, idxNum);
        const rev = idxNum >= nextDone ? false : tour.review;
        tour.curId = st[4];
        syncUI(st[0], idxNum, nextDone, rev, idxNum);
        face(host.g, client.g.position);
        face(client.g, host.g.position);
        const execObj = execs.find((x) => x.id === tour.curId);
        if (execObj) {
          face(execObj.p.g, client.g.position);
          tour.talk = true;
        }
        say(st[3]);
        setupStopView(idxNum);
      }
    };

    const goToStop = (n) => {
      const fwd = n > tour.cur;
      const pts = fwd
        ? TOUR_STOPS[n - 1][2]
        : [...TOUR_STOPS[tour.cur - 1][2]]
            .reverse()
            .concat(n ? [TOUR_STOPS[n - 1][2].slice(-1)[0]] : []);
      if (!tour.left) {
        setTrail(pts);
        tour.hs = 0;
        tour.vs = tour.cum[2];
        tour.left = true;
      } else {
        const back = [];
        for (let q = tour.vs; q < tour.hs - 0.05; q += 0.25) back.push(at(q).toArray());
        back.push(host.g.position.toArray());
        setTrail(
          back.concat(pts.filter((p, i) => i > 0 || P(p).distanceTo(host.g.position) > 0.1))
        );
        tour.vs = 0;
        tour.hs = tour.cum[back.length - 1];
      }
      tour.talk = false;
      setConsultDept(null);
      syncUI(`WALK:${n}`, n, tour.done, tour.review, tour.cur);
      if (n === 9) {
        say("Thank you for visiting Growthora Advisory. Let me show you to the exit.");
      } else {
        say("");
      }
    };

    const openExitGate = () => {
      tour.talk = false;
      setConsultDept(null);
      syncUI("TOUR_EXIT", TOUR_NAMES.length - 1, tour.done, tour.review, tour.cur);
      say("Goodbye, and see you again soon.");
      setTrail([
        client.g.position.toArray(),
        [0.4, 0, 4.1],
        [2.2, 0, 4.1],
        [2.2, 0, 6.3],
        [2.2, -0.8, 11],
        [2.2, -0.8, 13],
      ]);
      tour.vs = -2.6;
    };

    const resetTour = () => {
      visitor.g.visible = false;
      setTrail([
        [0, -0.8, 14.5],
        [0, -0.8, 11],
        [0, 0, 6.3],
        [0, 0, 3.8],
        [0.4, 0, 3.8],
      ]);
      tour.vs = 3.5;
      tour.hs = 0;
      tour.left = false;
      tour.gate = false;
      tour.talk = false;
      tour.curId = "out0";
      client.g.visible = true;
      marker.visible = true;
      client.g.position.copy(at(tour.vs));
      client.g.rotation.y = Math.PI;
      host.g.position.set(-1.2, 0, 2.25);
      host.g.rotation.y = 0;
      execs.forEach((x) => {
        x.p.g.rotation.y = deptGeo(x.id).erot;
      });
      const aspPad = cam.aspect < 1.35 ? (1.35 - cam.aspect) * 14 : 0;
      cam.position.set(0, 4.6, 25.5 + aspPad);
      tour.tP.set(0, 4.6, 25.5 + aspPad);
      tour.tL.set(0, 5.15, 4.7);
      tour.look.set(0, 5.15, 4.7);
      setConsultDept(null);
      syncUI("TOUR_OUTSIDE", -1, 0, false, 0);
      say(
        "Welcome to Growthora Advisory. Take a guided tour of our workplace and discover the teams behind our growth."
      );
    };

    const startTour = () => {
      if (tour.state !== "TOUR_OUTSIDE") return;
      tour.gate = true;
      tour.wait = 2.2;
      syncUI("TOUR_GATE_OPEN", -1, 0, false, 0);
      say("");
    };

    const nextStop = () => {
      if (tour.cur < 8) {
        goToStop(tour.cur + 1);
      } else if (tour.cur === 8) {
        goToStop(9);
      } else {
        openExitGate();
      }
    };

    const goBackStop = () => {
      if (tour.cur <= 0) return;
      tour.review = true;
      goToStop(tour.cur - 1);
    };

    simRef.current = { startTour, resetTour, goBackStop, setConsultOpen: (v) => (tour.panelOpen = v) };

    const stepWalker = (w, dt) => {
      if (w.wait > 0) {
        w.wait -= dt;
        w.p.lL.rotation.x = 0;
        w.p.lR.rotation.x = 0;
        w.p.aL.rotation.x = 0;
        w.p.aR.rotation.x = 0;
        return;
      }
      w.s += w.dir * w.speed * dt;
      if (w.s >= w.L) {
        w.s = w.L;
        w.dir = -1;
        w.wait = 1.5;
      }
      if (w.s <= 0) {
        w.s = 0;
        w.dir = 1;
        w.wait = 1.5;
      }
      let kSeg = w.seg[w.seg.length - 1];
      for (const q of w.seg) {
        if (w.s <= q.s + q.l) {
          kSeg = q;
          break;
        }
      }
      w.g.position.lerpVectors(kSeg.a, kSeg.b, (w.s - kSeg.s) / kSeg.l);
      w.g.rotation.y = Math.atan2(
        (kSeg.b.x - kSeg.a.x) * w.dir,
        (kSeg.b.z - kSeg.a.z) * w.dir
      );
      const sw = Math.sin(w.s * 6) * 0.6;
      w.p.lL.rotation.x = sw;
      w.p.lR.rotation.x = -sw;
      w.p.aL.rotation.x = -sw * 0.7;
      w.p.aR.rotation.x = sw * 0.7;
    };

    const resize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let dx = null;
    let dy = 0;
    const onPointerDown = (e) => {
      dx = e.clientX;
      dy = e.clientY;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };
    const onPointerUp = () => {
      dx = null;
      canvas.style.cursor = "grab";
    };
    const onPointerMove = (e) => {
      if (dx !== null) {
        tour.yaw += (e.clientX - dx) * 0.005;
        tour.pitch = cl(tour.pitch + (e.clientY - dy) * 0.004, -1.3, 1.3);
        dx = e.clientX;
        dy = e.clientY;
      }
    };
    const onKeyDown = (e) => {
      if (!/^TOUR_(?!OUTSIDE|GATE|ENTER|EXIT|COMPLETE)/.test(tour.state)) return;
      if (e.key === "ArrowLeft") tour.yaw += 0.08;
      else if (e.key === "ArrowRight") tour.yaw -= 0.08;
      else if (e.key === "ArrowUp") tour.pitch = cl(tour.pitch - 0.06, -1.3, 1.3);
      else if (e.key === "ArrowDown") tour.pitch = cl(tour.pitch + 0.06, -1.3, 1.3);
      else return;
      e.preventDefault();
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("keydown", onKeyDown);

    resetTour();

    const clk = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(clk.getDelta(), 0.05);
      const t = clk.elapsedTime;
      const nowSec = performance.now() / 1000;

      seatedP.forEach((p) => {
        p.aL.rotation.x = -1.1 + Math.sin(t * 9 + p.ph) * 0.1;
        p.aR.rotation.x = -1.1 + Math.cos(t * 11 + p.ph) * 0.1;
        p.b.rotation.x = Math.sin(t * 0.8 + p.ph) * 0.03;
      });
      idle.forEach((p) => {
        p.aR.rotation.x = -0.8 + Math.sin(t * 2.5 + p.ph) * 0.35;
        p.b.rotation.y = Math.sin(t * 0.7 + p.ph) * 0.15;
      });
      execs.forEach((x) => {
        const a = tour.talk && x.id === tour.curId ? 1 : 0.25;
        x.p.aR.rotation.x = -0.5 + Math.sin(t * 3 + x.p.ph) * 0.4 * a;
        x.p.aL.rotation.x = -0.3 + Math.sin(t * 2.4 + 1) * 0.3 * a;
        x.p.b.rotation.y = Math.sin(t * 0.8 + x.p.ph) * 0.08 * a;
      });
      walkers.forEach((w) => stepWalker(w, dt));
      marker.position.y = 2 + Math.sin(t * 4) * 0.06;

      // LED chart & Sales headsets animation
      ledDraw(nowSec);
      salesP.forEach((p, i) => {
        if (i % 3 === 1) {
          p.aL.rotation.x = -0.55;
          p.aR.rotation.x = -0.55;
        } else if (i % 3 === 2) {
          p.g.rotation.y = Math.PI + (i % 2 ? 0.7 : -0.7);
          p.aR.rotation.x = -1 + Math.sin(t * 3 + i) * 0.4;
        }
      });

      // Sliding corridor/cabin doors + HR cabin door
      mDoors.forEach((d) => {
        const near = d.exit
          ? tour.state === "TOUR_EXIT" && Math.abs(client.g.position.z - 4.7) < 1.8
          : [client, host].some(
              (p) =>
                Math.abs(p.g.position.y - d.y) < 0.5 &&
                Math.hypot(p.g.position.x - d.x, p.g.position.z - d.z) < 1.4
            );
        d.o = cl(d.o + (near ? dt * 3 : -dt * 3), 0, 1);
        d.leaf.position.x = d.o * d.slide;
      });
      if (cabinDoor) {
        const nearHR = [client, host].some(
          (p) => Math.abs(p.g.position.x + 4.15) < 1 && p.g.position.y < 1 && p.g.position.z > 2.4
        );
        const cd = cabinDoor.userData;
        cd.o = cl((cd.o || 0) + (nearHR ? dt * 3 : -dt * 3), 0, 1);
        cabinDoor.position.z = cd.z - cd.o * 1.5;
      }

      // Main entrance double doors
      const nearGate = tour.gate;
      tour.dOpen += ((nearGate ? 1 : 0) - tour.dOpen) * Math.min(1, dt * 3.5);
      doors[0].position.x = -(0.6 + tour.dOpen * 1.15);
      doors[1].position.x = 0.6 + tour.dOpen * 1.15;
      sensorMat.color.setHex(nearGate ? 0x30e060 : 0xff4020);

      // Tour Step Machine
      const c = client.g.position;
      const h = host.g.position;
      const walking = tour.state.startsWith("WALK:");

      if (tour.state === "TOUR_GATE_OPEN") {
        tour.wait -= dt;
        if (tour.wait <= 0) {
          syncUI("TOUR_ENTER", -1, 0, false, 0);
        }
      }

      if (tour.state === "TOUR_ENTER" || tour.state === "TOUR_EXIT") {
        if (tour.state === "TOUR_EXIT" && tour.vs < 0) {
          tour.vs += dt;
          const shake = -1.35 + Math.sin(t * 12) * 0.12;
          client.aR.rotation.x = shake;
          host.aR.rotation.x = shake;
          if (tour.vs >= 0) tour.vs = 0;
        } else {
          tour.vs = Math.min(len(), tour.vs + dt * 1.7);
          moveChar(client, at(tour.vs), true, tour.vs);
          tour.gate = tour.state === "TOUR_ENTER" && Math.abs(c.z - 4.7) < 1.8;
          if (tour.state === "TOUR_EXIT") {
            face(host.g, c);
            host.aR.rotation.x = -2.6 + Math.sin(t * 7) * 0.35;
          }
          if (tour.vs >= len()) arrive();
        }
      } else if (walking) {
        if (tour.hs - tour.vs < 2.4) tour.hs = Math.min(len(), tour.hs + dt * 1.6);
        const hm = tour.hs < len() && tour.hs - tour.vs < 2.4;
        moveChar(host, at(tour.hs), hm, tour.hs);
        if (!hm) face(host.g, c);
        const tv = tour.hs - 1.05;
        const vm = tour.vs < tv;
        if (vm) tour.vs = Math.min(tv, tour.vs + dt * 1.7);
        if (tour.vs >= 0 && (vm || tv > tour.cum[1])) {
          moveChar(client, at(tour.vs), vm, tour.vs);
        }
        if (tour.hs >= len() && tour.vs >= tv - 0.02) arrive();
      } else if (
        tour.state === "TOUR_RECEPTION" ||
        tour.state === "TOUR_RECEPTION_FAREWELL"
      ) {
        host.aR.rotation.x = -1.1 + Math.sin(t * 4) * 0.35;
      }

      if (tour.talk && !walking && tour.state !== "TOUR_ENTER" && tour.state !== "TOUR_EXIT") {
        client.aR.rotation.x = -0.5 + Math.sin(t * 3 + 1.5) * 0.35;
        client.aL.rotation.x = -0.3 + Math.sin(t * 2.6) * 0.25;
      }

      // Camera Following
      const aspPad = cam.aspect < 1.35 ? (1.35 - cam.aspect) * 14 : 0;
      let rate = 3;
      let fov = 45;
      client.g.visible = true;
      if (tour.state === "TOUR_OUTSIDE" || tour.state === "TOUR_GATE_OPEN") {
        tour.tP.set(0, 4.6, 25.5 + aspPad);
        tour.tL.set(0, 5.15, 4.7);
      } else if (tour.state === "TOUR_COMPLETE") {
        tour.tP.set(3.2, 4.8, 26.5 + aspPad);
        tour.tL.set(0, 5.15, 4.7);
      } else if (tour.state === "TOUR_ENTER" || walking) {
        const p = at(tour.vs - 2);
        tour.tP.set(p.x, p.y + 2.05 + H, p.z);
        const q = walking ? h : at(tour.vs + 2);
        tour.tL.set((q.x + c.x) / 2, (q.y + c.y) / 2 + 1.1 + H, (q.z + c.z) / 2);
      } else if (tour.state === "TOUR_EXIT") {
        tour.tP.set(1.6, 2.1 + H, 2.2);
        tour.tL.set(c.x * 0.5, c.y + 1.1 + H, c.z);
      } else {
        const v = TOUR_VPS[tour.cur];
        const y = v[1] + 1.65 + H;
        const cp = Math.cos(tour.pitch);
        tour.tP.set(v[0], y, v[2]);
        tour.tL.set(
          v[0] + Math.sin(tour.yaw) * cp * 2,
          y + Math.sin(tour.pitch) * 2,
          v[2] + Math.cos(tour.yaw) * cp * 2
        );
        fov = 68;
        rate = 6;
        client.g.visible = false;
        if (dx === null && !tour.panelOpen) {
          tour.hold -= dt;
          if (tour.hold <= 0) nextStop();
        }
      }

      cam.fov += (fov - cam.fov) * Math.min(1, dt * 3);
      cam.updateProjectionMatrix();

      const k = 1 - Math.exp(-dt * rate);
      cam.position.lerp(tour.tP, k);
      tour.look.lerp(tour.tL, k);
      cam.lookAt(tour.look);
      renderer.render(scene, cam);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      textures.forEach((tx) => tx.dispose());
      renderer.dispose();
      canvas.remove();
    };
  }, [say]);

  useEffect(() => {
    if (simRef.current) simRef.current.setConsultOpen(Boolean(consultDept));
  }, [consultDept]);

  const activeDept = consultDept ? DEPTS[consultDept] : null;
  const isInsideStop = !/^TOUR_(OUTSIDE|COMPLETE)$/.test(tourState);
  const canGoBack =
    /^TOUR_(?!OUTSIDE|GATE|ENTER|EXIT|COMPLETE)/.test(tourState) && !tourState.startsWith("WALK:");

  const handleBookSend = () => {
    const m = bookMobile.trim();
    const e = bookEmail.trim();
    const n = bookName.trim();
    if (!n || !(m || e) || !bookConsent) {
      setBookErr("Please add your name, a mobile or email, and tick consent.");
      return;
    }
    if (e && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) {
      setBookErr("Email looks invalid.");
      return;
    }
    if (
      m &&
      !/^(\+91[\s-]?)?[6-9]\d{9}$/.test(m.replace(/[\s-]/g, "").replace(/^\+91/, "+91"))
    ) {
      setBookErr("Enter a valid 10-digit Indian mobile number.");
      return;
    }
    setBookErr("");
    setBookStatus(
      `Callback requested for ${activeDept.n} (${bookTime}). Our advisory team will contact you, or call 1800 410 2598.`
    );
  };

  return (
    <section
      className={`ighq-hero ${isInsideStop ? "is-inside" : ""}`}
      ref={containerRef}
      aria-label="Growthora HQ Guided Office Tour"
    >
      {/* Top-left Brand Card */}
      <div className="ighq-panel ighq-brand">
        <span className="ighq-eyebrow">Inside Growthora</span>
        <strong>Growthora HQ</strong>
        <span className="ighq-meta">{empCount} employees at work</span>
        <span className="ighq-meta">Drag to look around</span>
      </div>

      {/* Center Location Pill */}
      {isInsideStop && <div className="ighq-panel ighq-where">{whereText}</div>}

      {/* Top-right Tour Progress Checklist */}
      <div className="ighq-panel ighq-prog" aria-label="Growthora office tour progress">
        <strong>Growthora office tour</strong>
        <div className="ighq-prog-list">
          {TOUR_NAMES.map((name, i) => {
            const cls = i === tourIdx ? "is-now" : "";
            const sym =
              i === tourIdx ? "● " : i < tourDone || (i === tourDone && i !== tourIdx) ? "✓ " : "○ ";
            return (
              <div key={name} className={cls}>
                {sym}
                {name}
              </div>
            );
          })}
        </div>
      </div>

      {/* Status / Speech Caption */}
      {caption && (
        <div className="ighq-panel ighq-cap" role="status">
          {caption}
        </div>
      )}

      {/* Department Info Drawer */}
      {consultDept && activeDept && (
        <aside className="ighq-panel ighq-consult" aria-label="Department information">
          <h3>{activeDept.n}</h3>
          <small>{activeDept.fl}</small>
          <p>{activeDept.about}</p>
          <p>
            <strong>Services here:</strong> {activeDept.svc.join(", ")}
          </p>
          <p>No documents are needed for the first conversation.</p>
          <p>
            <strong>Next steps:</strong>
          </p>
          <ol>
            <li>Book a consultation with the expert.</li>
            <li>The expert confirms scope and the exact documents.</li>
            <li>Share documents via the secure, consent-based upload.</li>
          </ol>

          <div className="ighq-form-btns">
            <button
              type="button"
              className="ighq-btn ighq-pri ighq-sm"
              onClick={() => setShowBookForm((v) => !v)}
            >
              Book a consultation
            </button>
            <button
              type="button"
              className="ighq-btn ighq-sm"
              onClick={() => {
                setConsultDept(null);
                setShowBookForm(false);
                setBookErr("");
                setBookStatus("");
              }}
            >
              Close
            </button>
          </div>

          {showBookForm && (
            <div className="ighq-book-box">
              <hr />
              <strong>Request a callback</strong>
              <label htmlFor="hq-bn">Name</label>
              <input id="hq-bn" value={bookName} onChange={(e) => setBookName(e.target.value)} />
              <label htmlFor="hq-bm">Mobile</label>
              <input
                id="hq-bm"
                inputMode="tel"
                value={bookMobile}
                onChange={(e) => setBookMobile(e.target.value)}
              />
              <label htmlFor="hq-be">Email</label>
              <input
                id="hq-be"
                value={bookEmail}
                onChange={(e) => setBookEmail(e.target.value)}
              />
              <label htmlFor="hq-bt">Preferred time</label>
              <select
                id="hq-bt"
                value={bookTime}
                onChange={(e) => setBookTime(e.target.value)}
              >
                <option>Morning</option>
                <option>Afternoon</option>
                <option>Evening</option>
              </select>
              <label className="ighq-consent-label">
                <input
                  type="checkbox"
                  checked={bookConsent}
                  onChange={(e) => setBookConsent(e.target.checked)}
                />
                I agree to Growthora contacting me about this request and storing these details.
              </label>
              {bookErr && <div className="ighq-err">{bookErr}</div>}
              <button
                type="button"
                className="ighq-btn ighq-pri ighq-sm"
                onClick={handleBookSend}
              >
                Send request
              </button>
              {bookStatus && <p className="ighq-note">{bookStatus}</p>}
            </div>
          )}
        </aside>
      )}

      {/* Bottom Dock */}
      <div className="ighq-panel ighq-dock">
        <div className="ighq-dock-row">
          {tourState === "TOUR_OUTSIDE" && (
            <button
              type="button"
              className="ighq-btn ighq-go"
              onClick={() => simRef.current?.startTour()}
            >
              Enter office
            </button>
          )}

          {tourState === "TOUR_COMPLETE" && (
            <button
              type="button"
              className="ighq-btn ighq-go"
              onClick={() => simRef.current?.resetTour()}
            >
              Take the tour again
            </button>
          )}

          {canGoBack && (
            <>
              <button
                type="button"
                className="ighq-btn"
                disabled={curStopIdx === 0}
                style={{ opacity: curStopIdx === 0 ? 0.4 : 1 }}
                onClick={() => simRef.current?.goBackStop()}
              >
                ← Back
              </button>
              <select
                className="ighq-dept-select"
                aria-label="Department information"
                defaultValue=""
                onChange={(e) => {
                  const v = e.target.value;
                  e.target.value = "";
                  if (v) {
                    setConsultDept(v);
                    setShowBookForm(false);
                    setBookErr("");
                    setBookStatus("");
                  }
                }}
              >
                <option value="">Department information</option>
                {TOUR_GROUPS.map(([grp, ids]) => (
                  <optgroup key={grp} label={grp}>
                    {ids.map((id) => (
                      <option key={id} value={id}>
                        {DEPTS[id].n}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </>
          )}

          {(tourState === "TOUR_OUTSIDE" || tourState === "TOUR_COMPLETE") && onScrollExplore && (
            <button type="button" className="ighq-btn" onClick={onScrollExplore}>
              Explore rooms ↓
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
