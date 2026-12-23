import * as THREE from "three";
import hqLogoSrc from "../assets/growthora-official-logo.webp";
import awardCeremonyImg from "../assets/recognition/award.webp";
import awardCertImg from "../assets/recognition/award2.webp";
import recogImg from "../assets/recognition/recog.webp";
import { FLOOR_PLAN, deptGeo } from "./growthoraHqData";

export const H = 0.8;

export function buildGrowthoraHQScene({ renderer, scene, cam, setEmpCount }) {
  const textures = [];
  const registerTex = (t) => {
    textures.push(t);
    return t;
  };
  const loadPhotoTex = (url) => {
    const t = new THREE.TextureLoader().load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    return registerTex(t);
  };

  scene.add(new THREE.HemisphereLight(0xe6f0ff, 0xb8a58f, 0.45));
  const sun = new THREE.DirectionalLight(0xfff0d6, 1.65);
  sun.position.set(16, 28, 22);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  renderer.shadowMap.autoUpdate = false;
  Object.assign(sun.shadow.camera, {
    left: -28,
    right: 28,
    top: 28,
    bottom: -28,
    far: 90,
  });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 2;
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
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xd3edf5,
    transparent: true,
    opacity: 0.13,
    roughness: 0.04,
    metalness: 0.7,
    envMapIntensity: 0.9,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    depthWrite: false,
  });
  const doorM = new THREE.MeshPhysicalMaterial({
    color: 0xcdeaf3,
    transparent: true,
    opacity: 0.2,
    roughness: 0.04,
    metalness: 0.7,
    envMapIntensity: 0.9,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    depthWrite: false,
  });
  const glow = new THREE.MeshBasicMaterial({ color: 0xffe2b0 });
  const grass = M(0x5c9a40, { roughness: 1 });
  const leaf = M(0x3f8a3a, { roughness: 0.9 });
  const trunk = M(0x6b4a2a);

  /* ================= REALISM LAYER: procedural PBR textures, IBL, world-scale UVs ================= */
  let nzs = 1234567;
  const nz = () => ((nzs = (nzs * 16807) % 2147483647) / 2147483647);
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const TX = (w, h, fn, lin = false) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    fn(g, w, h);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = lin ? THREE.NoColorSpace : THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    return registerTex(t);
  };

  const speckle = (g, w, h, n, a, rgb) => {
    for (let i = 0; i < n; i++) {
      g.fillStyle = `rgba(${rgb},${nz() * a})`;
      g.fillRect(nz() * w, nz() * h, 1 + nz() * 2, 1 + nz() * 2);
    }
  };

  const woodTex = (base, rgb) =>
    TX(512, 512, (g, w, h) => {
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 320; i++) {
        const y = nz() * h;
        const a = 0.04 + nz() * 0.12;
        const th = 0.5 + nz() * 2.4;
        const ph = nz() * 6.28;
        const am = 0.8 + nz() * 3.5;
        const fq = 1 + ((nz() * 3) | 0);
        g.strokeStyle = `rgba(${rgb},${a})`;
        g.lineWidth = th;
        [-h, 0, h].forEach((o) => {
          g.beginPath();
          for (let x = 0; x <= w; x += 16) {
            const yy = y + o + Math.sin((x / w) * 6.2832 * fq + ph) * am;
            if (x) g.lineTo(x, yy);
            else g.moveTo(x, yy);
          }
          g.stroke();
        });
      }
      for (let i = 0; i < 14; i++) {
        g.fillStyle = `rgba(${rgb},.03)`;
        g.fillRect(0, nz() * h, w, 2 + nz() * 8);
      }
    });

  const tileTex = (base, vein, grout, n) =>
    TX(512, 512, (g, w, h) => {
      const s = w / n;
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const v = (nz() - 0.5) * 10;
          g.fillStyle = base;
          g.fillRect(i * s, j * s, s, s);
          g.fillStyle = `rgba(${v > 0 ? "255,255,255" : "0,0,0"},${Math.abs(v) / 160})`;
          g.fillRect(i * s, j * s, s, s);
        }
      }
      g.lineCap = "round";
      for (let k = 0; k < 26; k++) {
        g.strokeStyle = `rgba(${vein},${0.03 + nz() * 0.07})`;
        g.lineWidth = 0.6 + nz() * 2.2;
        g.beginPath();
        let x = nz() * w;
        let y = nz() * h;
        g.moveTo(x, y);
        for (let q = 0; q < 5; q++) {
          x += (nz() - 0.3) * 90;
          y += (nz() - 0.5) * 90;
          g.quadraticCurveTo(x + (nz() - 0.5) * 50, y + (nz() - 0.5) * 50, x, y);
        }
        g.stroke();
      }
      g.strokeStyle = grout;
      g.lineWidth = 3;
      for (let i = 0; i <= n; i++) {
        g.beginPath();
        g.moveTo(i * s, 0);
        g.lineTo(i * s, h);
        g.stroke();
        g.beginPath();
        g.moveTo(0, i * s);
        g.lineTo(w, i * s);
        g.stroke();
      }
    });

  const carpetTex = () =>
    TX(256, 256, (g, w, h) => {
      g.fillStyle = "#d8d8d8";
      g.fillRect(0, 0, w, h);
      const d = g.getImageData(0, 0, w, h);
      const a = d.data;
      for (let i = 0; i < a.length; i += 4) {
        const v = (nz() - 0.5) * 54;
        a[i] += v;
        a[i + 1] += v;
        a[i + 2] += v;
      }
      g.putImageData(d, 0, 0);
    });

  const plasterTex = () =>
    TX(256, 256, (g, w, h) => {
      g.fillStyle = "#f4f1ec";
      g.fillRect(0, 0, w, h);
      speckle(g, w, h, 2600, 0.09, "90,80,70");
      speckle(g, w, h, 800, 0.08, "255,255,255");
    });

  const ceilTex = () =>
    TX(256, 256, (g, w, h) => {
      g.fillStyle = "#f3f1ed";
      g.fillRect(0, 0, w, h);
      speckle(g, w, h, 3000, 0.14, "110,110,110");
      g.strokeStyle = "rgba(60,60,60,.45)";
      g.lineWidth = 3;
      g.strokeRect(1, 1, w - 2, h - 2);
      g.strokeStyle = "rgba(255,255,255,.6)";
      g.lineWidth = 1;
      g.strokeRect(4, 4, w - 8, h - 8);
    });

  const concreteTex = () =>
    TX(512, 512, (g, w, h) => {
      g.fillStyle = "#ece7de";
      g.fillRect(0, 0, w, h);
      speckle(g, w, h, 5000, 0.12, "80,75,70");
      for (let i = 0; i < 30; i++) {
        g.fillStyle = `rgba(120,110,100,${nz() * 0.05})`;
        g.beginPath();
        g.arc(nz() * w, nz() * h, 10 + nz() * 40, 0, Math.PI * 2);
        g.fill();
      }
      g.strokeStyle = "rgba(90,85,80,.25)";
      g.lineWidth = 2;
      g.strokeRect(0, 0, w, h);
    });

  const marbleTex = () =>
    TX(512, 512, (g, w, h) => {
      g.fillStyle = "#f6f3ee";
      g.fillRect(0, 0, w, h);
      g.shadowColor = "rgba(120,115,110,.5)";
      g.shadowBlur = 5;
      for (let k = 0; k < 14; k++) {
        g.strokeStyle = `rgba(135,130,125,${0.1 + nz() * 0.25})`;
        g.lineWidth = 0.6 + nz() * 2.4;
        g.beginPath();
        let x = nz() * w;
        let y = 0;
        g.moveTo(x, y);
        while (y < h) {
          x += (nz() - 0.5) * 60;
          y += 20 + nz() * 30;
          g.lineTo(x, y);
        }
        g.stroke();
      }
    });

  const grassTex = () =>
    TX(256, 256, (g, w, h) => {
      g.fillStyle = "#6d9f4b";
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 5000; i++) {
        const l = nz();
        g.fillStyle = `rgba(${(40 + l * 50) | 0},${(100 + l * 70) | 0},${(30 + l * 30) | 0},.55)`;
        g.fillRect(nz() * w, nz() * h, 1, 2 + nz() * 4);
      }
    });

  const paverTex = () =>
    TX(512, 512, (g, w, h) => {
      g.fillStyle = "#d9d0c3";
      g.fillRect(0, 0, w, h);
      const s = 128;
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          const v = (nz() - 0.5) * 18;
          g.fillStyle = `rgba(${v > 0 ? "255,255,255" : "60,50,40"},${Math.abs(v) / 130})`;
          g.fillRect(i * s + ((j % 2) * s) / 2, j * s, s, s);
        }
      }
      speckle(g, w, h, 3000, 0.15, "90,80,70");
      g.strokeStyle = "rgba(80,70,60,.5)";
      g.lineWidth = 2;
      for (let j = 0; j < 4; j++) {
        g.beginPath();
        g.moveTo(0, j * s);
        g.lineTo(w, j * s);
        g.stroke();
        for (let i = 0; i < 4; i++) {
          const o = ((j % 2) * s) / 2;
          g.beginPath();
          g.moveTo(i * s + o, j * s);
          g.lineTo(i * s + o, j * s + s);
          g.stroke();
        }
      }
    });

  const T = {
    wood: woodTex("#f2e3cf", "95,58,26"),
    walnut: woodTex("#d9b894", "60,34,16"),
    tile: tileTex("#f3eee6", "120,105,90", "rgba(160,150,138,.8)", 2),
    carpet: carpetTex(),
    plaster: plasterTex(),
    ceil: ceilTex(),
    conc: concreteTex(),
    marble: marbleTex(),
    grass: grassTex(),
    paver: paverTex(),
  };

  const wuv = (g, w, h, d, s, ox, oy) => {
    const uv = g.attributes.uv;
    const dm = [
      [d, h],
      [d, h],
      [w, d],
      [w, d],
      [w, h],
      [w, h],
    ];
    for (let f = 0; f < 6; f++) {
      for (let v = 0; v < 4; v++) {
        const i = f * 4 + v;
        uv.setXY(i, (uv.getX(i) * dm[f][0]) / s + ox, (uv.getY(i) * dm[f][1]) / s + oy);
      }
    }
  };

  const pbr = (m, o) => {
    Object.assign(m, o);
    if (o.map) m.userData.wuv = o.wuv || 1.2;
    delete m.wuv;
    m.needsUpdate = true;
    return m;
  };

  pbr(wood, {
    map: T.wood,
    color: new THREE.Color(0xcf9f6a),
    roughness: 0.48,
    metalness: 0,
    bumpMap: T.wood,
    bumpScale: 0.25,
  });
  wood.userData.wuv = 1.3;
  pbr(floorM, {
    map: T.tile,
    color: new THREE.Color(0xf4efe7),
    roughness: 0.2,
    metalness: 0.02,
    envMapIntensity: 0.4,
  });
  floorM.userData.wuv = 1.6;
  pbr(wall, { map: T.plaster, roughness: 0.85 });
  wall.userData.wuv = 2;
  pbr(stone, { map: T.conc, roughness: 0.8 });
  stone.userData.wuv = 2;
  pbr(white, { roughness: 0.5 });
  pbr(dark, { roughness: 0.38, metalness: 0.65 });
  pbr(orange, { roughness: 0.32, metalness: 0.02, envMapIntensity: 0.8 });
  pbr(grass, { map: T.grass, roughness: 1, color: new THREE.Color(0xffffff) });
  grass.userData.wuv = 3;

  const MET = {
    chrome: M(0xc8ccd2, { metalness: 1, roughness: 0.16 }),
    steel: M(0xaeb3ba, { metalness: 0.9, roughness: 0.32 }),
    black: M(0x1b1d22, { roughness: 0.55, metalness: 0.2 }),
    plastic: M(0x2a2d33, { roughness: 0.45, metalness: 0.1 }),
    mesh: M(0x3b3f47, { roughness: 0.9 }),
    paper: M(0xfaf8f3, { roughness: 0.9 }),
    ceramic: M(0xf6f4f0, { roughness: 0.25 }),
  };
  const MARBLE = pbr(M(0xffffff, { roughness: 0.12, metalness: 0, envMapIntensity: 1 }), {
    map: T.marble,
  });
  MARBLE.userData.wuv = 1.4;
  const CARPET = pbr(M(0x8d8378, { roughness: 1 }), {
    map: T.carpet,
    bumpMap: T.carpet,
    bumpScale: 1.5,
  });
  CARPET.userData.wuv = 0.28;
  const CEILM = pbr(M(0xffffff, { roughness: 0.95 }), { map: T.ceil });
  CEILM.userData.wuv = 0.6;
  const PAVE = pbr(M(0xffffff, { roughness: 0.85 }), { map: T.paver });
  PAVE.userData.wuv = 2.4;
  const treadM = pbr(M(0xb8895c, { roughness: 0.4 }), { map: T.walnut });
  treadM.userData.wuv = 1.2;

  /* ---------- image-based lighting ---------- */
  {
    const pm = new THREE.PMREMGenerator(renderer);
    const es = new THREE.Scene();
    const sk = TX(8, 256, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      [
        [0, "#5f9be0"],
        [0.32, "#a9d1f2"],
        [0.47, "#eaf3fa"],
        [0.5, "#fff0da"],
        [0.53, "#9a8a78"],
        [1, "#5a5045"],
      ].forEach((a) => gr.addColorStop(a[0], a[1]));
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
    });
    sk.wrapS = THREE.ClampToEdgeWrapping;
    sk.wrapT = THREE.ClampToEdgeWrapping;
    es.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(50, 32, 20),
        new THREE.MeshBasicMaterial({ map: sk, side: THREE.BackSide })
      )
    );
    const bright = (c, w, h, p) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })
      );
      m.material.color.setRGB(...c);
      m.position.set(...p);
      m.lookAt(0, 0, 0);
      es.add(m);
    };
    bright([9, 8, 6.4], 14, 14, [22, 30, 30]);
    bright([3.2, 3.2, 3.3], 20, 8, [0, 8, -34]);
    bright([2.6, 2.6, 2.7], 16, 10, [-35, 10, 5]);
    bright([2.6, 2.5, 2.4], 16, 10, [35, 10, -5]);
    const envRT = pm.fromScene(es, 0.03);
    scene.environment = envRT.texture;
    registerTex(envRT.texture);
    es.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) o.material.dispose();
    });
    pm.dispose();
  }

  /* ---------- sky dome, horizon fog and wide ground ---------- */
  {
    const sk = TX(8, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      [
        [0, "#4f8fdb"],
        [0.3, "#8cc0ee"],
        [0.46, "#d5e8f7"],
        [0.5, "#eef4f8"],
        [0.52, "#dfe8e4"],
        [1, "#dfe8e4"],
      ].forEach((a) => gr.addColorStop(a[0], a[1]));
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
    });
    sk.wrapS = THREE.ClampToEdgeWrapping;
    sk.wrapT = THREE.ClampToEdgeWrapping;
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(250, 32, 20),
      new THREE.MeshBasicMaterial({ map: sk, side: THREE.BackSide, fog: false, depthWrite: false })
    );
    dome.renderOrder = -10;
    dome.name = "skydome";
    scene.add(dome);
    scene.fog = new THREE.Fog(0xdde8ec, 70, 230);
    const gm = grass.clone();
    gm.map = T.grass.clone();
    gm.map.needsUpdate = true;
    gm.map.repeat.set(60, 60);
    registerTex(gm.map);
    gm.userData = {};
    const gnd = new THREE.Mesh(new THREE.CircleGeometry(230, 48), gm);
    gnd.rotation.x = -Math.PI / 2;
    gnd.position.y = -0.32;
    gnd.receiveShadow = true;
    scene.add(gnd);
  }

  const BLOBT = TX(64, 64, (g) => {
    const r = g.createRadialGradient(32, 32, 2, 32, 32, 32);
    r.addColorStop(0, "rgba(0,0,0,.62)");
    r.addColorStop(0.55, "rgba(0,0,0,.28)");
    r.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = r;
    g.fillRect(0, 0, 64, 64);
  });
  BLOBT.wrapS = THREE.ClampToEdgeWrapping;
  BLOBT.wrapT = THREE.ClampToEdgeWrapping;
  const BLOBM = new THREE.MeshBasicMaterial({
    map: BLOBT,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3,
    fog: false,
  });
  const BLOBG = new THREE.CircleGeometry(0.5, 24);
  const blob = (p, x, y, z, w, d) => {
    const m = new THREE.Mesh(BLOBG, BLOBM);
    m.rotation.x = -Math.PI / 2;
    m.scale.set(w, d, 1);
    m.position.set(x, y + 0.024, z);
    m.renderOrder = 1;
    p.add(m);
    return m;
  };

  /* ================= BAKED FURNITURE, PLANTS, STAIRS ================= */
  const mergeG = (a) => {
    let n = 0;
    a.forEach((g) => {
      n += g.attributes.position.count;
    });
    const P = new Float32Array(n * 3);
    const N = new Float32Array(n * 3);
    const U = new Float32Array(n * 2);
    let o = 0;
    a.forEach((g) => {
      P.set(g.attributes.position.array, o * 3);
      N.set(g.attributes.normal.array, o * 3);
      if (g.attributes.uv) U.set(g.attributes.uv.array, o * 2);
      o += g.attributes.position.count;
    });
    const r = new THREE.BufferGeometry();
    r.setAttribute("position", new THREE.BufferAttribute(P, 3));
    r.setAttribute("normal", new THREE.BufferAttribute(N, 3));
    r.setAttribute("uv", new THREE.BufferAttribute(U, 2));
    return r;
  };

  const bake = (g) => {
    const bk = new Map();
    g.children.slice().forEach((o) => {
      if (!o.isMesh) return;
      o.updateMatrix();
      const ge = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      ge.applyMatrix4(o.matrix);
      if (!ge.attributes.uv) {
        ge.setAttribute(
          "uv",
          new THREE.BufferAttribute(new Float32Array(ge.attributes.position.count * 2), 2)
        );
      }
      let a = bk.get(o.material);
      if (!a) bk.set(o.material, (a = []));
      a.push(ge);
      g.remove(o);
    });
    bk.forEach((a, m) => {
      const me = new THREE.Mesh(mergeG(a), m);
      me.castShadow = m !== BLOBM;
      me.receiveShadow = m !== BLOBM;
      if (m === BLOBM) me.renderOrder = 1;
      g.add(me);
    });
    return g;
  };

  const rbox = (w, h, d, r) => {
    const rr = Math.min(r, w / 2.2, h / 2.2, d / 2.2);
    const iw = w - 2 * rr;
    const ih = h - 2 * rr;
    const hw = iw / 2;
    const hh = ih / 2;
    const k = Math.max(rr * 0.5, 0.0005);
    const s = new THREE.Shape();
    s.moveTo(-hw + k, -hh);
    s.lineTo(hw - k, -hh);
    s.quadraticCurveTo(hw, -hh, hw, -hh + k);
    s.lineTo(hw, hh - k);
    s.quadraticCurveTo(hw, hh, hw - k, hh);
    s.lineTo(-hw + k, hh);
    s.quadraticCurveTo(-hw, hh, -hw, hh - k);
    s.lineTo(-hw, -hh + k);
    s.quadraticCurveTo(-hw, -hh, -hw + k, -hh);
    const g = new THREE.ExtrudeGeometry(s, {
      depth: Math.max(d - 2 * rr, 0.0005),
      bevelEnabled: true,
      bevelThickness: rr,
      bevelSize: rr,
      bevelSegments: 2,
      curveSegments: 2,
    });
    g.translate(0, 0, -(d - 2 * rr) / 2);
    return g;
  };

  const uvScale = (g, k) => {
    const u = g.attributes.uv;
    for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / k, u.getY(i) / k);
    return g;
  };

  const mesh = (p, g, m, x, y, z, rx, ry, rz) => {
    const o = new THREE.Mesh(g, m);
    o.position.set(x || 0, y || 0, z || 0);
    o.rotation.set(rx || 0, ry || 0, rz || 0);
    p.add(o);
    return o;
  };
  const BX = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const CY = (a, b, h, s) => new THREE.CylinderGeometry(a, b, h, s || 14);
  const SP = (r, s) => new THREE.SphereGeometry(r, s || 12, s ? Math.max(4, s - 4) : 8);
  const fabM = {};
  const fab = (c) => fabM[c] || (fabM[c] = M(c, { roughness: 0.93, metalness: 0 }));
  const place = (p, o, x, y, z, ry, s) => {
    o.position.set(x, y, z);
    o.rotation.y = ry || 0;
    if (s) o.scale.setScalar(s);
    p.add(o);
    return o;
  };

  /* ---- ergonomic office chair ---- */
  const CHP = {};
  const chairAt = (x, y, z, ry, col = 0x30343c, tall = false, P = B) => {
    const k = `${col}_${Boolean(tall)}`;
    let c = CHP[k];
    if (!c) {
      c = new THREE.Group();
      const f = fab(col);
      for (let i = 0; i < 5; i++) {
        const a = i * 1.2566;
        mesh(c, BX(0.3, 0.022, 0.04), MET.plastic, Math.cos(a) * 0.15, 0.085, Math.sin(a) * 0.15, 0, -a, 0);
        mesh(c, SP(0.026, 8), MET.black, Math.cos(a) * 0.29, 0.03, Math.sin(a) * 0.29);
      }
      mesh(c, CY(0.03, 0.035, 0.3, 10), MET.chrome, 0, 0.26, 0);
      mesh(c, CY(0.05, 0.05, 0.1, 12), MET.black, 0, 0.4, 0);
      mesh(c, rbox(0.28, 0.05, 0.24, 0.012), MET.plastic, 0, 0.385, 0);
      mesh(c, rbox(0.5, 0.075, 0.48, 0.028), f, 0, 0.435, 0.015);
      const bh = tall ? 0.66 : 0.5;
      const by = tall ? 0.84 : 0.76;
      mesh(c, rbox(0.07, 0.3, 0.035, 0.008), MET.plastic, 0, 0.56, -0.215, -0.08);
      mesh(c, rbox(0.44, bh + 0.06, 0.035, 0.02), MET.plastic, 0, by, -0.255, -0.1);
      mesh(c, rbox(0.46, bh, 0.07, 0.03), f, 0, by, -0.225, -0.1);
      if (tall) mesh(c, rbox(0.28, 0.15, 0.06, 0.03), f, 0, by + bh / 2 + 0.14, -0.27, -0.12);
      [-1, 1].forEach((s) => {
        mesh(c, rbox(0.028, 0.2, 0.028, 0.006), MET.plastic, s * 0.27, 0.56, -0.04);
        mesh(c, rbox(0.07, 0.028, 0.28, 0.012), MET.black, s * 0.27, 0.67, -0.02);
      });
      blob(c, 0, 0, 0, 0.95, 0.95);
      bake(c);
      CHP[k] = c;
    }
    return place(P, c.clone(), x, y, z, ry);
  };

  /* ---- desk ---- */
  const DKP = {};
  const deskAt = (x, y, z, ry, w, d, o = {}, P = B) => {
    const k = [w, d, o.dr || "", o.top || "wood", o.leg || "dark"].join("_");
    let g = DKP[k];
    if (!g) {
      g = new THREE.Group();
      const topM = o.top === "white" ? white : wood;
      const legM = o.leg === "white" ? white : MET.steel;
      const top = rbox(w, 0.04, d, 0.012);
      if (o.top !== "white") uvScale(top, 1.3);
      mesh(g, top, topM, 0, 0.74, 0);
      if (!o.dr) {
        [-1, 1].forEach((s) =>
          mesh(g, rbox(0.04, 0.72, d - 0.1, 0.008), legM, s * (w / 2 - 0.07), 0.36, 0)
        );
      } else {
        const s = o.dr === "L" ? -1 : 1;
        const px = s * (w / 2 - 0.24);
        mesh(g, rbox(0.4, 0.68, d - 0.1, 0.01), white, px, 0.34, 0);
        for (let i = 0; i < 3; i++) {
          mesh(g, rbox(0.36, 0.2, 0.016, 0.006), wood, px, 0.17 + i * 0.22, d / 2 - 0.045);
          mesh(g, rbox(0.16, 0.012, 0.014, 0.004), MET.chrome, px, 0.2 + i * 0.22 - 0.01, d / 2 - 0.03);
        }
        mesh(g, rbox(0.04, 0.72, d - 0.1, 0.008), legM, -s * (w / 2 - 0.07), 0.36, 0);
      }
      mesh(g, rbox(w - 0.16, 0.38, 0.02, 0.006), o.top === "white" ? white : wood, 0, 0.52, -d / 2 + 0.1);
      mesh(g, rbox(0.03, 0.03, d - 0.12, 0.008), MET.steel, 0, 0.67, 0);
      blob(g, 0, 0, 0, w + 0.5, d + 0.55);
      bake(g);
      DKP[k] = g;
    }
    return place(P, g.clone(), x, y, z, ry);
  };

  /* ---- computer kit ---- */
  const SCR = [0, 1, 2].map((v) => {
    const t = TX(256, 144, (g, w, h) => {
      g.setTransform(1, 0, 0, 1, 0, 0);
      if (v === 0) {
        g.fillStyle = "#f3f6fb";
        g.fillRect(0, 0, w, h);
        g.fillStyle = "#e9660c";
        g.fillRect(0, 0, w, 14);
        g.fillStyle = "#fff";
        g.fillRect(12, 24, 150, 100);
        g.fillStyle = "#dfe6f2";
        for (let i = 0; i < 5; i++) g.fillRect(18, 32 + i * 18, 138 - i * 14, 9);
        g.fillStyle = "#e9660c";
        [40, 70, 55, 92].forEach((q, i) => g.fillRect(176 + i * 17, 124 - q, 11, q));
        g.fillStyle = "#8fa3c8";
        g.fillRect(176, 30, 70, 10);
      } else if (v === 1) {
        g.fillStyle = "#14233f";
        g.fillRect(0, 0, w, h);
        g.fillStyle = "#0e1a30";
        g.fillRect(0, 0, 50, h);
        g.fillStyle = "#7be07b";
        for (let i = 0; i < 9; i++) g.fillRect(58, 14 + i * 13, 30 + ((i * 37) % 110), 5);
        g.fillStyle = "#ffc48a";
        for (let i = 0; i < 5; i++) g.fillRect(150, 18 + i * 20, 60, 5);
      } else {
        g.fillStyle = "#ffffff";
        g.fillRect(0, 0, w, h);
        g.fillStyle = "#1f7a45";
        g.fillRect(0, 0, w, 13);
        g.strokeStyle = "#cfd6df";
        for (let i = 0; i < 9; i++) {
          g.beginPath();
          g.moveTo(0, 22 + i * 13);
          g.lineTo(w, 22 + i * 13);
          g.stroke();
        }
        for (let i = 0; i < 8; i++) {
          g.beginPath();
          g.moveTo(i * 34, 13);
          g.lineTo(i * 34, h);
          g.stroke();
        }
        g.fillStyle = "#e9660c";
        g.fillRect(68, 48, 34, 13);
        g.fillStyle = "#c9d6ee";
        g.fillRect(102, 74, 34, 13);
      }
    });
    t.wrapS = THREE.ClampToEdgeWrapping;
    t.wrapT = THREE.ClampToEdgeWrapping;
    const m = new THREE.MeshBasicMaterial({ map: t, toneMapped: false });
    m.userData.noEnv = 1;
    return m;
  });

  const KEYT = TX(128, 48, (g, w, h) => {
    g.fillStyle = "#23262c";
    g.fillRect(0, 0, w, h);
    g.fillStyle = "#454a53";
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 15; c++) g.fillRect(3 + c * 8, 3 + r * 8.5, 6.4, 6.6);
    }
  });
  KEYT.wrapS = THREE.ClampToEdgeWrapping;
  KEYT.wrapT = THREE.ClampToEdgeWrapping;
  const KEYM = M(0xffffff, { roughness: 0.5 });
  KEYM.map = KEYT;

  const KITP = {};
  const kitAt = (x, y, z, ry, v, P = B) => {
    const idx = ((v % 5) + 5) % 5;
    let g = KITP[idx];
    if (!g) {
      g = new THREE.Group();
      mesh(g, rbox(0.2, 0.014, 0.16, 0.005), MET.black, 0, 0.007, -0.03);
      mesh(g, rbox(0.04, 0.2, 0.022, 0.006), MET.black, 0, 0.11, -0.045);
      mesh(g, rbox(0.56, 0.33, 0.03, 0.009), MET.black, 0, 0.275, -0.03, -0.06);
      const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.29), SCR[idx % 3]);
      sc.position.set(0, 0.275, -0.0139);
      sc.rotation.x = -0.06;
      g.add(sc);
      mesh(g, rbox(0.44, 0.016, 0.15, 0.005), MET.black, 0, 0.008, 0.22);
      const kt = new THREE.Mesh(new THREE.PlaneGeometry(0.41, 0.125), KEYM);
      kt.rotation.x = -Math.PI / 2;
      kt.position.set(0, 0.0175, 0.22);
      g.add(kt);
      mesh(g, rbox(0.062, 0.026, 0.105, 0.012), MET.black, 0.33, 0.013, 0.22);
      if (idx === 0) {
        mesh(g, CY(0.04, 0.036, 0.09, 14), MET.ceramic, -0.45, 0.045, 0.02);
        mesh(g, new THREE.TorusGeometry(0.024, 0.006, 6, 10), MET.ceramic, -0.488, 0.05, 0.02, 0, Math.PI / 2, 0);
        [0, 1, 2].forEach((i) =>
          mesh(g, rbox(0.21, 0.011, 0.3, 0.002), MET.paper, 0.5 + i * 0.004, 0.006 + i * 0.011, 0, 0, 0.18 + i * 0.04, 0)
        );
        const f = mesh(g, rbox(0.23, 0.014, 0.31, 0.003), fab(0xe9660c), 0.5, 0, 0, 0, 0.1, 0);
        f.position.y = 0.044;
      }
      if (idx === 1) {
        mesh(g, rbox(0.22, 0.012, 0.3, 0.002), MET.paper, -0.5, 0.006, 0.12, 0, -0.2, 0);
        mesh(g, rbox(0.23, 0.012, 0.31, 0.002), fab(0x2f4f7f), -0.5, 0.018, 0.12, 0, -0.15, 0);
        mesh(g, CY(0.045, 0.04, 0.1, 14), MET.black, 0.5, 0.05, -0.05);
        [0, 1, 2].forEach((i) =>
          mesh(
            g,
            CY(0.004, 0.004, 0.17, 5),
            i ? fab(0xe9660c) : MET.chrome,
            0.5 + (i - 1) * 0.016,
            0.12,
            -0.05,
            0.15 * (i - 1),
            0,
            0.2 * (i - 1)
          )
        );
      }
      if (idx === 2) {
        mesh(g, rbox(0.18, 0.05, 0.2, 0.01), MET.black, -0.5, 0.025, -0.02);
        mesh(g, rbox(0.12, 0.03, 0.05, 0.008), MET.black, -0.5, 0.055, -0.1, -0.2);
        mesh(g, rbox(0.3, 0.012, 0.21, 0.002), MET.paper, 0.48, 0.006, 0.05, 0, 0.12, 0);
        mesh(g, CY(0.038, 0.034, 0.085, 14), fab(0xe9660c), 0.5, 0.04, -0.12);
      }
      if (idx === 3) {
        mesh(g, CY(0.07, 0.08, 0.012, 16), MET.steel, -0.5, 0.006, -0.05);
        mesh(g, CY(0.008, 0.008, 0.3, 6), MET.steel, -0.5, 0.16, -0.05);
        mesh(g, rbox(0.16, 0.04, 0.1, 0.012), MET.steel, -0.45, 0.32, -0.05, 0, 0, 0.5);
        mesh(g, rbox(0.3, 0.012, 0.21, 0.002), MET.paper, 0.46, 0.006, 0.1, 0, -0.1, 0);
      }
      bake(g);
      KITP[idx] = g;
    }
    return place(P, g.clone(), x, y, z, ry);
  };

  /* ---- plants ---- */
  const LF = [
    M(0x2f7a34, { roughness: 0.55 }),
    M(0x4a9a3e, { roughness: 0.55 }),
    M(0x23662c, { roughness: 0.6 }),
  ];
  const POTM = [
    M(0xf1ede6, { roughness: 0.3 }),
    M(0x3a3d44, { roughness: 0.35, metalness: 0.2 }),
    M(0xb97a4a, { roughness: 0.7 }),
  ];
  const PLP = [];
  const plantProto = (v) => {
    if (PLP[v]) return PLP[v];
    const g = new THREE.Group();
    const pm = POTM[v % 3];
    // Strictly stacked non-overlapping heights to eliminate cylinder-cap z-fighting pie slices
    mesh(g, CY(0.228, 0.17, 0.48, 16), pm, 0, 0.24, 0);
    mesh(g, CY(0.236, 0.236, 0.028, 16), pm, 0, 0.494, 0);
    mesh(g, CY(0.205, 0.205, 0.016, 16), M(0x2b2118, { roughness: 1 }), 0, 0.522, 0);
    const lf = (m, sx, sy, sz, x, y, z, pit, az) => {
      const o = mesh(g, SP(1, 6), m, x, y, z);
      o.scale.set(sx, sy, sz);
      o.rotation.order = "YXZ";
      o.rotation.set(pit, az, 0);
    };
    if (v === 0) {
      let q = 7;
      const r = () => ((q = (q * 16807) % 2147483647) / 2147483647);
      mesh(g, CY(0.018, 0.03, 0.9, 6), fab(0x6b4a2a), 0, 0.9, 0);
      for (let t = 0; t < 4; t++) {
        const ty = 0.75 + t * 0.3;
        const n = 6 + t;
        for (let i = 0; i < n; i++) {
          const az = (i / n) * 6.283 + r() * 0.7;
          const rad = 0.05 + (3 - t) * 0.03 + 0.02;
          lf(
            LF[(i + t) % 3],
            0.085,
            0.014,
            0.2,
            Math.sin(az) * rad,
            ty + r() * 0.08,
            Math.cos(az) * rad,
            -0.55 + r() * 0.3 - t * 0.05,
            az
          );
        }
      }
      for (let i = 0; i < 5; i++) {
        lf(LF[i % 3], 0.085, 0.014, 0.2, 0, 1.52 + i * 0.01, 0, -1.1, i * 1.25);
      }
    } else if (v === 1) {
      let q = 11;
      const r = () => ((q = (q * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < 9; i++) {
        const az = (i / 9) * 6.283 + r() * 0.4;
        const len = 0.35 + r() * 0.35;
        const ph = 0.35 + r() * 0.5;
        const st = mesh(
          g,
          CY(0.006, 0.01, len, 5),
          fab(0x3f7a38),
          Math.sin(az) * len * 0.5 * Math.sin(ph),
          0.5 + len * 0.5 * Math.cos(ph),
          Math.cos(az) * len * 0.5 * Math.sin(ph)
        );
        st.rotation.order = "YXZ";
        st.rotation.set(ph, az, 0);
        lf(
          LF[i % 3],
          0.15,
          0.012,
          0.13,
          Math.sin(az) * len * Math.sin(ph),
          0.5 + len * Math.cos(ph) + 0.02,
          Math.cos(az) * len * Math.sin(ph),
          -0.25,
          az
        );
      }
    } else {
      let q = 5;
      const r = () => ((q = (q * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < 11; i++) {
        const az = (i / 11) * 6.283 + r() * 0.5;
        const h = 0.55 + r() * 0.55;
        const tl = 0.08 + r() * 0.18;
        const b = mesh(
          g,
          CY(0.012, 0.04, h, 6),
          LF[i % 3],
          Math.sin(az) * 0.05,
          0.5 + h / 2,
          Math.cos(az) * 0.05
        );
        b.scale.z = 0.35;
        b.rotation.order = "YXZ";
        b.rotation.set(tl, az, 0);
      }
    }
    g.traverse((o) => {
      if (o.isMesh) o.castShadow = true;
    });
    bake(g);
    PLP[v] = g;
    return g;
  };

  const plantsList = [];
  const plant = (x, y, z, s) => {
    const v = Math.abs(Math.round(x * 7 + z * 13 + y)) % 3;
    const p = plantProto(v).clone();
    p.position.set(x, y, z);
    p.scale.setScalar(s || 1);
    p.rotation.set(0, 0, 0);
    p.userData.fixY = 0;
    p.updateMatrix();
    p.matrixAutoUpdate = false;
    B.add(p);
    plantsList.push(p);
    return p;
  };

  /* ---- curved lounge sofa ---- */
  const curvedSofa = (cx, cz, Rr, a0, a1, col) => {
    const g = new THREE.Group();
    const f = fab(col);
    const N = 14;
    const dA = (a1 - a0) / N;
    g.position.set(cx, 0, cz);
    B.add(g);
    for (let i = 0; i < N; i++) {
      const a = a0 + (i + 0.5) * dA;
      const len = Rr * dA * 1.03;
      const s = new THREE.Group();
      s.position.set(Math.cos(a) * Rr, 0, Math.sin(a) * Rr);
      s.rotation.y = Math.PI / 2 - a;
      g.add(s);
      mesh(s, rbox(len, 0.2, 0.82, 0.02), MET.black, 0, 0.14, 0);
      mesh(s, rbox(len - 0.01, 0.15, 0.66, 0.055), f, 0, 0.31, -0.07);
      mesh(s, rbox(len - 0.01, 0.46, 0.2, 0.07), f, 0, 0.58, -0.36, 0.12);
    }
    [a0, a1].forEach((a) => {
      const s = mesh(g, rbox(0.14, 0.44, 0.86, 0.05), f, Math.cos(a) * Rr, 0.3, Math.sin(a) * Rr);
      s.rotation.y = Math.PI / 2 - a;
    });
    g.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    bake(g);
    blob(g, 0, 0, 0, Rr * 2.7, Rr * 2.7);
    return g;
  };

  /* ---- stairs & handrails ---- */
  const stairs = (x, y0, zs, dz, wd) => {
    const n = 16;
    const rise = 0.2;
    const run = 0.25;
    const g = new THREE.Group();
    B.add(g);
    for (let i = 0; i < n; i++) {
      const z = zs + dz * (i + 0.5) * run;
      const ty = y0 + rise * (i + 1);
      mesh(g, rbox(wd, 0.045, run + 0.035, 0.008), treadM, x, ty - 0.0225, z - dz * 0.012);
      mesh(g, rbox(wd - 0.02, rise - 0.04, 0.02, 0.004), white, x, ty - rise / 2 - 0.02, z - dz * (run / 2 - 0.005));
    }
    const L = Math.hypot(run * n, rise * n);
    const th = Math.atan2(rise * n, run * n);
    const zc = zs + (dz * run * n) / 2;
    const yc = y0 + (rise * n) / 2;
    const pl = mesh(g, rbox(wd, 0.1, L, 0.02), white, x, yc - 0.06, zc);
    pl.rotation.x = dz < 0 ? th : -th;
    g.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    return g;
  };

  const handrail = (x, y0, zs, dz, L, th) => {
    const n = 16;
    const run = 0.25;
    const rise = 0.2;
    const zc = zs + (dz * run * n) / 2;
    const yc = y0 + (rise * n) / 2;
    const rot = dz < 0 ? th : -th;
    const g = new THREE.Group();
    g.position.set(x, yc + 1.0, zc);
    g.rotation.x = rot;
    B.add(g);
    mesh(g, CY(0.026, 0.026, L + 0.1, 12), MET.chrome, 0, 0, 0, Math.PI / 2);
    for (let i = 0; i <= 5; i++) {
      const t = (i / 5 - 0.5) * L;
      mesh(g, CY(0.014, 0.014, 0.18, 8), MET.steel, 0, -0.09, t);
    }
    mesh(g, SP(0.03, 8), MET.chrome, 0, 0, -(L + 0.1) / 2);
    mesh(g, SP(0.03, 8), MET.chrome, 0, 0, (L + 0.1) / 2);
    const f = new THREE.Group();
    f.position.set(x, yc + 0.5, zc);
    f.rotation.x = rot;
    B.add(f);
    for (let i = 0; i < 4; i++) {
      const t = (i / 3 - 0.5) * (L - 0.3);
      [-0.35, 0.35].forEach((h) =>
        mesh(f, CY(0.022, 0.022, 0.03, 10), MET.chrome, 0, h, t, 0, 0, Math.PI / 2)
      );
    }
    g.traverse((o) => {
      if (o.isMesh) o.castShadow = true;
    });
  };

  const solid = (...a) => {
    const o = mesh(...a);
    o.castShadow = true;
    o.receiveShadow = true;
    return o;
  };

  const armchairAt = (x, y, z, ry, col) => {
    const g = new THREE.Group();
    const f = fab(col);
    mesh(g, rbox(0.74, 0.2, 0.72, 0.03), f, 0, 0.2, 0);
    mesh(g, rbox(0.6, 0.14, 0.58, 0.05), f, 0, 0.34, 0.05);
    mesh(g, rbox(0.72, 0.5, 0.16, 0.06), f, 0, 0.55, -0.3, -0.12);
    [-1, 1].forEach((s) => mesh(g, rbox(0.12, 0.3, 0.66, 0.05), f, s * 0.33, 0.4, 0));
    [-1, 1].forEach((a) =>
      [-1, 1].forEach((c) => mesh(g, CY(0.018, 0.014, 0.12, 8), MET.black, a * 0.3, 0.06, c * 0.28))
    );
    blob(g, 0, 0, 0, 1.1, 1.1);
    bake(g);
    return place(B, g, x, y, z, ry);
  };

  const box = (p, w, h, d, x, y, z, m, cast = true) => {
    const ge = new THREE.BoxGeometry(w, h, d);
    if (m.userData && m.userData.wuv) {
      wuv(ge, w, h, d, m.userData.wuv, (x * 0.37 + z * 0.113) % 1, (y * 0.21 + x * 0.07) % 1);
    }
    const o = new THREE.Mesh(ge, m);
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

  /* ---------- LOGO & HI-DPI CANVAS HELPERS ---------- */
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

  const tex = (w, h, fn) => {
    const c = document.createElement("canvas");
    c.width = w * 2;
    c.height = h * 2;
    const x = c.getContext("2d");
    x.scale(2, 2);
    fn(x);
    const t = new THREE.CanvasTexture(c);
    c.t = t;
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    return registerTex(t);
  };

  // Crisp upper facade Growthora emblem + wordmark (transparent alphaTest cutout, zero background box)
  const frontBrandT = tex(760, 200, (c) => {
    const drawBrand = () => {
      c.clearRect(0, 0, 760, 200);
      // Clean white circular medallion backdrop for high-contrast logo legibility on orange facade
      c.save();
      c.shadowColor = "rgba(0,0,0,0.22)";
      c.shadowBlur = 10;
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.arc(118, 100, 76, 0, Math.PI * 2);
      c.fill();
      c.restore();
      if (LOGO.naturalWidth) {
        const k = 128 / Math.max(LOGO.naturalWidth, LOGO.naturalHeight);
        const lw = LOGO.naturalWidth * k;
        const lh = LOGO.naturalHeight * k;
        c.drawImage(LOGO, 118 - lw / 2, 100 - lh / 2, lw, lh);
      }
      c.save();
      c.textAlign = "left";
      c.textBaseline = "middle";
      c.shadowColor = "rgba(0,0,0,0.28)";
      c.shadowBlur = 8;
      c.fillStyle = "#ffffff";
      c.font = '700 84px "Trebuchet MS", "Segoe UI", sans-serif';
      c.fillText("GROWTHORA", 220, 86, 520);
      c.fillStyle = "#fff3e6";
      c.font = '700 24px "Trebuchet MS", sans-serif';
      c.fillText("STRATEGIC BUSINESS ADVISORY", 224, 146, 510);
      c.restore();
      if (c.canvas.t) c.canvas.t.needsUpdate = true;
    };
    drawBrand();
    if (!LOGO.complete || !LOGO.naturalWidth) {
      LOGO.addEventListener("load", drawBrand);
    }
  });
  const signT = tex(1400, 350, (c) => {
    drawLogo(c, 185, 175, 165, 1);
    c.fillStyle = "#fff";
    c.font = '600 170px "Trebuchet MS", "Segoe UI", sans-serif';
    c.textBaseline = "middle";
    c.fillText("GROWTHORA", 360, 185, 1010);
  });

  for (let x = -8.8; x <= 8.81; x += 1.1) box(B, 0.07, 9.3, 0.08, x, 4.8, -4.87, M(0x22272e), false);
  [0.3, 3.35, 6.55, 9.6].forEach((y) => {
    box(B, 18.6, 0.32, 0.3, 0, y, -4.9, M(0xf4f2ec));
    [-9.15, 9.15].forEach((x) => box(B, 0.22, 0.32, 9.4, x, y, -0.2, M(0xf4f2ec)));
  });
  [-9.05, -4.4, 4.4, 9.05].forEach((x) => box(B, 0.6, 9.6, 0.4, x, 4.8, -4.92, M(0xf0bc45)));
  box(B, 6.4, 1.7, 0.2, 0, 8, -5.02, M(0xf0bc45));

  const discT = tex(512, 512, (c) => drawLogo(c, 256, 256, 250, 1));
  const flat = (t, w, h, x, y, z, ry, tr) => {
    const o = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        map: t,
        transparent: false,
        alphaTest: tr ? 0.14 : 0,
        depthWrite: true,
        side: THREE.DoubleSide,
        toneMapped: false,
      })
    );
    o.position.set(x, y, z);
    o.rotation.y = ry || 0;
    B.add(o);
    return o;
  };
  flat(signT, 6, 1.5, 0, 8, -5.16, Math.PI, true);

  /* ---------- SITE ---------- */
  box(scene, 46, 0.3, 40, 0, -0.15, 6, PAVE);
  box(scene, 19, H, 11.4, 0, H / 2, 0.6, stone);
  [-1, 1].forEach((s) => {
    box(scene, 11, 0.12, 6, s * 10.5, 0.04, 9, grass);
    box(scene, 1.6, 0.7, 4.4, s * 5.3, 0.35, 8, stone);
    box(scene, 1.2, 0.5, 4, s * 5.3, 0.9, 8, leaf);
  });
  for (let i = 0; i < 5; i++) {
    const t = 0.16 * (i + 1);
    box(scene, 12, t, 0.78, 0, t / 2, 9.8 - i * 0.76, stone);
  }
  const LEAFS = [
    M(0x3f8a3a, { roughness: 0.8 }),
    M(0x4f9a44, { roughness: 0.8 }),
    M(0x2f7433, { roughness: 0.8 }),
  ];
  const tree = (x, z, s) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    scene.add(g);
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.11 * s, 0.2 * s, 1.9 * s, 8), trunk);
    t.position.y = 0.95 * s;
    t.castShadow = true;
    g.add(t);
    let q = Math.abs(x * 31 + z * 17) | 1;
    const r = () => ((q = (q * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 10; i++) {
      const a = r() * 6.28;
      const rd = r() * 0.7 * s;
      const f = new THREE.Mesh(new THREE.SphereGeometry((0.62 + r() * 0.4) * s, 14, 10), LEAFS[i % 3]);
      f.position.set(Math.cos(a) * rd, (2.0 + r() * 1.4) * s, Math.sin(a) * rd);
      f.scale.y = 0.85;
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
  ].forEach((a) => tree(...a));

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

  /* ---------- BUILDING SHELL ---------- */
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
    box(B, 17.6, 2.3, 0.05, 0, y + 1.7, -4.82, M(0x6f97ab, { metalness: 0.5, roughness: 0.15 }))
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
    if (s < 0) box(B, 0.25, 3.2, 6.8, -3.9, 1.6, -1.1, orange);
    else {
      box(B, 0.25, 3.2, 3.4, 3.9, 1.6, 0.6, orange);
      box(B, 0.25, 0.4, 3.4, 3.9, 2.7, -2.8, orange);
    }
    box(B, 0.25, 2.9, 0.6, s * 3.9, 4.65, -4.2, orange);
    box(B, 0.25, 2.9, 4.4, s * 3.9, 4.65, 0.1, orange);
    box(B, 0.25, 0.5, 1.8, s * 3.9, 5.85, -3, orange);
    box(B, 0.25, 3.2, 0.6, s * 4, 8, -4.2, white);
    box(B, 0.25, 3.2, 6.6, s * 4, 8, 1.2, white);
    box(B, 0.25, 0.9, 1.8, s * 4, 9.15, -3, white);
    flat(discT, 2, 2, s * 3.76, 2.6, s < 0 ? -2.2 : 0.6, s > 0 ? -Math.PI / 2 : Math.PI / 2, 1);
  });

  box(B, 9.4, 3.2, 1.1, 0, 8, 4.85, orange);
  flat(frontBrandT, 7.2, 1.9, 0, 8.02, 5.45, 0, true);
  box(B, 7.4, 0.22, 1.5, 0, 6.25, 4.95, white);
  for (let i = -6; i <= 6; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.06), glow);
    b.position.set(i * 0.55, 6.1, 5.5);
    B.add(b);
  }

  // Entrance glass + automatic sliding doors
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
  const sensor = new THREE.Mesh(new THREE.SphereGeometry(0.055), sensorMat);
  sensor.position.set(0, 2.74, 4.82);
  B.add(sensor);

  /* ---------- EXIT GATE (right wing) ---------- */
  let exitDoor = () => { };
  {
    const gx = 7.5;
    const gz = 5.7;
    const gold = M(0xc69a45, { metalness: 0.7, roughness: 0.3 });
    const navy = M(0x0e2244);
    [-0.86, 0.86].forEach((d) => {
      box(B, 0.16, 2.8, 0.24, gx + d, 1.4, gz, navy);
      box(B, 0.04, 2.7, 0.26, gx + d, 1.4, gz, gold, false);
    });
    box(B, 1.9, 0.14, 0.3, gx, 2.8, gz, navy);
    box(B, 1.7, 0.56, 0.12, gx, 3.16, gz, gold, false);
    const t = tex(512, 150, (c) => {
      c.fillStyle = "#0e2244";
      c.fillRect(0, 0, 512, 150);
      c.fillStyle = "#fff";
      c.font = '700 92px "Trebuchet MS", sans-serif';
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("E X I T", 256, 80);
    });
    flat(t, 1.6, 0.47, gx, 3.16, gz + 0.07, 0);
    flat(t, 1.6, 0.47, gx, 3.16, gz - 0.07, Math.PI);
    const rail = (w, d, x, z) => {
      pane(w, 1.05, d, x, 0.55, z);
      box(B, w + 0.02, 0.06, d + 0.02, x, 1.1, z, gold, false);
    };
    rail(2.2, 0.04, 5.5, gz);
    rail(1.04, 0.04, 8.9, gz);
    rail(0.04, 3.1, 9.42, 4.15);
    box(B, 1.5, 0.012, 2.9, gx, 0.008, 4.2, M(0xe8b98a), false);
    for (let i = 0; i < 5; i++) {
      const h = 0.16 * (i + 1);
      box(scene, 3.1, h, 0.78, 7.65, h / 2, 9.8 - i * 0.76, stone);
    }
    const leaves = [-1, 1].map((k) => {
      const g = new THREE.Group();
      g.position.set(gx + k * 0.39, 0, gz);
      B.add(g);
      const p = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 2.6, 0.04),
        new THREE.MeshStandardMaterial({
          color: 0xbfe3ef,
          transparent: true,
          opacity: 0.35,
          metalness: 0.5,
          roughness: 0.1,
          depthWrite: false,
        })
      );
      p.position.y = 1.32;
      g.add(p);
      box(g, 0.76, 0.07, 0.07, 0, 2.62, 0, gold, false);
      box(g, 0.76, 0.07, 0.07, 0, 0.05, 0, gold, false);
      box(g, 0.05, 0.5, 0.1, -k * 0.3, 1.15, 0, gold, false);
      return g;
    });
    let o = 0;
    exitDoor = (dt, c, on) => {
      const near = on && c.y < 1 && Math.abs(c.x - gx) < 1.3 && Math.abs(c.z - gz) < 2;
      o = Math.max(0, Math.min(1, o + (near ? dt * 1.8 : -dt * 1.8)));
      leaves.forEach((g, i) => {
        g.position.x = gx + (i ? 1 : -1) * (0.39 + o * 0.72);
      });
    };
  }

  /* ---------- LOBBY, RECEPTION, STAIRS ---------- */
  stairs(2.9, 0, 3, -1, 1.1);
  stairs(-2.9, 3.2, -1, 1, 1.1);
  const SL = Math.hypot(4, 3.2);
  const sth = Math.atan2(3.2, 4);
  [
    [2.3, 2.1, sth],
    [-2.3, 5.3, -sth],
  ].forEach(([x, y, r]) => {
    const g = pane(0.03, 1, SL, x, y, 1);
    g.rotation.x = r;
  });
  handrail(2.3, 0, 3, -1, SL, sth);
  handrail(-2.3, 3.2, -1, 1, SL, sth);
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
  curvedSofa(0.9, 0.8, 1.5, -1.2 * Math.PI, 0.2 * Math.PI, 0xe9660c);
  [
    [0.9, 0.8],
    [-0.35, 1.35],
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

  box(B, 2.3, 0.95, 0.7, -1.2, 0.5, 3, M(0xb9884f));
  for (let i = 0; i < 30; i++) {
    box(B, 0.07, 0.95, 0.05, -2.3 + i * 0.078, 0.5, 3.38, i % 2 ? M(0x9a6a3f) : M(0xb07c4a), false);
  }
  box(B, 2.55, 0.07, 1, -1.2, 1.05, 3, MARBLE);
  box(B, 2.1, 0.06, 0.04, -1.2, 0.14, 3.42, glow, false);
  box(B, 0.5, 0.3, 0.04, -1.2, 1.3, 2.85, M(0xc9ced4, { metalness: 0.6, roughness: 0.3 }), false);
  {
    const bz = M(0x9a6a35, { metalness: 0.6, roughness: 0.35 });
    const r1 = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.05, 8, 48), bz);
    const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.03, 8, 48), ringM);
    [r1, r2].forEach((r) => {
      r.rotation.x = Math.PI / 2;
      r.position.set(-1.2, 2.78, 2.4);
      B.add(r);
    });
    [-0.8, 0.8].forEach((d) => box(B, 0.012, 0.42, 0.012, -1.2 + d, 3, 2.4, dark, false));
    const gl = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 16, 12),
      M(0xd4a33a, { metalness: 0.8, roughness: 0.3 })
    );
    gl.position.set(-0.35, 1.25, 2.95);
    B.add(gl);
    box(B, 0.1, 0.06, 0.1, -0.35, 1.1, 2.95, dark, false);
    const vs = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.3, 12), white);
    vs.position.set(-2.15, 1.24, 3);
    B.add(vs);
    const fl = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), white);
    fl.position.set(-2.15, 1.55, 3);
    B.add(fl);
    box(B, 0.08, 0.12, 0.08, -1.75, 1.15, 2.9, dark, false);
    armchairAt(-3.5, 0, 2, 0, 0xe9660c);
    const ct = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.04, 24), white);
    ct.position.set(-2.95, 0.46, 2.9);
    B.add(ct);
    [-0.2, 0.2].forEach((d) => box(B, 0.03, 0.44, 0.03, -2.95 + d, 0.22, 2.9, dark, false));
  }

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
    const l = new THREE.PointLight(0xffe0b8, i * 2.4, d, 1.6);
    l.position.set(x, y, z);
    B.add(l);
  };
  lp(0, 2.4, 0, 0.9, 11);
  lp(0, 5.4, 1, 0.7, 10);
  lp(0, 8, 0, 0.6, 9);

  /* ================= ARTICULATED PEOPLE ================= */
  const PEOPLE = [];
  const HAIRC = [0x0e0907, 0x15100c, 0x1d1410, 0x261a13];
  const SKM = {};
  const HRM = {};
  const CLM = {};
  const skm = (c) => SKM[c] || (SKM[c] = M(c, { roughness: 0.55 }));
  const hrm = (c) => HRM[c] || (HRM[c] = M(c, { roughness: 0.45, metalness: 0.05 }));
  const clm = (c) => CLM[c] || (CLM[c] = M(c, { roughness: 0.88 }));

  const LGU = new THREE.CylinderGeometry(1, 0.8, 1, 12);
  const LGL = new THREE.CylinderGeometry(1, 0.7, 1, 12);
  const SPH = new THREE.SphereGeometry(1, 14, 10);
  const SPL = new THREE.SphereGeometry(1, 8, 6);
  const CYL = new THREE.CylinderGeometry(1, 1, 1, 12);
  const BXG = new THREE.BoxGeometry(1, 1, 1);
  const TORG = new THREE.TorusGeometry(1, 0.14, 6, 14);
  const US = new THREE.SphereGeometry(1, 12, 10);
  const UB = new THREE.BoxGeometry(1, 1, 1);

  const EYEW = M(0xf6f2ea, { roughness: 0.3 });
  const EYED = M(0x1a0f0a, { roughness: 0.3 });
  const LIPM = M(0x8a3b3a, { roughness: 0.4 });
  const BRM = M(0x1b130e, { roughness: 0.8 });
  const GLASSF = M(0x14161a, { roughness: 0.3, metalness: 0.6 });
  const GOLD = M(0xd4a33a, { metalness: 0.9, roughness: 0.25 });
  const SHOEB = M(0x14110f, { roughness: 0.35 });

  const pt = (p, g, m, sx, sy, sz, x, y, z, rx, ry, rz) => {
    const o = new THREE.Mesh(g, m);
    o.scale.set(sx, sy, sz);
    o.position.set(x, y, z);
    o.rotation.set(rx || 0, ry || 0, rz || 0);
    p.add(o);
    return o;
  };
  const part = (p, g, m, sx, sy, sz, x, y, z) => {
    const o = new THREE.Mesh(g, m);
    o.scale.set(sx, sy, sz);
    o.position.set(x, y, z);
    p.add(o);
    return o;
  };

  const wordT = tex(256, 256, (c) => {
    const drawShirtBadge = () => {
      c.clearRect(0, 0, 256, 256);
      if (LOGO.naturalWidth) {
        const tmp = document.createElement("canvas");
        tmp.width = 256;
        tmp.height = 256;
        const tg = tmp.getContext("2d");
        const k = 228 / Math.max(LOGO.naturalWidth, LOGO.naturalHeight);
        const lw = LOGO.naturalWidth * k;
        const lh = LOGO.naturalHeight * k;
        tg.drawImage(LOGO, 128 - lw / 2, 128 - lh / 2, lw, lh);
        const img = tg.getImageData(0, 0, 256, 256);
        const d = img.data;
        for (let p = 0; p < d.length; p += 4) {
          if (d[p] > 232 && d[p + 1] > 232 && d[p + 2] > 232) d[p + 3] = 0;
        }
        tg.putImageData(img, 0, 0);
        c.drawImage(tmp, 0, 0, 256, 256);
      } else {
        drawLogo(c, 128, 128, 118, 0);
      }
      if (c.canvas.t) c.canvas.t.needsUpdate = true;
    };
    drawShirtBadge();
    if (!LOGO.complete || !LOGO.naturalWidth) {
      LOGO.addEventListener("load", drawShirtBadge);
    }
  });
  const wordM = new THREE.MeshBasicMaterial({
    map: wordT,
    transparent: true,
    alphaTest: 0.14,
    depthWrite: false,
    toneMapped: false,
  });
  const wordG = new THREE.PlaneGeometry(0.118, 0.118);

  const lathe = (a) => new THREE.LatheGeometry(a.map((p) => new THREE.Vector2(...p)), 20);
  const TORM = lathe([
    [0.001, 0.86],
    [0.148, 0.88],
    [0.14, 0.98],
    [0.158, 1.1],
    [0.182, 1.2],
    [0.19, 1.28],
    [0.165, 1.34],
    [0.09, 1.385],
    [0.045, 1.4],
    [0.001, 1.4],
  ]);
  const TORF = lathe([
    [0.001, 0.86],
    [0.146, 0.88],
    [0.118, 0.99],
    [0.135, 1.1],
    [0.158, 1.19],
    [0.165, 1.27],
    [0.142, 1.33],
    [0.08, 1.38],
    [0.04, 1.4],
    [0.001, 1.4],
  ]);
  const HIPS = lathe([
    [0.001, 0.7],
    [0.1, 0.72],
    [0.14, 0.8],
    [0.142, 0.88],
    [0.14, 0.93],
    [0.001, 0.93],
  ]);

  const person = (seated, i, nl = false, role = "staff") => {
    const g = new THREE.Group();
    const b = new THREE.Group();
    g.add(b);
    const hs = (k) => {
      let x = Math.imul(i + 1, 374761393) + Math.imul(k + 1, 668265263);
      x = Math.imul(x ^ (x >>> 13), 1274126177);
      return (((x ^ (x >>> 16)) >>> 0) % 10000) / 10000;
    };
    const rRole = nl ? "client" : role || "staff";
    const isFounder = rRole === "founder";
    b.position.y = seated ? (isFounder ? -0.22 : -0.33) : 0;
    const fem = rRole === "rec" || rRole === "hr" || (rRole === "staff" && (i * 7 + 3) % 5 < 2);
    const suit = rRole === "rec" || rRole === "bm" || isFounder;
    const cl = rRole === "client";
    const sk = skm(isFounder ? 0xd69b6f : [0xd09a6c, 0xc38d60, 0xb98258, 0xc99468][(hs(1) * 4) | 0]);
    const hr = hrm(isFounder ? 0x141418 : HAIRC[(hs(2) * 3) | 0]);
    const wS = fem ? 0.9 : 1;
    const zD = 0.62;
    const whiteC = clm(0xf4f4f1);
    const top = clm(cl ? 0xc2a074 : isFounder ? 0x2f5f58 : suit ? 0x0c0d11 : 0xf4f4f1);
    const pant = clm(cl ? 0x1f3f6e : isFounder ? 0x181c22 : suit ? 0x0a0b0e : 0x0b0c0f);
    const shoe =
      cl || !suit ? M(0xeeeeea, { roughness: 0.5 }) : rRole === "rec" ? M(0xf1ede6, { roughness: 0.3 }) : SHOEB;
    const longSl = suit;

    pt(b, fem ? TORF : TORM, top, 1, 1, zD, 0, 0, 0);
    pt(b, HIPS, pant, wS, 1, zD + 0.04, 0, 0, 0);
    pt(b, CYL, sk, 0.042, 0.1, 0.042, 0, 1.42, 0);
    const fz = (fem ? 0.165 : 0.19) * zD;
    if (suit) {
      const innerCol = isFounder ? clm(0x161920) : whiteC;
      const lapelCol = isFounder ? clm(0x224741) : clm(0x050608);
      pt(b, BXG, innerCol, 0.075, 0.25, 0.008, 0, 1.235, fz - 0.004);
      [-1, 1].forEach((k) => pt(b, BXG, lapelCol, 0.032, 0.29, 0.01, k * 0.05, 1.23, fz, 0, 0, -k * 0.2));
      pt(b, CYL, top, 0.152 * wS, 0.13, 0.152 * wS * (zD + 0.05), 0, 0.9, 0);
      pt(b, SPL, isFounder ? GOLD : SHOEB, 0.01, 0.01, 0.006, 0, 1.06, fz);
      if (rRole === "bm") pt(b, BXG, clm(0x2c4a8c), 0.032, 0.25, 0.008, 0, 1.22, fz + 0.004);
      if (isFounder) pt(b, BXG, clm(0xe2e8f0), 0.024, 0.018, 0.006, 0.068, 1.27, fz + 0.006);
    } else {
      pt(b, CYL, clm(0x111216), 0.147 * wS, 0.028, 0.147 * wS * (zD + 0.04), 0, 0.915, 0);
      if (!cl) {
        [-1, 1].forEach((k) => pt(b, BXG, whiteC, 0.055, 0.028, 0.012, k * 0.035, 1.375, 0.064, 0, 0, -k * 0.45));
        [1.34, 1.3, 1.26].forEach((y) => pt(b, SPL, clm(0xbfc3c8), 0.006, 0.006, 0.004, 0, y, fz));
      } else {
        pt(b, TORG, clm(0xc4a97f), 0.052, 0.052, 0.04, 0, 1.385, 0, Math.PI / 2);
      }
    }

    // Head
    const hd = 1.53;
    pt(b, SPH, sk, 0.092, 0.116, 0.1, 0, hd, 0);
    pt(b, SPH, sk, 0.072, 0.072, 0.08, 0, hd - 0.052, 0.014);
    [-1, 1].forEach((k) => {
      pt(b, SPL, sk, 0.014, 0.028, 0.02, k * 0.092, hd - 0.008, 0);
      pt(b, SPH, EYEW, 0.0125, 0.008, 0.008, k * 0.036, hd + 0.018, 0.092);
      pt(b, SPH, EYED, 0.0065, 0.0072, 0.005, k * 0.036, hd + 0.018, 0.099);
      pt(b, BXG, BRM, 0.042, 0.008, 0.01, k * 0.037, hd + 0.042, 0.096, 0, 0, -k * 0.08);
    });
    pt(b, SPH, sk, 0.013, 0.028, 0.018, 0, hd - 0.012, 0.099);
    pt(b, BXG, LIPM, fem ? 0.038 : 0.034, fem ? 0.011 : 0.007, 0.008, 0, hd - 0.056, 0.096);
    if (fem) {
      pt(b, SPH, hr, 0.104, 0.1, 0.108, 0, hd + 0.04, -0.018);
      [-1, 1].forEach((k) => pt(b, SPH, hr, 0.032, 0.15, 0.055, k * 0.09, hd - 0.075, -0.022));
      pt(b, SPH, hr, 0.1, 0.2, 0.05, 0, hd - 0.11, -0.08);
      [-1, 1].forEach((k) => pt(b, SPL, GOLD, 0.007, 0.012, 0.007, k * 0.095, hd - 0.04, 0.01));
    } else if (isFounder) {
      // Sculpted pompadour hair + full groomed beard matching Nikhil Sankhala portrait
      pt(b, SPH, hr, 0.102, 0.082, 0.108, 0, hd + 0.068, -0.012);
      pt(b, SPH, hr, 0.092, 0.056, 0.076, 0.006, hd + 0.115, 0.032, 0.08, 0, -0.1);
      [-1, 1].forEach((k) => {
        pt(b, SPL, hr, 0.016, 0.055, 0.048, k * 0.088, hd + 0.022, -0.012);
        pt(b, BXG, hr, 0.02, 0.072, 0.044, k * 0.076, hd - 0.045, 0.05);
      });
      pt(b, SPH, hr, 0.074, 0.058, 0.06, 0, hd - 0.104, 0.044);
      pt(b, BXG, hr, 0.06, 0.036, 0.03, 0, hd - 0.088, 0.086);
      pt(b, BXG, hr, 0.054, 0.012, 0.012, 0, hd - 0.042, 0.101);
    } else {
      pt(b, SPH, hr, 0.099, 0.075, 0.105, 0, hd + 0.062, -0.012);
      pt(b, SPH, hr, 0.082, 0.04, 0.062, 0.012, hd + 0.102, 0.03, 0, 0, -0.12);
      [-1, 1].forEach((k) => {
        pt(b, SPL, hr, 0.014, 0.05, 0.045, k * 0.086, hd + 0.02, -0.012);
        pt(b, BXG, hr, 0.016, 0.06, 0.03, k * 0.074, hd - 0.035, 0.055);
      });
      pt(b, SPH, hr, 0.058, 0.03, 0.042, 0, hd - 0.092, 0.052);
      pt(b, BXG, hr, 0.046, 0.009, 0.01, 0, hd - 0.044, 0.1);
    }
    if (rRole === "staff" && hs(14) > 0.8) {
      [-1, 1].forEach((k) => pt(b, TORG, GLASSF, 0.027, 0.027, 0.027, k * 0.037, hd + 0.018, 0.101));
      pt(b, BXG, GLASSF, 0.02, 0.004, 0.004, 0, hd + 0.022, 0.104);
    }

    const arm = (k) => {
      const p = new THREE.Group();
      p.position.set(k * (fem ? 0.175 : 0.202), 1.285, 0);
      b.add(p);
      pt(p, SPH, top, 0.052 * wS, 0.06, 0.052 * wS, 0, -0.012, 0);
      if (longSl) pt(p, LGU, top, 0.047 * wS, 0.28, 0.047 * wS, 0, -0.14, 0);
      else {
        pt(p, LGU, top, 0.049 * wS, 0.15, 0.049 * wS, 0, -0.072, 0);
        pt(p, LGU, sk, 0.038 * wS, 0.15, 0.038 * wS, 0, -0.205, 0);
      }
      const el = new THREE.Group();
      el.position.y = -0.27;
      p.add(el);
      pt(el, SPL, longSl ? top : sk, 0.035 * wS, 0.035, 0.035 * wS, 0, 0, 0);
      pt(el, LGL, longSl ? top : sk, 0.037 * wS, 0.25, 0.037 * wS, 0, -0.125, 0);
      if (longSl) pt(el, CYL, whiteC, 0.028, 0.022, 0.028, 0, -0.248, 0);
      if (k > 0 && (cl || rRole === "bm" || rRole === "founder")) {
        pt(el, CYL, SHOEB, 0.031, 0.024, 0.031, 0, -0.232, 0);
      }
      pt(el, SPH, sk, 0.026, 0.048, 0.017, 0, -0.29, 0.002);
      pt(el, SPL, sk, 0.01, 0.026, 0.011, k * -0.022, -0.272, 0.012);
      bake(el);
      bake(p);
      return { p, el };
    };
    const aL = arm(-1);
    const aR = arm(1);
    aL.el.rotation.x = seated ? -0.85 : -0.12;
    aR.el.rotation.x = seated ? -0.85 : -0.12;

    const leg = (k) => {
      const p = new THREE.Group();
      p.position.set(k * 0.08 * wS, 0.78, 0);
      b.add(p);
      pt(p, LGU, pant, 0.078 * wS, 0.37, 0.074 * wS, 0, -0.185, 0);
      const kn = new THREE.Group();
      kn.position.y = -0.37;
      p.add(kn);
      pt(kn, LGL, pant, 0.062 * wS, 0.36, 0.058 * wS, 0, -0.18, 0);
      pt(kn, SPL, pant, 0.061 * wS, 0.061, 0.058 * wS, 0, 0, 0);
      pt(kn, SPH, shoe, 0.047 * wS, 0.036, 0.115, 0, -0.352, 0.045);
      pt(kn, BXG, cl || !suit ? clm(0xd5d5d0) : SHOEB, 0.084 * wS, 0.012, 0.2, 0, -0.38, 0.045);
      bake(kn);
      bake(p);
      if (seated) {
        p.rotation.x = -1.52;
        kn.rotation.x = 1.5;
      }
      return { p, kn };
    };
    const lL = leg(-1);
    const lR = leg(1);
    if (!isFounder) bake(b);

    if (rRole === "staff" || rRole === "hr") {
      const w = new THREE.Mesh(wordG, wordM);
      w.position.set(0.068, 1.235, fz + 0.008);
      w.rotation.y = 0.28;
      b.add(w);
    }
    if (rRole === "rec" || rRole === "hr") {
      const bl = clm(0x1f3f9a);
      [-1, 1].forEach((k) => pt(b, BXG, bl, 0.009, 0.25, 0.005, k * 0.032, 1.255, fz + 0.012, 0, 0, k * 0.25));
      pt(b, BXG, whiteC, 0.052, 0.072, 0.008, 0, 1.1, fz + 0.012);
      pt(b, BXG, bl, 0.052, 0.018, 0.01, 0, 1.127, fz + 0.012);
    }

    g.scale.setScalar(fem ? 0.965 : 1 + (hs(20) - 0.5) * 0.04);
    if (!seated) blob(g, 0, 0, 0, 0.8, 0.8);
    const r = {
      g,
      b,
      aL: aL.p,
      aR: aR.p,
      eL: aL.el,
      eR: aR.el,
      lL: lL.p,
      lR: lR.p,
      kL: lL.kn,
      kR: lR.kn,
      seated,
      ph: i * 1.7,
      fem,
    };
    PEOPLE.push(r);
    return r;
  };

  const seatedP = [];
  const walkers = [];
  const idle = [];
  let pid = 0;

  const lap = (x, y, z, d) => {
    box(B, 0.42, 0.025, 0.28, x, y, z, dark, false);
    const l = box(B, 0.42, 0.27, 0.02, x, y + 0.13, z - d * 0.16, dark, false);
    l.rotation.x = -d * 0.18;
    const sc = box(B, 0.38, 0.23, 0.006, x, y + 0.13, z - d * 0.147, M(0x9fd0ff, { emissive: 0x7fb8ff, emissiveIntensity: 0.9 }), false);
    sc.rotation.x = -d * 0.18;
  };

  const addRoomWorkers = (cx, y, tzs) => {
    for (const tz of tzs) {
      deskAt(cx, y, tz, 0, 2.8, 1.1, { top: "white", leg: "white", nomod: 1 });
      box(B, 2.6, 0.04, 0.5, cx, y + 2.86, tz, glow, false);
      for (const sd of [1, -1]) {
        for (const dx of [-0.75, 0.75]) {
          const pz = tz + sd * 0.98;
          const p = person(true, pid++);
          p.g.position.set(cx + dx, y, pz);
          p.g.rotation.y = sd > 0 ? Math.PI : 0;
          B.add(p.g);
          seatedP.push(p);
          chairAt(cx + dx, y, pz + sd * 0.05, sd > 0 ? Math.PI : 0, 0x2f3640);
          kitAt(cx + dx, y + 0.76, tz + sd * 0.25, sd > 0 ? 0 : Math.PI, pid + (dx > 0 ? 1 : 0));
        }
      }
    }
    lp(cx, y + 2.5, tzs[0] - 1, 0.45, 9);
  };

  const addWalker = (path, speed, idx, off, nl = false) => {
    const p = person(false, idx, nl);
    B.add(p.g);
    const seg = [];
    let L = 0;
    for (let k = 1; k < path.length; k++) {
      const a = new THREE.Vector3(...path[k - 1]);
      const b = new THREE.Vector3(...path[k]);
      const l = a.distanceTo(b);
      seg.push({ a, b, l, s: L });
      L += l;
    }
    const w = { p, g: p.g, seg, L, speed, s: (off || 0) % L, dir: 1, wait: 0 };
    walkers.push(w);
    return w;
  };

  // First floor DM room uses the custom white + orange interior built below
  // (old addRoomWorkers(6.5, 3.2, [-2.4]) removed to avoid overlapping furniture)

  // Ground floor Sales Cubicles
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
    deskAt(x, 0, z, 0, 1.3, 0.62, { dr: i % 2 ? "L" : "R", top: "white" });
    kitAt(x, 0.76, z - 0.08, 0, i);
    chairAt(x, 0, z + 0.66, Math.PI, i % 3 ? 0x2f3640 : 0x3b4350);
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

  /* ---------- GROUND FLOOR: RECEPTION BACKDROP, HR CABIN, SALES ---------- */
  let cabinDoor = null;
  {
    const sign = (w, h, pw, ph, fn, x, y, z, ry) =>
      flat(
        tex(pw, ph, (c) => {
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
      while (c.measureText(t).width > c.canvas.width * 0.45 && px > 14) {
        px -= 2;
        c.font = `600 ${px}px "Trebuchet MS", sans-serif`;
      }
      c.fillText(t, x, y);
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

    // Reception backdrop
    box(B, 3.6, 2.7, 0.1, -2.15, 1.35, 1.5, M(0xf7efe4));
    sign(
      2.3,
      2.3 * 0.6,
      500,
      300,
      (c) => {
        drawLogo(c, 250, 100, 98, true);
        txt(c, "Growthora", 250, 205, 70);
        txt(c, "Advisory", 250, 260, 38);
      },
      -2.2,
      1.85,
      1.58,
      0
    );
    for (let i = 0; i < 7; i++) box(B, 0.06, 2.7, 0.1, -3.95 + i * 0.1, 1.35, 1.55, wood, false);
    [-3.3, -0.45].forEach((x) => box(B, 0.04, 2.4, 0.03, x, 1.35, 1.57, glow, false));
    flat(
      tex(320, 300, (c) => {
        c.fillStyle = "#e9660c";
        c.fillRect(8, 40, 8, 220);
        c.fillStyle = "#2a2a2a";
        c.font = '500 44px "Trebuchet MS", sans-serif';
        c.textAlign = "left";
        c.textBaseline = "middle";
        ["Strategy", "Growth", "Innovation", "Success"].forEach((t, i) =>
          c.fillText(t, 34, 62 + i * 64)
        );
      }),
      0.85,
      0.8,
      -0.9,
      1.5,
      1.57,
      0,
      true
    );
    plant(-3.4, 0, 1.9, 0.9);

    // HR Cabin
    glassWall(-4.15, 1, 4.3);
    shelf(-6.8, -4.3, 0);
    plant(-8.4, 0, 3.8, 1.1);
    sign(1, 0.6, 200, 120, (c) => txt(c, "HR", 100, 60, 90), -4.9, 2, -4.43, 0);
    {
      const hrStone = M(0xf1ece4);
      box(B, 4.2, 0.012, 8, -6.5, 0.012, 0, CARPET, false);
      flat(
        tex(1024, 540, (c) => {
          c.fillStyle = "#f6f1ea";
          c.fillRect(0, 0, 1024, 540);
          c.fillStyle = "#2b2b2e";
          [
            [512, 115, 70],
            [410, 150, 52],
            [614, 150, 52],
          ].forEach(([x, y, r]) => {
            c.beginPath();
            c.arc(x, y, r * 0.5, 0, Math.PI * 2);
            c.fill();
            c.beginPath();
            c.ellipse(x, y + r * 0.8, r * 0.75, r * 0.5, 0, Math.PI, 0);
            c.fill();
          });
          c.textAlign = "center";
          c.font = '700 100px "Trebuchet MS", sans-serif';
          c.fillText("HUMAN", 512, 330);
          c.fillText("RESOURCES", 512, 445);
        }),
        2.6,
        1.37,
        -8.6,
        2,
        0.2,
        Math.PI / 2,
        false
      );
      box(B, 0.08, 1.45, 2.68, -8.66, 2, 0.2, M(0xd8d2c8), false);
      for (let i = 0; i < 10; i++) box(B, 0.08, 2.8, 0.08, -8.58, 1.4, 1.5 + i * 0.14, wood, false);
      [[0.35], [1.05], [1.75], [2.45]].forEach(([y]) => {
        box(B, 0.34, 0.04, 1.35, -8.5, y, -1.9, wood);
        box(B, 0.2, 0.02, 1.3, -8.52, y - 0.04, -1.9, glow, false);
      });
      [-2.6, -1.2].forEach((z) => box(B, 0.34, 2.5, 0.05, -8.5, 1.3, z, wood));
      box(B, 0.03, 2.4, 1.35, -8.66, 1.3, -1.9, M(0xf2d9a8), false);
      [-2.3, -2.2, -2.1, -1.5, -1.4].forEach((z, i) =>
        box(B, 0.12, 0.22 + (i % 2) * 0.05, 0.06, -8.5, 1.17 + (i % 2) * 0.03, z, i % 2 ? dark : white, false)
      );
      plant(-8.5, 1.07, -1.7, 0.28);
      plant(-8.5, 1.77, -2.2, 0.28);
      box(B, 0.38, 0.85, 2.5, -8.45, 0.43, 0.25, white);
      box(B, 0.42, 0.04, 2.55, -8.45, 0.87, 0.25, hrStone);
      [-0.7, 0.5, 1.2].forEach((z) => box(B, 0.02, 0.04, 0.2, -8.25, 0.6, z, dark, false));
      box(B, 1.1, 0.06, 2.5, -6.95, 0.78, 0.2, hrStone);
      box(B, 0.05, 0.7, 2.5, -6.45, 0.4, 0.2, wood);
      [-1.03, 1.43].forEach((z) => box(B, 0.95, 0.72, 0.05, -6.95, 0.4, z, wood));
      box(B, 0.02, 0.03, 2.3, -6.43, 0.66, 0.2, glow, false);
      box(B, 0.32, 0.02, 0.42, -7.1, 0.82, 0.2, M(0xaab0b8), false);
      box(B, 0.015, 0.27, 0.42, -6.95, 0.95, 0.2, M(0x9aa1a9), false);
      box(B, 0.09, 0.12, 0.09, -7.1, 0.87, -0.5, dark, false);
      plant(-7, 0.81, -0.85, 0.3);
      box(B, 0.2, 0.015, 0.28, -7, 0.815, 0.9, white, false);
      box(B, 0.22, 0.02, 0.3, -7, 0.83, 1.2, dark, false);
      chairAt(-7.9, 0, 0.2, Math.PI / 2, 0x2b2f36, true);
      [-0.5, 0.9].forEach((z) => chairAt(-5.7, 0, z, -Math.PI / 2, 0xd9ccb2));
      plant(-8.2, 0, 3.3, 1.15);
      lp(-7.2, 2.5, 0.2, 0.9, 9);
    }

    // Sales floor
    sign(1.7, 0.6, 340, 120, (c) => txt(c, "Sales", 170, 60, 90), 5.7, 2.2, -4.43, 0);
    [0.3, 0.5, 0.75, 1.05].forEach((h, i) =>
      box(B, 0.16, h, 0.06, 7 + i * 0.24, 1.75 + h / 2, -4.42, i % 2 ? orange : dark, false)
    );
    plant(8.6, 0, 2.2, 0.8);
    [-3.8, -2.2, -0.6, 1].forEach((z) =>
      [6.4, 8.1].forEach((x) => box(B, 1.3, 0.3, 0.03, x, 0.97, z - 0.3, white, false))
    );
    [-3.2, -1.6, 0, 1.6].forEach((z) =>
      [6.4, 8.1].forEach((x) => box(B, 0.012, 0.34, 0.012, x, 3.03, z, dark, false))
    );
    [-3, -0.8, 1.2].forEach((z) => plant(7.25, 0, z, 0.4));
    box(B, 4.2, 0.012, 6.8, 6.7, 0.012, -1, M(0xf6f8fa, { roughness: 0.15, metalness: 0.1 }), false);
    [-3, -1.2, 0.6].forEach((z) =>
      [6.4, 8.1].forEach((x) => {
        box(B, 1.5, 0.07, 0.34, x, 2.72, z, M(0x8a8f96), false);
        box(B, 1.4, 0.02, 0.28, x, 2.68, z, glow, false);
        [-0.6, 0.6].forEach((d) => box(B, 0.012, 0.48, 0.012, x + d, 2.98, z, dark, false));
      })
    );
    [
      [-4.3, -0.9],
      [0.5, 2],
    ].forEach(([a, b]) => {
      pane(0.03, 2.6, b - a, 4.78, 1.3, (a + b) / 2);
      [a, b].forEach((z) => box(B, 0.06, 2.6, 0.06, 4.78, 1.3, z, dark, false));
      box(B, 0.07, 0.07, b - a, 4.78, 2.6, (a + b) / 2, dark, false);
    });
    [-2.6, -1.5].forEach((z) => box(B, 0.05, 2.6, 0.05, 4.78, 1.3, z, dark, false));
    flat(
      tex(900, 380, (c) => {
        c.fillStyle = "#0e2244";
        c.fillRect(0, 0, 900, 380);
        c.fillStyle = "#fff";
        c.font = '700 38px "Trebuchet MS", sans-serif';
        c.textAlign = "left";
        c.fillText("SALES PERFORMANCE", 30, 56);
        c.fillStyle = "#ffc48a";
        c.font = '26px "Trebuchet MS", sans-serif';
        c.fillText("Monthly revenue vs target", 30, 92);
        [90, 120, 110, 160, 190, 170, 230, 260].forEach((v, i) => {
          c.fillStyle = i > 5 ? "#e9660c" : "#8fa3c8";
          c.fillRect(40 + i * 58, 350 - v, 40, v);
        });
        c.strokeStyle = "#7be07b";
        c.lineWidth = 5;
        c.setLineDash([12, 8]);
        c.beginPath();
        c.moveTo(30, 200);
        c.lineTo(510, 200);
        c.stroke();
        c.setLineDash([]);
        c.fillStyle = "#fff";
        c.font = '700 78px "Trebuchet MS", sans-serif';
        c.fillText("82%", 590, 190);
        c.fillStyle = "#ffc48a";
        c.font = '26px "Trebuchet MS", sans-serif';
        c.fillText("of quarterly target", 590, 230);
        c.fillStyle = "#fff";
        c.font = '24px "Trebuchet MS", sans-serif';
        c.fillText("New clients: 46   Leads: 312", 560, 300);
        c.fillText("Illustrative figures", 560, 340);
      }),
      3.4,
      1.44,
      8.66,
      2,
      -1.6,
      -Math.PI / 2,
      false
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
    0,
    true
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

  const rp = person(true, 44, false, "rec");
  rp.g.position.set(-1.2, 0, 2.12);
  B.add(rp.g);
  idle.push(rp);
  chairAt(-1.2, 0, 2.04, 0, 0xe9660c, false);

  const poseSeated = (p, k) => {
    p.b.position.y = -0.33 * k;
    p.lL.rotation.x = -1.52 * k;
    p.lR.rotation.x = -1.52 * k;
    p.kL.rotation.x = 1.5 * k;
    p.kR.rotation.x = 1.5 * k;
    p.aL.rotation.x = -0.58 * k;
    p.aR.rotation.x = -0.58 * k;
    p.eL.rotation.x = -0.25 - 0.6 * k;
    p.eR.rotation.x = -0.25 - 0.6 * k;
    p.seated = k > 0.05;
  };

  /* ---------- FIRST FLOOR: CONFERENCE, DIGITAL MARKETING ---------- */
  let ledDraw = () => { };
  let dashDraw = () => { };
  let founderLedDraw = () => { };
  let opsLedDraw = () => { };
  const videos = [];
  {
    const Y = 3.2;
    const sign = (w, h, pw, ph, fn, x, y, z, ry) =>
      flat(
        tex(pw, ph, (c) => {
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
      while (c.measureText(t).width > c.canvas.width * 0.45 && px > 14) {
        px -= 2;
        c.font = `600 ${px}px "Trebuchet MS", sans-serif`;
      }
      c.fillText(t, x, y);
    };

    // Digital Marketing Room — bright white modern studio with orange wall bars, cove-lit ceiling, projector, white tripod table, orange chairs & live employee laptops
    const dmWhite = M(0xf8f8f6, { roughness: 0.42, metalness: 0.03 });
    const dmFloor = M(0xf2f0eb, { roughness: 0.16, metalness: 0.06 });
    const dmOrange = M(0xe9660c, { roughness: 0.36, metalness: 0.05 });
    const dmFrosted = M(0xdfe6e3, { roughness: 0.25, metalness: 0.15 });
    const dmChrome = M(0xd8dde3, { roughness: 0.2, metalness: 0.85 });
    const dmAlum = M(0xcdd3d9, { roughness: 0.28, metalness: 0.65 });
    const dmKey = M(0x1e2229, { roughness: 0.55, metalness: 0.15 });
    const dmVent = M(0x3a3f46, { roughness: 0.5, metalness: 0.35 });
    const dmCove = new THREE.MeshBasicMaterial({ color: 0xfff1d4 });

    // Clean glossy light-ivory floor
    box(B, 3.92, 0.022, 6.86, 6.95, Y + 0.011, -1.0, dmFloor, false);

    // Back white accent wall + glass whiteboard with subtle Digital Marketing strategy diagram
    box(B, 3.94, 2.94, 0.08, 6.95, Y + 1.47, -4.45, dmWhite, false);
    {
      const boardT = tex(768, 420, (c) => {
        c.fillStyle = "#f4f6f3";
        c.fillRect(0, 0, 768, 420);
        c.strokeStyle = "#cbd5cf";
        c.lineWidth = 6;
        c.strokeRect(4, 4, 760, 412);
        // Minimal clean whiteboard flowchart matching reference style
        c.strokeStyle = "#64748b";
        c.lineWidth = 3;
        const nodes = [
          [384, 195, "GROWTH"],
          [200, 120, "SEO / WEB"],
          [568, 120, "PAID ADS"],
          [200, 285, "CONTENT"],
          [568, 285, "CONVERSION"],
        ];
        [[0, 1], [0, 2], [0, 3], [0, 4]].forEach(([a, b]) => {
          c.beginPath();
          c.moveTo(nodes[a][0], nodes[a][1]);
          c.lineTo(nodes[b][0], nodes[b][1]);
          c.stroke();
        });
        nodes.forEach(([nx, ny, lbl], i) => {
          c.fillStyle = i === 0 ? "#fff7ed" : "#ffffff";
          c.strokeStyle = i === 0 ? "#e9660c" : "#94a3b8";
          c.lineWidth = i === 0 ? 4 : 2.5;
          c.beginPath();
          c.roundRect ? c.roundRect(nx - 78, ny - 26, 156, 52, 8) : c.rect(nx - 78, ny - 26, 156, 52);
          c.fill();
          c.stroke();
          c.fillStyle = i === 0 ? "#c2410c" : "#334155";
          c.font = '700 18px "Trebuchet MS", sans-serif';
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.fillText(lbl, nx, ny);
        });
      });
      box(B, 2.52, 1.38, 0.03, 6.92, Y + 1.56, -4.39, M(0xdce2de, { roughness: 0.2 }), false);
      flat(boardT, 2.42, 1.28, 6.92, Y + 1.56, -4.365, 0);
      // Subtle board marker tray
      box(B, 2.2, 0.035, 0.09, 6.92, Y + 0.86, -4.34, dmChrome, false);
    }

    // Right wall: white panels with tall frosted vertical slits + staggered bright orange raised accent bars
    box(B, 0.08, 2.94, 6.86, 8.89, Y + 1.47, -1.0, dmWhite, false);
    const barHeights = [0.58, 0.92, 0.72, 1.05, 0.64, 0.86, 0.54, 0.96, 0.7, 0.82];
    const barYs = [1.05, 1.42, 1.18, 1.56, 1.32, 1.62, 1.08, 1.48, 1.26, 1.38];
    barHeights.forEach((bh, i) => {
      const bz = -3.85 + i * 0.58;
      // Frosted vertical slit strip
      box(B, 0.025, 2.25, 0.16, 8.84, Y + 1.35, bz, dmFrosted, false);
      // Raised staggered orange accent bar
      box(B, 0.04, bh, 0.18, 8.82, Y + barYs[i], bz, dmOrange, false);
    });

    // Subtle orange vertical accent bars on front-left inner partition framing the room (keeping doorway clear)
    [0.85, 1.35, 1.85].forEach((bz, i) => {
      box(B, 0.025, 2.2, 0.14, 4.97, Y + 1.35, bz, dmFrosted, false);
      box(B, 0.04, [0.68, 0.95, 0.56][i], 0.16, 4.99, Y + [1.2, 1.52, 1.14][i], bz, dmOrange, false);
    });

    // Warm recessed cove-lit ceiling + linear AC vents + central white ceiling projector
    box(B, 2.35, 0.04, 5.2, 6.92, Y + 2.95, -0.95, dmCove, false);
    box(B, 1.98, 0.05, 4.82, 6.92, Y + 2.92, -0.95, dmWhite, false);
    // Side linear AC vent strips
    [5.48, 8.38].forEach((vx) => {
      box(B, 0.11, 0.025, 5.4, vx, Y + 2.94, -0.95, dmVent, false);
    });
    // Recessed ceiling downlights
    [-2.5, -0.95, 0.6].forEach((dz) => {
      [6.22, 7.62].forEach((dx) => {
        const spot = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.02, 12), glow);
        spot.position.set(dx, Y + 2.89, dz);
        B.add(spot);
      });
    });
    // Central ceiling-mounted white projector aimed at back whiteboard
    box(B, 0.04, 0.2, 0.04, 6.92, Y + 2.82, -0.35, dmChrome, false);
    box(B, 0.34, 0.11, 0.28, 6.92, Y + 2.71, -0.35, dmWhite, false);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.04, 12), dmVent);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(6.92, Y + 2.71, -0.5);
    B.add(lens);

    // Subtle open glass front/side partition keeping tour camera & client path open
    pane(0.03, 2.6, 3.5, 4.95, Y + 1.3, -2.65);
    pane(0.03, 2.6, 1.9, 4.95, Y + 1.3, 1.5);
    box(B, 0.07, 0.07, 1.9, 4.95, Y + 2.6, 1.5, dark, false);
    [0.55, 2.45].forEach((z) => box(B, 0.06, 2.6, 0.06, 4.95, Y + 1.3, z, dark, false));
    [-4.4, -2.65, -0.9].forEach((z) => box(B, 0.06, 2.6, 0.06, 4.95, Y + 1.3, z, dark, false));
    box(B, 0.07, 0.07, 3.5, 4.95, Y + 2.6, -2.65, dark, false);

    // Central long glossy white conference/team table with chrome pedestal tripod legs
    const tbX = 6.92;
    const tbZ = -0.95;
    box(B, 1.38, 0.055, 3.3, tbX, Y + 0.745, tbZ, dmWhite);
    [-1.12, 1.12].forEach((dz) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.72, 14), dmChrome);
      col.position.set(tbX, Y + 0.36, tbZ + dz);
      B.add(col);
      // Splayed chrome tripod feet
      [0, 1, 2, 3].forEach((fi) => {
        const a = fi * (Math.PI / 2) + Math.PI / 4;
        const foot = box(B, 0.52, 0.04, 0.055, tbX + Math.cos(a) * 0.22, Y + 0.045, tbZ + dz + Math.sin(a) * 0.22, dmChrome, false);
        foot.rotation.y = -a;
      });
    });

    // Helper for sleek open laptop with live animated Digital Marketing screen facing worker
    const dmScrCanvases = [];
    const addDmLaptop = (lx, lz, rotY, idx) => {
      const lg = new THREE.Group();
      lg.position.set(lx, Y + 0.775, lz);
      lg.rotation.y = rotY;
      B.add(lg);
      // Aluminum laptop base & dark keyboard deck
      box(lg, 0.36, 0.014, 0.25, 0, 0.007, 0, dmAlum, false);
      box(lg, 0.31, 0.006, 0.14, 0, 0.016, -0.025, dmKey, false);
      // Hinged lid opening away from worker (screen faces +Z in local space toward worker)
      const lid = new THREE.Group();
      lid.position.set(0, 0.014, -0.12);
      lid.rotation.x = -0.22;
      lg.add(lid);
      box(lid, 0.36, 0.23, 0.012, 0, 0.115, 0, dmAlum, false);
      const mc = document.createElement("canvas");
      mc.width = 256;
      mc.height = 160;
      const mg = mc.getContext("2d");
      const mt = registerTex(new THREE.CanvasTexture(mc));
      mt.colorSpace = THREE.SRGBColorSpace;
      const scMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.32, 0.195),
        new THREE.MeshBasicMaterial({ map: mt, toneMapped: false })
      );
      scMesh.position.set(0, 0.115, 0.008);
      lid.add(scMesh);
      dmScrCanvases.push({ g: mg, t: mt, idx });
    };

    // 7 Orange High-Back Ergonomic Chairs + Seated Employees working on open laptops
    const dmSeats = [
      // Left side (facing +X toward table)
      [5.94, -1.95, Math.PI / 2, tbX - 0.38, -1.95, -Math.PI / 2],
      [5.94, -0.95, Math.PI / 2, tbX - 0.38, -0.95, -Math.PI / 2],
      [5.94, 0.05, Math.PI / 2, tbX - 0.38, 0.05, -Math.PI / 2],
      // Right side (facing -X toward table)
      [7.9, -1.95, -Math.PI / 2, tbX + 0.38, -1.95, Math.PI / 2],
      [7.9, -0.95, -Math.PI / 2, tbX + 0.38, -0.95, Math.PI / 2],
      [7.9, 0.05, -Math.PI / 2, tbX + 0.38, 0.05, Math.PI / 2],
      // Head seat (facing +Z toward room/camera)
      [tbX, -2.92, 0, tbX, -2.28, Math.PI],
    ];
    dmSeats.forEach(([sx, sz, sRot, lx, lz, lRot], idx) => {
      chairAt(sx, Y, sz, sRot, 0xe9660c, true);
      const p = person(true, pid++);
      p.g.position.set(sx, Y, sz);
      p.g.rotation.y = sRot;
      B.add(p.g);
      seatedP.push(p);
      addDmLaptop(lx, lz, lRot, idx);
    });

    // Live scrolling Growthora Advisory website (https://growthoraadvisory.com/) on all 7 Digital Marketing laptops
    {
      let lastDmLap = -1;
      dashDraw = (t) => {
        if (Math.abs(t - lastDmLap) < 0.16) return;
        lastDmLap = t;
        dmScrCanvases.forEach(({ g, t: mt, idx }) => {
          // Browser chrome + URL bar
          g.fillStyle = "#f1f5f9";
          g.fillRect(0, 0, 256, 20);
          g.fillStyle = "#ffffff";
          g.fillRect(28, 3, 218, 14);
          g.fillStyle = "#e9660c";
          g.fillRect(8, 7, 6, 6);
          g.fillStyle = "#334155";
          g.font = '600 8px "Trebuchet MS", sans-serif';
          g.textAlign = "left";
          g.fillText("growthoraadvisory.com", 34, 13);

          // Scrolling Growthora webpage content
          const scrollY = ((t * 14 + idx * 18) % 110);
          g.save();
          g.beginPath();
          g.rect(0, 20, 256, 140);
          g.clip();
          g.translate(0, 20 - scrollY);

          // Page background
          g.fillStyle = "#fffaf5";
          g.fillRect(0, 0, 256, 260);

          // Website navbar
          g.fillStyle = "#ffffff";
          g.fillRect(0, 0, 256, 22);
          g.fillStyle = "#0d1836";
          g.font = '700 10px "Trebuchet MS", sans-serif';
          g.fillText("Growthora", 10, 14);
          g.fillStyle = "#e9660c";
          g.fillRect(198, 5, 48, 12);
          g.fillStyle = "#ffffff";
          g.font = '700 7px "Trebuchet MS", sans-serif';
          g.fillText("1800 410", 204, 13);

          // Hero section
          g.fillStyle = "#0d1836";
          g.font = '700 12px "Trebuchet MS", sans-serif';
          g.fillText("The One Stop Growth Partner", 10, 42);
          g.fillStyle = "#e9660c";
          g.font = '700 11px "Trebuchet MS", sans-serif';
          g.fillText("MSME & Startup Advisory", 10, 56);
          g.fillStyle = "#64748b";
          g.font = '500 7.5px "Trebuchet MS", sans-serif';
          g.fillText("Funding · Registration · Branding", 10, 69);
          g.fillStyle = "#e9660c";
          g.fillRect(10, 76, 76, 14);
          g.fillStyle = "#ffffff";
          g.font = '700 7.5px "Trebuchet MS", sans-serif';
          g.fillText("Explore Services", 16, 85);

          // Right hero card
          g.fillStyle = "#0e2244";
          g.fillRect(166, 32, 80, 58);
          g.fillStyle = "#f97316";
          g.fillRect(174, 42, 34, 6);
          g.fillStyle = "#38bdf8";
          g.fillRect(174, 54, 58, 6);
          g.fillStyle = "#22c55e";
          g.fillRect(174, 66, 46, 6);

          // Services grid section
          g.fillStyle = "#0d1836";
          g.font = '700 9.5px "Trebuchet MS", sans-serif';
          g.fillText("Our Core Services", 10, 112);
          ["Funding", "Branding", "Digital"].forEach((lbl, ci) => {
            const cx = 10 + ci * 80;
            g.fillStyle = "#ffffff";
            g.fillRect(cx, 120, 72, 46);
            g.fillStyle = "#fed7aa";
            g.fillRect(cx, 120, 72, 10);
            g.fillStyle = "#0d1836";
            g.font = '700 8px "Trebuchet MS", sans-serif';
            g.fillText(lbl, cx + 6, 144);
            g.fillStyle = "#94a3b8";
            g.fillRect(cx + 6, 152, 50, 4);
          });

          // Schemes / stats band
          g.fillStyle = "#0d1836";
          g.fillRect(0, 176, 256, 46);
          g.fillStyle = "#ffffff";
          g.font = '700 9px "Trebuchet MS", sans-serif';
          g.fillText("CGTMSE · PMEGP · Startup India", 10, 196);
          g.fillStyle = "#f97316";
          g.font = '600 8px "Trebuchet MS", sans-serif';
          g.fillText("growthoraadvisory.com", 10, 210);
          g.restore();

          mt.needsUpdate = true;
        });
      };
      dashDraw(0);
    }

    // 1st-Floor Central Corporate Waiting Lounge (replaces removed 1st-floor Operations cabin)
    {
      const brass = M(0xc89b44, { metalness: 0.72, roughness: 0.28 });
      const sofaFab = M(0xf0eae0, { roughness: 0.88 });
      const cushionCol = M(0xe9660c, { roughness: 0.82 });
      const navyCush = M(0x1f3358, { roughness: 0.82 });
      const walnut = M(0x5a3118, { roughness: 0.45 });

      // Soft warm lounge rug & indirect wall cove
      box(B, 3.6, 0.014, 2.0, 0, Y + 0.008, -3.45, M(0xdfd7ca, { roughness: 0.95 }), false);
      box(B, 4.1, 2.55, 0.06, 0, Y + 1.32, -4.45, M(0xf5efe6, { roughness: 0.75 }), false);
      for (let i = -8; i <= 8; i++) {
        if (Math.abs(i) > 4) {
          box(B, 0.055, 2.45, 0.05, i * 0.2, Y + 1.3, -4.39, wood, false);
        }
      }
      box(B, 2.6, 0.03, 0.04, 0, Y + 2.48, -4.38, glow, false);
      flat(
        tex(640, 220, (c) => {
          c.fillStyle = "#f5efe6";
          c.fillRect(0, 0, 640, 220);
          c.strokeStyle = "#c89b44";
          c.lineWidth = 4;
          c.strokeRect(18, 18, 604, 184);
          c.fillStyle = "#0e2244";
          c.textAlign = "center";
          c.font = '700 34px "Trebuchet MS", sans-serif';
          c.fillText("GROWTHORA LOUNGE", 320, 96);
          c.fillStyle = "#7a5112";
          c.font = '600 18px "Trebuchet MS", sans-serif';
          c.fillText("CLIENT HOSPITALITY & WAITING AREA", 320, 144);
        }),
        1.55,
        0.54,
        0,
        Y + 1.78,
        -4.41,
        0,
        false
      );

      // Modern 3-seater corporate sofa along back lounge wall
      box(B, 2.25, 0.14, 0.86, 0.12, Y + 0.16, -3.86, walnut);
      [
        [-0.98, -0.34],
        [0.98, -0.34],
        [-0.98, 0.34],
        [0.98, 0.34],
      ].forEach(([dx, dz]) => box(B, 0.05, 0.14, 0.05, 0.12 + dx, Y + 0.07, -3.86 + dz, brass, false));
      mesh(B, rbox(2.14, 0.2, 0.78, 0.04), sofaFab, 0.12, Y + 0.33, -3.83);
      mesh(B, rbox(2.14, 0.44, 0.18, 0.04), sofaFab, 0.12, Y + 0.62, -4.16);
      [-1, 1].forEach((s) => mesh(B, rbox(0.16, 0.34, 0.82, 0.03), sofaFab, 0.12 + s * 1.02, Y + 0.44, -3.85));
      mesh(B, rbox(0.28, 0.24, 0.1, 0.025), cushionCol, -0.62, Y + 0.54, -3.98, -0.18, 0.25, 0);
      mesh(B, rbox(0.28, 0.24, 0.1, 0.025), navyCush, 0.82, Y + 0.54, -3.98, -0.18, -0.25, 0);

      // Side accent armchair angled toward table
      const ac = new THREE.Group();
      ac.position.set(-1.55, Y, -3.1);
      ac.rotation.y = Math.PI * 0.36;
      B.add(ac);
      box(ac, 0.72, 0.1, 0.68, 0, 0.16, 0, walnut);
      mesh(ac, rbox(0.68, 0.18, 0.64, 0.035), sofaFab, 0, 0.3, 0);
      mesh(ac, rbox(0.68, 0.38, 0.15, 0.035), sofaFab, 0, 0.54, -0.24);
      [-1, 1].forEach((s) => mesh(ac, rbox(0.12, 0.26, 0.62, 0.025), sofaFab, s * 0.28, 0.42, 0));

      // Round walnut & brass center coffee table with decor book & tray
      mesh(B, new THREE.CylinderGeometry(0.48, 0.48, 0.045, 24), walnut, 0.1, Y + 0.4, -2.95);
      mesh(B, new THREE.CylinderGeometry(0.16, 0.24, 0.36, 16), brass, 0.1, Y + 0.2, -2.95);
      box(B, 0.24, 0.03, 0.3, -0.02, Y + 0.44, -2.95, M(0x1f3358), false);
      box(B, 0.2, 0.026, 0.26, -0.02, Y + 0.468, -2.95, M(0xf0eae0), false);
      plant(0.24, Y + 0.425, -2.92, 0.22);

      // Subtle indoor floor plant + warm brass architectural floor lamp
      plant(1.88, Y, -3.85, 0.76);
      mesh(B, new THREE.CylinderGeometry(0.15, 0.15, 0.03, 16), brass, -1.88, Y + 0.015, -4.02);
      mesh(B, new THREE.CylinderGeometry(0.02, 0.02, 1.55, 10), brass, -1.88, Y + 0.79, -4.02);
      mesh(B, new THREE.CylinderGeometry(0.14, 0.2, 0.22, 16), glow, -1.88, Y + 1.56, -4.02);
      lp(0, Y + 2.5, -3.2, 0.4, 7);
    }

    // Conference Room — light grey tiles, soft peach accent wall, smoked-glass table, black/chrome chairs, AC unit & animated Strategy LED
    {
      const confFloor = M(0xc6c9ce, { roughness: 0.34, metalness: 0.05 });
      const confPeach = M(0xeabfa9, { roughness: 0.82, metalness: 0.02 });
      const confWhite = M(0xf4f5f4, { roughness: 0.55, metalness: 0.02 });
      const confGlassTop = M(0x1e2229, { roughness: 0.14, metalness: 0.38 });
      const confChrome = M(0xd8dde3, { roughness: 0.18, metalness: 0.88 });
      const confBlack = M(0x171a20, { roughness: 0.42, metalness: 0.25 });

      // Light grey large-format tile floor
      box(B, 4.72, 0.022, 6.95, -6.58, Y + 0.011, -0.95, confFloor, false);
      // Soft peach/blush back accent wall + subtle left frosted window blind sheen
      box(B, 4.74, 2.94, 0.08, -6.58, Y + 1.47, -4.48, confPeach, false);
      // Frosted glass mini whiteboard beside the peach wall
      box(B, 0.72, 1.32, 0.024, -8.38, Y + 1.56, -4.41, M(0xdfe6e5, { roughness: 0.22 }), false);
      // Sleek white split AC unit high on the left wall
      box(B, 0.24, 0.28, 1.18, -8.78, Y + 2.48, -2.55, confWhite, false);
      box(B, 0.02, 0.05, 1.06, -8.65, Y + 2.38, -2.55, confBlack, false);
      // Recessed downlights washing the peach wall
      [-8.05, -6.6, -5.15].forEach((lx) => {
        const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.02, 14), glow);
        sp.position.set(lx, Y + 2.92, -3.75);
        B.add(sp);
      });

      // Smoked-glass / glossy black rectangular conference table + matte-black pedestal + conference speakerphone
      const tp = rbox(1.48, 0.065, 3.82, 0.02);
      uvScale(tp, 1.2);
      solid(B, tp, confGlassTop, -6.6, Y + 0.745, -0.8);
      [-1.55, -0.05].forEach((z) => solid(B, rbox(0.56, 0.7, 0.56, 0.02), confBlack, -6.6, Y + 0.36, z));
      // Small central conference speakerphone & notepads
      box(B, 0.24, 0.045, 0.2, -6.6, Y + 0.798, -1.85, confBlack, false);
      box(B, 0.34, 0.015, 0.22, -6.6, Y + 0.785, -0.55, confWhite, false);
      [-1.5, -0.8, -0.1].forEach((z, i) =>
        solid(B, rbox(0.26, 0.01, 0.32, 0.002), MET.paper, -6.6 + (i % 2 ? 0.42 : -0.42), Y + 0.785, z, 0, i * 0.2, 0)
      );

      // 8 black ribbed leather chairs with chrome frames (3 left, 3 right, 1 head, 1 foot) + 6 seated team members
      for (const sd of [-1, 1]) {
        for (const z of [-2.1, -0.8, 0.5]) {
          const x = -6.6 + sd * 1.02;
          const p = person(true, pid++);
          p.g.position.set(x, Y, z);
          p.g.rotation.y = (-sd * Math.PI) / 2;
          B.add(p.g);
          seatedP.push(p);
          chairAt(x, Y, z, (-sd * Math.PI) / 2, 0x1a1d24, false);
          solid(B, rbox(0.2, 0.012, 0.28, 0.002), MET.paper, -6.6 + sd * 0.5, Y + 0.786, z, 0, 0.2, 0);
        }
      }
      // Extra head & foot black chairs
      chairAt(-6.6, Y, -3.05, 0, 0x1a1d24, false);
      chairAt(-6.6, Y, 1.45, Math.PI, 0x1a1d24, false);
      // Small chrome trim ring under head chair to echo reference chrome base
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.02, 16), confChrome);
      ring.position.set(-6.6, Y + 0.02, -3.05);
      B.add(ring);

      plant(-8.4, Y, 1.8, 1.0);
      lp(-6.6, Y + 2.6, -1, 0.55, 8);
      pane(0.03, 2.6, 3.3, -4.15, Y + 1.3, 2.65);
      box(B, 0.07, 0.07, 3.3, -4.15, Y + 2.6, 2.65, dark, false);
      [1, 4.3].forEach((z) => box(B, 0.06, 2.6, 0.06, -4.15, Y + 1.3, z, dark, false));

      // Wall-mounted sleek black LED screen on the peach accent wall
      box(B, 2.86, 1.54, 0.07, -6.48, Y + 1.66, -4.42, confBlack, false);
      const cvLed = document.createElement("canvas");
      cvLed.width = 768;
      cvLed.height = 420;
      const g = cvLed.getContext("2d");
      const lt = registerTex(new THREE.CanvasTexture(cvLed));
      lt.colorSpace = THREE.SRGBColorSpace;
      lt.anisotropy = maxAniso;
      flat(lt, 2.72, 1.4, -6.48, Y + 1.66, -4.375, 0);

      const confSlides = [
        ["STRATEGY MEETING", "Q4 Business Growth & Expansion Agenda", ["Market Readiness", "Funding Pipeline", "Client Delivery"]],
        ["ENTERPRISE METRICS", "Growthora Advisory · Live Performance", ["Client Retention", "MSME Enablement", "Advisory Speed"]],
        ["CLIENT ROADMAP", "From Incorporation to Scale", ["Discovery & Plan", "Compliance & Setup", "Scale & Brand"]],
      ];
      let lastLed = -1;
      ledDraw = (t) => {
        if (t - lastLed < 0.1) return;
        lastLed = t;
        const n = Math.floor(t / 4.5) % confSlides.length;
        const k = Math.min(1, (t % 4.5) / 2.2);
        const [title, sub, items] = confSlides[n];
        const gr = g.createLinearGradient(0, 0, 768, 420);
        gr.addColorStop(0, "#0b172c");
        gr.addColorStop(1, "#162642");
        g.fillStyle = gr;
        g.fillRect(0, 0, 768, 420);
        g.fillStyle = "#e9660c";
        g.fillRect(0, 0, 768, 10);
        g.textAlign = "left";
        g.fillStyle = "#f4914a";
        g.font = '700 22px "Trebuchet MS", sans-serif';
        g.fillText("GROWTHORA CONFERENCE ROOM", 36, 52);
        g.fillStyle = "#ffffff";
        g.font = '700 38px "Trebuchet MS", sans-serif';
        g.fillText(title, 36, 106);
        g.fillStyle = "#cbd5e1";
        g.font = '500 21px "Trebuchet MS", sans-serif';
        g.fillText(sub, 36, 144);
        // Animated progress bars on right + checklist on left
        items.forEach((lbl, i) => {
          const yy = 205 + i * 58;
          const fillW = Math.min(1, k * (1.2 - i * 0.18));
          g.fillStyle = "#e9660c";
          g.fillRect(36, yy - 16, 18, 18);
          g.fillStyle = "#f8fafc";
          g.font = '600 23px "Trebuchet MS", sans-serif';
          g.fillText(lbl, 68, yy);
          g.fillStyle = "rgba(255,255,255,0.12)";
          g.fillRect(360, yy - 16, 360, 22);
          g.fillStyle = ["#e9660c", "#38bdf8", "#22c55e"][i % 3];
          g.fillRect(360, yy - 16, 360 * (0.35 + fillW * 0.58), 22);
        });
        g.fillStyle = "rgba(255,255,255,0.35)";
        g.font = '500 16px "Trebuchet MS", sans-serif';
        g.fillText("CONFIDENTIAL · INTERNAL STRATEGY SESSION", 36, 392);
        lt.needsUpdate = true;
      };
      ledDraw(0);
    }
  }

  const dbl = (tx, w, h, x, y, z, ry, r) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    B.add(g);
    box(g, w + 0.1, h + 0.1, 0.05, 0, 0, 0, dark, false);
    [1, -1].forEach((q) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({
          map: tx,
          toneMapped: false,
        })
      );
      m.position.z = q * 0.034;
      if (q < 0) m.rotation.y = Math.PI;
      g.add(m);
    });
    if (r !== 0) [-0.4, 0.4].forEach((q) => box(g, 0.02, 0.6, 0.02, q * w, h / 2 + 0.3, 0, dark, false));
  };

  /* ---------- TOP FLOOR: BRANCH MANAGER, EXECUTIVE SUITE, FOUNDER ---------- */
  {
    const Y = 6.4;
    const sign = (w, h, pw, ph, fn, x, y, z) =>
      flat(
        tex(pw, ph, (c) => {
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
      while (c.measureText(t).width > c.canvas.width * 0.45 && px > 14) {
        px -= 2;
        c.font = `600 ${px}px "Trebuchet MS", sans-serif`;
      }
      c.fillText(t, x, y);
    };
    const navy = M(0x0e2244);
    const chair = (x, z, d, m = dark, h = 0.55) =>
      chairAt(
        x,
        Y,
        z,
        d < 0 ? 0 : Math.PI,
        m === navy ? 0x1f3358 : m === orange ? 0xe9660c : m === white ? 0xe9e4dc : 0x2b2f36,
        h > 0.7
      );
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

    // Branch Manager Cabin — warm light-oak wood planks, backlit vertical wood slat wall, dark charcoal cabinetry, media wall & round guest table
    glassWall(-4.15, 1, 4.3);
    {
      const bmOakFloor = M(0xc8aa88, { roughness: 0.36, metalness: 0.04 });
      const bmOak = M(0xc2986b, { roughness: 0.48, metalness: 0.03 });
      const bmSlat = M(0xad8052, { roughness: 0.56, metalness: 0.03 });
      const bmCharcoal = M(0x303338, { roughness: 0.58, metalness: 0.14 });
      const bmLedWarm = new THREE.MeshBasicMaterial({ color: 0xffd79a });
      const bmWhite = M(0xf8f5f0, { roughness: 0.65, metalness: 0.02 });
      const bmChairGrey = 0x45484e;

      // Light-oak floor covering Branch Manager cabin
      box(B, 4.72, 0.022, 8.65, -6.54, Y + 0.011, -0.05, bmOakFloor, false);

      // Warm ceiling cove strip + sleek round white ceiling light
      box(B, 0.04, 0.04, 8.4, -8.82, Y + 2.93, -0.05, bmLedWarm, false);
      box(B, 4.6, 0.04, 0.04, -6.54, Y + 2.93, 4.22, bmLedWarm, false);
      const ceilDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.06, 20), glow);
      ceilDisc.position.set(-6.54, Y + 2.92, 0.8);
      B.add(ceilDisc);

      // Rear feature wall behind BM desk (Z = 4.24): vertical wood slat accent panel with warm LED backlight
      box(B, 4.74, 2.92, 0.08, -6.54, Y + 1.46, 4.28, bmWhite, false);
      box(B, 2.24, 2.38, 0.04, -6.62, Y + 1.38, 4.2, bmLedWarm, false);
      for (let i = -9; i <= 9; i++) {
        box(B, 0.06, 2.34, 0.06, -6.62 + i * 0.11, Y + 1.38, 4.16, bmSlat, false);
      }

      // Dark charcoal backlit bookshelf (right corner behind BM desk from camera perspective)
      box(B, 1.05, 2.48, 0.34, -4.92, Y + 1.24, 4.08, bmCharcoal);
      [0.52, 1.12, 1.72, 2.32].forEach((shY, si) => {
        box(B, 1.02, 0.035, 0.32, -4.92, Y + shY, 4.08, bmCharcoal, false);
        box(B, 0.92, 0.015, 0.035, -4.92, Y + shY + 0.52, 4.18, bmLedWarm, false);
        for (let b = 0; b < 4; b++) {
          box(
            B,
            0.045,
            0.2 + ((b + si) % 3) * 0.045,
            0.16,
            -5.22 + b * 0.075,
            Y + shY + 0.13,
            4.06,
            (b + si) % 2 ? white : dark,
            false
          );
        }
        if (si === 1 || si === 2) plant(-4.68, Y + shY + 0.02, 4.04, 0.24);
      });

      // Left-side warm wood & dark charcoal media cabinet wall with backlit shelf & LED display
      box(B, 0.38, 0.68, 3.8, -8.72, Y + 0.34, 1.65, bmCharcoal);
      box(B, 0.4, 0.045, 3.82, -8.72, Y + 0.695, 1.65, bmOak, false);
      box(B, 0.04, 0.025, 3.8, -8.52, Y + 0.03, 1.65, bmLedWarm, false);
      box(B, 0.12, 1.48, 3.8, -8.84, Y + 1.56, 1.65, bmCharcoal, false);
      box(B, 0.36, 0.04, 3.8, -8.72, Y + 2.32, 1.65, bmOak, false);
      box(B, 0.3, 0.018, 3.6, -8.72, Y + 2.28, 1.65, bmLedWarm, false);
      // Wall-mounted Branch Manager LED screen on left media wall
      box(B, 0.06, 0.92, 1.58, -8.72, Y + 1.52, 1.65, dark, false);
      flat(
        tex(640, 360, (c) => {
          c.fillStyle = "#0e1d36";
          c.fillRect(0, 0, 640, 360);
          c.fillStyle = "#e9660c";
          c.fillRect(0, 0, 640, 10);
          c.fillStyle = "#ffffff";
          c.font = '700 28px "Trebuchet MS", sans-serif';
          c.fillText("BRANCH PERFORMANCE", 30, 56);
          c.strokeStyle = "#22c55e";
          c.lineWidth = 6;
          c.beginPath();
          [[40, 290], [160, 240], [280, 255], [400, 175], [520, 130], [600, 95]].forEach(([px, py], i) =>
            i ? c.lineTo(px, py) : c.moveTo(px, py)
          );
          c.stroke();
          c.fillStyle = "#cbd5e1";
          c.font = '500 20px "Trebuchet MS", sans-serif';
          c.fillText("Growthora Advisory · Executive Overview", 30, 326);
        }),
        1.48,
        0.84,
        -8.68,
        Y + 1.52,
        1.65,
        Math.PI / 2
      );

      // Executive light-oak desk front panel + monitor/chair behind desk
      box(B, 2.38, 0.64, 0.05, -6.5, Y + 0.34, 1.48, bmOak);
      box(B, 2.42, 0.055, 0.88, -6.5, Y + 0.74, 1.9, bmOak);
      chairAt(-6.5, Y, 2.85, Math.PI, 0x1a1d24, true);

      // Guest Zone: round light-oak meeting table + 4 dark charcoal upholstered bucket chairs + center mini plant
      const gtX = -6.5;
      const gtZ = -0.25;
      mesh(B, new THREE.CylinderGeometry(0.68, 0.68, 0.05, 28), bmOak, gtX, Y + 0.73, gtZ);
      [0, 1, 2, 3].forEach((li) => {
        const a = li * (Math.PI / 2) + Math.PI / 4;
        const leg = box(B, 0.045, 0.72, 0.045, gtX + Math.cos(a) * 0.32, Y + 0.36, gtZ + Math.sin(a) * 0.32, dark, false);
        leg.rotation.y = -a;
      });
      plant(gtX, Y + 0.755, gtZ, 0.24);
      [
        [gtX - 0.88, gtZ, Math.PI / 2],
        [gtX + 0.88, gtZ, -Math.PI / 2],
        [gtX, gtZ - 0.88, 0],
        [gtX, gtZ + 0.88, Math.PI],
      ].forEach(([cx, cz, ry]) => chairAt(cx, Y, cz, ry, bmChairGrey, false));

      // Corner potted indoor plants matching warm wood interior
      plant(-8.15, Y, 3.65, 1.05);
      plant(-8.35, Y, -0.95, 0.78);
      plant(-8.35, Y, 3.25, 0.42);
      // Growthora circular logo mounted cleanly in front of the wood slat feature wall (never hidden behind slats)
      flat(discT, 1.1, 1.1, -6.62, Y + 1.98, 4.115, Math.PI, true);
    }
    sign(2.4, 0.45, 480, 90, (c) => txt(c, "Branch Manager", 240, 45, 54), -6.5, Y + 2.65, -4.4);

    // Operations Team Cabin — modern bright open bench design (2nd floor Right Wing: X = 4.2..8.9, Z = -4.45..2.5)
    {
      const opsWall = M(0xf4f5f6, { roughness: 0.92, metalness: 0.01 });
      const opsRug = M(0xb4b6b8, { roughness: 0.96, metalness: 0.0 });
      const opsOak = M(0xcfa370, { roughness: 0.48, metalness: 0.03 });
      const opsCabWood = M(0xbe8955, { roughness: 0.56, metalness: 0.03 });
      const opsFrame = M(0x25282e, { roughness: 0.52, metalness: 0.25 });
      const opsDivider = M(0x7c8087, { roughness: 0.88, metalness: 0.02 });
      const opsBezel = M(0x141619, { roughness: 0.3, metalness: 0.3 });
      const opsSilver = M(0xd8dde2, { roughness: 0.28, metalness: 0.72 });
      const opsLed = new THREE.MeshBasicMaterial({ color: 0xfffef8 });
      const opsSoil = M(0x2b2118, { roughness: 1 });
      const opsLeafA = LF[0];
      const opsLeafB = LF[1];
      const opsLeafC = LF[2];

      // Subtle textured woven grey area rug under the bench workstation
      const rugT = TX(512, 512, (g, w, h) => {
        g.fillStyle = "#b5b7b9";
        g.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 3) {
          g.fillStyle = y % 6 ? "rgba(255,255,255,0.14)" : "rgba(65,68,72,0.12)";
          g.fillRect(0, y, w, 1.5);
        }
        for (let x = 0; x < w; x += 18) {
          g.fillStyle = "rgba(90,92,95,0.06)";
          g.fillRect(x, 0, 2, h);
        }
      });
      box(
        B,
        3.55,
        0.016,
        5.15,
        6.68,
        Y + 0.008,
        -0.9,
        new THREE.MeshStandardMaterial({ map: rugT, color: 0xffffff, roughness: 0.96, metalness: 0 }),
        false
      );
      // Thin dark rug trim edge
      box(B, 3.6, 0.008, 5.2, 6.68, Y + 0.004, -0.9, opsRug, false);

      // Clean white accent back wall + wall-mounted animated Growthora Operations LED display
      box(B, 4.6, 2.95, 0.1, 6.58, Y + 1.475, -4.44, opsWall, false);
      box(B, 1.78, 1.0, 0.06, 6.58, Y + 1.66, -4.36, opsBezel, false);
      {
        const oc = document.createElement("canvas");
        oc.width = 768;
        oc.height = 420;
        const og = oc.getContext("2d");
        const ot = registerTex(new THREE.CanvasTexture(oc));
        ot.colorSpace = THREE.SRGBColorSpace;
        ot.anisotropy = maxAniso;
        const opsLedMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(1.66, 0.9),
          new THREE.MeshBasicMaterial({ map: ot, toneMapped: false })
        );
        opsLedMesh.position.set(6.58, Y + 1.66, -4.32);
        B.add(opsLedMesh);

        const bars = [
          ["Execution", 0.86, "#e9660c"],
          ["Delivery", 0.78, "#22c55e"],
          ["Compliance", 0.92, "#38bdf8"],
          ["Coordination", 0.84, "#eab308"],
        ];
        let lastOpsLed = -1;
        opsLedDraw = (nowSec) => {
          if (Math.abs(nowSec - lastOpsLed) < 0.12) return;
          lastOpsLed = nowSec;
          const gr = og.createLinearGradient(0, 0, 768, 420);
          gr.addColorStop(0, "#0b172c");
          gr.addColorStop(1, "#162642");
          og.fillStyle = gr;
          og.fillRect(0, 0, 768, 420);

          og.fillStyle = "#e9660c";
          og.fillRect(0, 0, 768, 10);
          og.fillStyle = "#f4914a";
          og.font = '700 22px "Trebuchet MS", sans-serif';
          og.textAlign = "left";
          og.fillText("GROWTHORA ADVISORY · OPERATIONS", 34, 52);

          og.fillStyle = "#ffffff";
          og.font = '700 32px "Trebuchet MS", sans-serif';
          og.fillText("Project Delivery & Live Workflow", 34, 98);

          // Live animated workflow progress bars
          bars.forEach(([label, base, col], i) => {
            const y = 148 + i * 58;
            const pulse = base + Math.sin(nowSec * 1.4 + i * 1.2) * 0.05;
            const pct = Math.min(0.98, Math.max(0.45, pulse));
            og.fillStyle = "#cbd5e1";
            og.font = '600 20px "Trebuchet MS", sans-serif';
            og.fillText(label, 34, y);
            og.fillStyle = "rgba(255,255,255,0.12)";
            og.fillRect(210, y - 18, 450, 22);
            og.fillStyle = col;
            og.fillRect(210, y - 18, 450 * pct, 22);
            og.fillStyle = "#ffffff";
            og.font = '700 18px "Trebuchet MS", sans-serif';
            og.fillText(`${Math.round(pct * 100)}%`, 678, y - 1);
          });

          // Bottom ticker line
          const shift = (nowSec * 70) % 768;
          og.fillStyle = "rgba(233,102,12,0.22)";
          og.fillRect(0, 376, 768, 44);
          og.fillStyle = "#f8fafc";
          og.font = '600 18px "Trebuchet MS", sans-serif';
          const msg = "PLAN  →  EXECUTE  →  DELIVER  →  GROW    •    MSME & STARTUP ENABLEMENT    •    ";
          og.fillText(msg + msg, -shift, 404);
          ot.needsUpdate = true;
        };
        opsLedDraw(0);
      }

      // Crisp ceiling black trim tracks & sleek recessed linear LED light strips
      [-2.8, -0.9, 1.0].forEach((lz) => {
        box(B, 4.3, 0.025, 0.04, 6.6, Y + 2.96, lz, opsFrame, false);
      });
      [5.55, 7.65].forEach((lx) => {
        box(B, 0.09, 0.025, 5.2, lx, Y + 2.955, -0.9, opsLed, false);
        box(B, 0.13, 0.018, 5.22, lx, Y + 2.968, -0.9, opsFrame, false);
      });

      // Helper for warm wood-slat low planter cabinet filled with lush indoor foliage
      const addPlanterCab = (cx, cz, w, d, rows, cols) => {
        box(B, w, 0.62, d, cx, Y + 0.31, cz, opsCabWood);
        box(B, w + 0.03, 0.035, d + 0.03, cx, Y + 0.625, cz, opsFrame, false);
        box(B, w - 0.12, 0.02, d - 0.12, cx, Y + 0.648, cz, opsSoil, false);
        // Subtle vertical wood cabinet seams
        const count = Math.max(2, Math.round(Math.max(w, d) / 0.55));
        for (let i = 1; i < count; i++) {
          const frac = i / count - 0.5;
          if (w >= d) {
            box(B, 0.015, 0.56, d + 0.01, cx + frac * w, Y + 0.3, cz, opsFrame, false);
          } else {
            box(B, w + 0.01, 0.56, 0.015, cx, Y + 0.3, cz + frac * d, opsFrame, false);
          }
        }
        // Dense multi-tone green foliage blades/clusters
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const px = cx + (cols === 1 ? 0 : (c / (cols - 1) - 0.5) * (w - 0.24));
            const pz = cz + (rows === 1 ? 0 : (r / (rows - 1) - 0.5) * (d - 0.2));
            const lfMat = (r + c) % 3 === 0 ? opsLeafA : (r + c) % 3 === 1 ? opsLeafB : opsLeafC;
            const puff = mesh(B, SP(0.115, 8), lfMat, px, Y + 0.72 + ((r * 3 + c) % 3) * 0.035, pz);
            puff.scale.set(1.05, 0.9, 1.05);
            const tip = mesh(B, CY(0.018, 0.04, 0.22, 5), lfMat, px, Y + 0.8 + ((r + c) % 2) * 0.04, pz);
            tip.rotation.set(((r - 0.5) * 0.35), (c * 1.1), ((c % 2 ? 1 : -1) * 0.28));
          }
        }
      };
      // Back-wall planter credenza below the black display + right-side window planter credenza
      addPlanterCab(6.58, -4.12, 2.9, 0.44, 2, 10);
      addPlanterCab(8.56, -1.1, 0.46, 3.6, 10, 2);

      // Long shared light-oak Operations bench table (aligned along Z for clear side-to-side seating)
      const benchX = 6.68;
      const benchZ = -0.78;
      const benchW = 1.62;
      const benchL = 3.68;
      box(B, benchW, 0.055, benchL, benchX, Y + 0.745, benchZ, opsOak);
      // Dark matte-black central pedestal legs & floor runners
      [-1.12, 1.12].forEach((dz) => {
        box(B, 0.42, 0.7, 0.52, benchX, Y + 0.35, benchZ + dz, opsFrame);
        box(B, 1.24, 0.04, 0.14, benchX, Y + 0.02, benchZ + dz, opsFrame, false);
      });
      box(B, 0.26, 0.12, benchL - 0.5, benchX, Y + 0.66, benchZ, opsFrame, false);

      // Low grey upholstered acoustic privacy divider running down the center of the bench
      box(B, 0.045, 0.28, benchL - 0.42, benchX, Y + 0.91, benchZ, opsDivider, false);

      // 6 Workstations (3 left side facing +X, 3 right side facing -X) with live active Growthora monitor screens, keyboards, phones, grey chairs & seated staff
      const seatZs = [-1.92, -0.78, 0.36];
      const opsScrCanvases = [];
      const addOpsDeskGear = (mx, mz, dir, idx) => {
        // Silver back shell (center side) + thin dark bezel + live active Growthora screen (facing worker at dir * X)
        box(B, 0.025, 0.3, 0.48, mx, Y + 1.0, mz, opsSilver, false);
        box(B, 0.015, 0.28, 0.45, mx + dir * 0.016, Y + 1.0, mz, opsBezel, false);
        const mc = document.createElement("canvas");
        mc.width = 256;
        mc.height = 160;
        const mg = mc.getContext("2d");
        const mt = registerTex(new THREE.CanvasTexture(mc));
        mt.colorSpace = THREE.SRGBColorSpace;
        const scrMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(0.42, 0.25),
          new THREE.MeshBasicMaterial({ map: mt, toneMapped: false })
        );
        scrMesh.position.set(mx + dir * 0.026, Y + 1.0, mz);
        scrMesh.rotation.y = dir < 0 ? -Math.PI / 2 : Math.PI / 2;
        B.add(scrMesh);
        opsScrCanvases.push({ g: mg, t: mt, idx });

        box(B, 0.025, 0.14, 0.07, mx - dir * 0.02, Y + 0.84, mz, opsSilver, false);
        box(B, 0.12, 0.012, 0.14, mx, Y + 0.778, mz, opsSilver, false);
        // Keyboard & mouse on worker's side of the bench
        box(B, 0.11, 0.012, 0.3, mx + dir * 0.24, Y + 0.779, mz, opsFrame, false);
        box(B, 0.06, 0.014, 0.04, mx + dir * 0.24, Y + 0.78, mz + 0.21, opsFrame, false);
        // Small desktop tablet/phone stand
        box(B, 0.04, 0.09, 0.06, mx + dir * 0.16, Y + 0.81, mz - 0.26, opsFrame, false);
      };

      seatZs.forEach((sz, rowIdx) => {
        // Left side worker (chair at X = 5.44 facing +X toward bench)
        addOpsDeskGear(benchX - 0.24, sz, -1, rowIdx);
        const pL = person(true, pid++);
        pL.g.position.set(5.44, Y, sz);
        pL.g.rotation.y = Math.PI / 2;
        B.add(pL.g);
        seatedP.push(pL);
        chairAt(5.44, Y, sz, Math.PI / 2, 0xa2a7ae, false);

        // Right side worker (chair at X = 7.92 facing -X toward bench)
        addOpsDeskGear(benchX + 0.24, sz, 1, rowIdx + 3);
        const pR = person(true, pid++);
        pR.g.position.set(7.92, Y, sz);
        pR.g.rotation.y = -Math.PI / 2;
        B.add(pR.g);
        seatedP.push(pR);
        chairAt(7.92, Y, sz, -Math.PI / 2, 0xa2a7ae, false);
      });

      const prevOpsLedDraw = opsLedDraw;
      let lastOpsScr = -1;
      opsLedDraw = (nowSec) => {
        prevOpsLedDraw(nowSec);
        if (Math.abs(nowSec - lastOpsScr) < 0.25) return;
        lastOpsScr = nowSec;
        opsScrCanvases.forEach(({ g, t, idx }) => {
          g.fillStyle = idx % 2 ? "#0f172a" : "#f8fafc";
          g.fillRect(0, 0, 256, 160);
          g.fillStyle = idx % 2 ? "#e9660c" : "#0e2244";
          g.fillRect(0, 0, 256, 22);
          g.fillStyle = "#ffffff";
          g.font = '700 11px "Trebuchet MS", sans-serif';
          g.fillText("GROWTHORA OPS", 10, 15);
          // Animated bars / activity rows
          for (let b = 0; b < 4; b++) {
            const wBar = 40 + ((Math.sin(nowSec * 1.8 + idx + b * 1.4) + 1) * 0.5) * 145;
            g.fillStyle = ["#e9660c", "#38bdf8", "#22c55e", "#eab308"][(b + idx) % 4];
            g.fillRect(16, 40 + b * 24, wBar, 12);
          }
          g.fillStyle = idx % 2 ? "rgba(255,255,255,0.22)" : "rgba(15,23,42,0.18)";
          const cursorY = 136;
          g.fillRect(16, cursorY, 180 + Math.sin(nowSec * 4 + idx) * 20, 8);
          t.needsUpdate = true;
        });
      };
      opsLedDraw(0);

      // Corner indoor potted plants matching the bright greenery in the reference photo
      plant(4.65, Y, -3.95, 0.92);
      plant(8.42, Y, -3.85, 0.98);
      plant(4.62, Y, 1.98, 0.68);
      plant(8.46, Y, 1.92, 0.78);
    }

    // Old [-6.5] wood slab & hidden discT moved in front of the Branch Manager wood slat feature wall above

    // Luxury Founder Cabin Interior (marble wall, balanced almirah shelves, waterfall desk, mesh headrest chair & integrated Growthora LED wall)
    {
      const FY = Y + 0.036;
      const walnut = M(0x5a3118, { roughness: 0.42, metalness: 0.05 });
      const oak = M(0xb88652, { roughness: 0.5 });
      const oakBack = M(0x8e6136, { roughness: 0.55 });
      const goldM = M(0xd6aa4b, { metalness: 0.8, roughness: 0.25 });
      const mahogany = M(0x581e18, { roughness: 0.35 });
      const frameMat = M(0x181a1f, { roughness: 0.45, metalness: 0.25 });
      const alumM = M(0xc8cdd4, { metalness: 0.8, roughness: 0.28 });

      // Full-cabin polished stone tile flooring cleanly above structural slab
      const cabTileT = tex(768, 768, (c) => {
        c.fillStyle = "#dfd7cc";
        c.fillRect(0, 0, 768, 768);
        c.strokeStyle = "#c8bfb2";
        c.lineWidth = 3;
        for (let g = 0; g <= 768; g += 128) {
          c.beginPath();
          c.moveTo(g, 0);
          c.lineTo(g, 768);
          c.stroke();
          c.beginPath();
          c.moveTo(0, g);
          c.lineTo(768, g);
          c.stroke();
        }
      });
      cabTileT.wrapS = THREE.RepeatWrapping;
      cabTileT.wrapT = THREE.RepeatWrapping;
      cabTileT.repeat.set(1.5, 1.5);
      box(
        B,
        5.32,
        0.024,
        5.56,
        1.05,
        Y + 0.024,
        0.62,
        M(0xffffff, { map: cabTileT, roughness: 0.22, metalness: 0.05 }),
        false
      );

      // Solid rear wall + Center warm veined marble feature panel with integrated embossed gold lettering
      box(B, 5.36, 2.58, 0.08, 1.05, Y + 1.32, -2.24, M(0xeadfd2, { roughness: 0.65 }), false);
      const marbleT = tex(1024, 1200, (c) => {
        c.fillStyle = "#efe8df";
        c.fillRect(0, 0, 1024, 1200);
        const veins = [
          [[40, 120], [260, 220], [490, 190], [720, 340], [990, 280]],
          [[0, 410], [210, 500], [470, 460], [680, 620], [1024, 560]],
          [[90, 760], [310, 700], [560, 820], [800, 770], [1020, 910]],
          [[30, 1040], [270, 990], [520, 1110], [780, 1020], [1010, 1160]],
          [[640, 0], [540, 260], [610, 540], [460, 840], [580, 1200]],
        ];
        veins.forEach((pts, idx) => {
          c.strokeStyle = idx % 2 ? "rgba(186,154,118,0.34)" : "rgba(164,132,96,0.22)";
          c.lineWidth = idx % 2 ? 7 : 12;
          c.beginPath();
          pts.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py)));
          c.stroke();
        });
        c.save();
        c.textAlign = "center";
        c.textBaseline = "middle";
        const gr = c.createLinearGradient(160, 100, 860, 220);
        gr.addColorStop(0, "#7c4b0c");
        gr.addColorStop(0.5, "#c9922c");
        gr.addColorStop(1, "#704209");
        c.fillStyle = "rgba(50,30,8,0.28)";
        c.font = 'italic 700 96px "Segoe Script", "Brush Script MT", Georgia, serif';
        c.fillText("Nikhil Sankhala", 516, 154, 900);
        c.fillStyle = gr;
        c.fillText("Nikhil Sankhala", 512, 150, 900);
        c.fillStyle = "#6c450d";
        c.font = '700 30px "Trebuchet MS", sans-serif';
        c.fillText("FOUNDER & CEO  ·  GROWTHORA ADVISORY", 512, 232, 880);
        c.restore();
      });
      box(B, 2.04, 2.54, 0.06, 0.9, Y + 1.3, -2.14, M(0xffffff, { map: marbleT, roughness: 0.25, metalness: 0.04 }));
      // 3 larger gold-framed recognition photos below "Nikhil Sankhala" on the marble wall
      {
        const wallPhotos = [
          { url: "/award.avif", x: 0.24 },
          { url: "/img_4.avif", x: 0.9 },
          { url: "/recog.avif", x: 1.56 },
        ];
        const frameW = 0.65;
        const frameH = 0.66;
        const photoY = FY + 1.56;
        wallPhotos.forEach(({ url, x }) => {
          const pTex = loadPhotoTex(url);
          pTex.anisotropy = maxAniso;
          // Outer gold frame backing box
          box(B, frameW, frameH, 0.032, x, photoY, -2.094, goldM, false);
          // Photo mounted directly on front face of a BoxGeometry to prevent z-fighting
          const pMat = new THREE.MeshBasicMaterial({ map: pTex, toneMapped: false });
          const pMesh = new THREE.Mesh(
            new THREE.BoxGeometry(frameW - 0.055, frameH - 0.055, 0.018),
            [goldM, goldM, goldM, goldM, pMat, goldM]
          );
          pMesh.position.set(x, photoY, -2.075);
          B.add(pMesh);
        });
      }

      const addDeskTrophy = (x, y, z, ry = 0, sc = 1) => {
        const tg = new THREE.Group();
        tg.position.set(x, y, z);
        tg.rotation.y = ry;
        tg.scale.setScalar(sc);
        B.add(tg);
        box(tg, 0.14, 0.03, 0.12, 0, 0.015, 0, mahogany, false);
        box(tg, 0.09, 0.16, 0.08, 0, 0.11, 0, mahogany, false);
        box(tg, 0.075, 0.12, 0.008, 0, 0.11, 0.043, goldM, false);
        const st = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.024, 0.14, 12), goldM);
        st.position.set(0, 0.26, 0);
        tg.add(st);
        const hd = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), goldM);
        hd.position.set(0, 0.35, 0);
        tg.add(hd);
        [-1, 1].forEach((s) => {
          const wg = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.14, 0.03), goldM);
          wg.position.set(s * 0.045, 0.34, 0);
          wg.rotation.z = -s * 0.42;
          tg.add(wg);
        });
      };

      // Certificate & accreditation textures for Founder almirah shelves
      const certMainT = tex(640, 480, (c) => {
        c.fillStyle = "#faf8f4";
        c.fillRect(0, 0, 640, 480);
        c.strokeStyle = "#b88933";
        c.lineWidth = 10;
        c.strokeRect(18, 18, 604, 444);
        c.fillStyle = "#111827";
        c.textAlign = "center";
        c.font = '700 28px Georgia, serif';
        c.fillText("CERTIFICATE OF EXCELLENCE", 320, 96);
        c.fillStyle = "#0e2244";
        c.font = '700 24px Georgia, serif';
        c.fillText("GLOBAL BUSINESS LEADER AWARD", 320, 164);
        c.fillStyle = "#92621a";
        c.font = 'italic 700 38px Georgia, serif';
        c.fillText("Nikhil Sankhala", 320, 238);
        c.fillStyle = "#374151";
        c.font = '600 17px "Trebuchet MS", sans-serif';
        c.fillText("GROWTHORA ADVISORY PRIVATE LIMITED", 320, 290);
        c.fillText("MSME & STARTUP ECOSYSTEM · 2026", 320, 326);
        c.fillStyle = "#0e2244";
        c.font = '700 16px "Trebuchet MS", sans-serif';
        c.fillText("MSME · #startupindia · New Delhi", 320, 405);
      });

      const isoCertT = tex(520, 640, (c) => {
        c.fillStyle = "#ffffff";
        c.fillRect(0, 0, 520, 640);
        c.strokeStyle = "#b88933";
        c.lineWidth = 8;
        c.strokeRect(18, 18, 484, 604);
        c.fillStyle = "#0e2244";
        c.textAlign = "center";
        c.font = '700 30px Georgia, serif';
        c.fillText("ISO 9001 : 2015", 260, 110);
        c.fillStyle = "#b88933";
        c.fillRect(120, 134, 280, 5);
        c.fillStyle = "#334155";
        c.font = '600 20px "Trebuchet MS", sans-serif';
        c.fillText("QUALITY MANAGEMENT SYSTEM", 260, 185);
        c.fillStyle = "#0f172a";
        c.font = '700 25px Georgia, serif';
        c.fillText("GROWTHORA ADVISORY", 260, 280);
        c.fillText("PRIVATE LIMITED", 260, 318);
        c.fillStyle = "#e6be68";
        c.beginPath();
        c.arc(260, 485, 52, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#0e2244";
        c.font = '700 19px "Trebuchet MS", sans-serif';
        c.fillText("CERTIFIED", 260, 492);
      });

      const shelfCertCard = (tx, w, h, x, y, z) => {
        box(B, w + 0.035, h + 0.035, 0.024, x, y + h / 2, z, goldM, false);
        box(B, w + 0.016, h + 0.016, 0.028, x, y + h / 2, z + 0.002, frameMat, false);
        flat(tx, w, h, x, y + h / 2, z + 0.02, 0, false);
      };

      // Symmetrical 5-tier oak backlit almirahs with balanced certificates, awards, books & decor
      const bookCols = [0x222938, 0x3b2c20, 0x1d3b32, 0x4f2329, 0x8b6e4e, 0xd8cfc2, 0x26282e];
      const vaseM = [M(0xe6dfd3, { roughness: 0.45 }), M(0x28292e, { roughness: 0.35 }), M(0xd8cfc3, { roughness: 0.5 })];
      const addBookGroup = (bx, sy, cz, count, seedIdx) => {
        for (let k = 0; k < count; k++) {
          const bh = 0.22 + ((k * 3 + seedIdx) % 4) * 0.032;
          box(
            B,
            0.034,
            bh,
            0.16,
            bx + (k - (count - 1) / 2) * 0.044,
            sy + bh / 2,
            cz + 0.02,
            M(bookCols[(k + seedIdx) % bookCols.length], { roughness: 0.72 }),
            false
          );
        }
      };

      const buildAlmirah = (cx, w, sideTag) => {
        const cw = w - 0.08;
        const cz = -1.96;
        box(B, w, 2.52, 0.04, cx, FY + 1.26, -2.14, oakBack);
        [-1, 0, 1].forEach((s) =>
          box(B, s ? 0.05 : 0.034, 2.52, 0.34, cx + (s * cw) / 2, FY + 1.26, cz, oak)
        );
        const rows = 5;
        const shH = 2.42 / rows;
        for (let r = 0; r <= rows; r++) {
          const sy = FY + 0.04 + r * shH;
          box(B, w, 0.036, 0.35, cx, sy, cz, oak);
          if (r < rows) {
            box(B, cw - 0.06, 0.014, 0.035, cx, sy + shH - 0.028, -2.07, glow, false);
            const yBase = sy + 0.02;
            const bxL = cx - cw * 0.25;
            const bxR = cx + cw * 0.25;
            if (r === 0) {
              // Bottom shelf: horizontal book stack + ceramic vessel
              box(B, 0.22, 0.04, 0.16, bxL, yBase + 0.02, cz + 0.02, M(bookCols[0]), false);
              box(B, 0.2, 0.036, 0.15, bxL, yBase + 0.058, cz + 0.02, M(bookCols[4]), false);
              const v0 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.16, 14), vaseM[1]);
              v0.position.set(bxR, yBase + 0.08, cz + 0.02);
              B.add(v0);
            } else if (r === 1) {
              // Shelf 1: Books + small ceramic decor
              addBookGroup(bxL, yBase, cz, 4, sideTag + 1);
              if (sideTag > 1) {
                box(B, 0.2, 0.028, 0.15, bxR, yBase + 0.014, cz + 0.02, white, false);
                const rg = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.022, 10, 24), vaseM[2]);
                rg.position.set(bxR, yBase + 0.108, cz + 0.03);
                B.add(rg);
              } else {
                const v1 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.068, 0.18, 14), vaseM[0]);
                v1.position.set(bxR, yBase + 0.09, cz + 0.02);
                B.add(v1);
              }
            } else if (r === 2) {
              // Shelf 2: Framed Certificate + Golden Trophy / Award
              shelfCertCard(
                sideTag === 1 ? certMainT : loadPhotoTex(awardCertImg),
                0.38,
                0.28,
                bxL,
                yBase,
                cz - 0.02
              );
              addDeskTrophy(bxR, yBase, cz + 0.03, 0, 0.85);
            } else if (r === 3) {
              // Shelf 3: Books + Trophy / Potted Greenery
              addBookGroup(bxR, yBase, cz, 3, sideTag + 4);
              if (sideTag > 1) plant(bxL, yBase, cz + 0.03, 0.34);
              else addDeskTrophy(bxL, yBase, cz + 0.03, 0.15, 0.82);
            } else {
              // Shelf 4 (top): Framed Achievement / Certificate + Small Book Trio & Award Photo
              shelfCertCard(
                sideTag === 1 ? loadPhotoTex(awardCeremonyImg) : isoCertT,
                0.3,
                0.34,
                bxL,
                yBase,
                cz - 0.02
              );
              if (sideTag > 1) {
                addBookGroup(bxR, yBase, cz, 3, 2);
              } else {
                shelfCertCard(loadPhotoTex(recogImg), 0.32, 0.24, bxR, yBase, cz - 0.02);
              }
            }
          }
        }
      };
      buildAlmirah(-0.92, 1.44, 1);
      buildAlmirah(2.83, 1.7, 2);

      // Left interior architectural wall: Integrated Animated Growthora LED Display (replaces side certificates)
      box(B, 0.08, 2.58, 4.42, -1.6, Y + 1.31, 0.02, walnut);
      for (let s = -18; s <= 18; s++) {
        if (Math.abs(s) > 13) box(B, 0.025, 2.48, 0.05, -1.555, Y + 1.3, 0.25 + s * 0.11, oakBack, false);
      }
      // Sleek integrated dark anodized bezel + warm indirect top/bottom architectural strips
      box(B, 0.06, 1.58, 3.16, -1.56, FY + 1.46, 0.28, frameMat, false);
      box(B, 0.03, 0.022, 3.12, -1.545, FY + 2.28, 0.28, glow, false);
      box(B, 0.03, 0.022, 3.12, -1.545, FY + 0.64, 0.28, glow, false);
      {
        const lc = document.createElement("canvas");
        lc.width = 960;
        lc.height = 460;
        const lg = lc.getContext("2d");
        const lt = registerTex(new THREE.CanvasTexture(lc));
        lt.colorSpace = THREE.SRGBColorSpace;
        lt.anisotropy = maxAniso;
        const ledMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(3.02, 1.44),
          new THREE.MeshBasicMaterial({ map: lt, toneMapped: false })
        );
        ledMesh.position.set(-1.522, FY + 1.46, 0.28);
        ledMesh.rotation.y = Math.PI / 2;
        B.add(ledMesh);

        // Play the local Growthora video from public/ on the Founder cabin side LED screen
        const vid = document.createElement("video");
        vid.src = encodeURI("/WhatsApp Video 2026-12-22 at 4.13.27 PM.mp4");
        vid.muted = true;
        vid.loop = true;
        vid.playsInline = true;
        vid.autoplay = true;
        vid.preload = "auto";
        const vTex = registerTex(new THREE.VideoTexture(vid));
        vTex.colorSpace = THREE.SRGBColorSpace;
        vTex.anisotropy = maxAniso;
        const bindVideoTex = () => {
          ledMesh.material.map = vTex;
          ledMesh.material.needsUpdate = true;
          vid.play().catch(() => { });
        };
        vid.addEventListener("loadeddata", bindVideoTex);
        vid.addEventListener("canplay", bindVideoTex);
        vid.play().catch(() => { });
        videos.push(vid);

        const slides = [
          {
            eyebrow: "GROWTHORA ADVISORY",
            headline: "STRATEGY  →  EXECUTION  →  GROWTH",
            sub: "Structured Corporate Advisory & Enterprise Enablement",
          },
          {
            eyebrow: "OUR MISSION",
            headline: "BUSINESS TRANSFORMATION",
            sub: "Clarity Across Research, Finance, Compliance & Branding",
          },
          {
            eyebrow: "CLIENT SUCCESS",
            headline: "BUILDING STRONGER BUSINESSES",
            sub: "Institutional Readiness · MSME & Startup Growth Pathways",
          },
          {
            eyebrow: "DIGITAL GROWTH",
            headline: "OUR GROWTH JOURNEY",
            sub: "Your Vision · Our Strategy · Limitless Growth",
          },
        ];

        let lastFounderLed = -1;
        founderLedDraw = (nowSec) => {
          if (Math.abs(nowSec - lastFounderLed) < 0.08) return;
          lastFounderLed = nowSec;
          const cycle = nowSec / 4.8;
          const idx = Math.floor(cycle) % slides.length;
          const frac = cycle - Math.floor(cycle);
          const fade = Math.min(1, frac / 0.18, (1 - frac) / 0.18);
          const sl = slides[idx];

          const gr = lg.createLinearGradient(0, 0, 960, 460);
          gr.addColorStop(0, "#0b172c");
          gr.addColorStop(0.55, "#112240");
          gr.addColorStop(1, "#182847");
          lg.fillStyle = gr;
          lg.fillRect(0, 0, 960, 460);

          // Subtle moving corporate ribbon wave
          lg.strokeStyle = "rgba(233,102,12,0.28)";
          lg.lineWidth = 4;
          lg.beginPath();
          for (let x = 0; x <= 960; x += 24) {
            const yy = 365 + Math.sin(x * 0.011 + nowSec * 1.1) * 18;
            if (x) lg.lineTo(x, yy);
            else lg.moveTo(x, yy);
          }
          lg.stroke();

          // Subtle grid dots
          lg.fillStyle = "rgba(214,170,75,0.12)";
          for (let gx = 48; gx < 960; gx += 72) {
            lg.fillRect(gx, 32, 3, 3);
            lg.fillRect(gx, 424, 3, 3);
          }

          lg.save();
          lg.globalAlpha = Math.max(0.15, fade);
          lg.textAlign = "center";
          lg.textBaseline = "middle";
          lg.fillStyle = "#e9660c";
          lg.font = '700 26px "Trebuchet MS", sans-serif';
          lg.fillText(sl.eyebrow, 480, 130);

          lg.fillStyle = "#f4c873";
          lg.fillRect(360, 162, 240, 3);

          lg.fillStyle = "#ffffff";
          lg.font = '700 42px "Trebuchet MS", sans-serif';
          lg.fillText(sl.headline, 480, 224, 860);

          lg.fillStyle = "#cbd5e1";
          lg.font = '500 24px "Trebuchet MS", sans-serif';
          lg.fillText(sl.sub, 480, 294, 840);
          lg.restore();

          // Slide dots indicator
          slides.forEach((_, di) => {
            lg.fillStyle = di === idx ? "#e9660c" : "rgba(255,255,255,0.28)";
            lg.fillRect(436 + di * 24, 412, di === idx ? 18 : 8, 5);
          });
          lt.needsUpdate = true;
        };
        founderLedDraw(0);
      }

      // Clean uncluttered walnut credenza under LED wall + 1 statement trophy & curated volumes
      box(B, 0.42, 0.54, 2.9, -1.36, FY + 0.27, 0.28, walnut);
      addDeskTrophy(-1.35, FY + 0.54, -0.58, Math.PI / 2, 0.95);
      box(B, 0.26, 0.04, 0.34, -1.34, FY + 0.56, 0.85, M(0x1f2b42), false);
      box(B, 0.22, 0.035, 0.3, -1.34, FY + 0.595, 0.85, M(0xd8cfc2), false);

      // Dark walnut waterfall executive desk matching reference photo
      box(B, 2.4, 0.055, 1.06, 0.9, FY + 0.73, 1.18, walnut);
      [-1.17, 1.17].forEach((dx) => box(B, 0.055, 0.755, 1.06, 0.9 + dx, FY + 0.378, 1.18, walnut));
      box(B, 2.28, 0.44, 0.035, 0.9, FY + 0.49, 1.63, walnut, false);

      // Sleek silver open laptop, leather notebook, nameplate & trophy on desk (clear depth offsets)
      box(B, 0.25, 0.024, 0.34, 0.25, FY + 0.77, 1.32, frameMat, false);
      const lapG = new THREE.Group();
      lapG.position.set(0.92, FY + 0.76, 0.88);
      lapG.rotation.y = 0;
      B.add(lapG);
      box(lapG, 0.38, 0.015, 0.26, 0, 0.008, 0, alumM, false);
      const lid = box(lapG, 0.38, 0.25, 0.012, 0, 0.13, 0.13, alumM, false);
      lid.rotation.x = 0.22;
      const lidSc = new THREE.Mesh(
        new THREE.PlaneGeometry(0.35, 0.22),
        new THREE.MeshBasicMaterial({ map: SCR[0], toneMapped: false })
      );
      lidSc.position.set(0, 0.13, 0.118);
      lidSc.rotation.x = 0.22;
      lidSc.rotation.y = Math.PI;
      lapG.add(lidSc);
      box(lapG, 0.045, 0.05, 0.004, 0, 0.13, 0.141, frameMat, false);

      addDeskTrophy(-0.04, FY + 0.758, 0.98, 0.2, 0.92);
      const founderPlateT = tex(768, 224, (c) => {
        c.fillStyle = "#11161f";
        c.fillRect(0, 0, 768, 224);
        c.fillStyle = "#e9660c";
        c.fillRect(0, 0, 768, 12);
        c.fillStyle = "#d6aa4b";
        c.fillRect(0, 206, 768, 18);
        c.fillStyle = "#f4914a";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.font = '700 44px "Trebuchet MS", sans-serif';
        c.fillText("FOUNDER", 384, 68, 700);
        c.fillStyle = "#ffffff";
        c.font = '700 62px Georgia, serif';
        c.fillText("Nikhil Sankhala", 384, 146, 700);
      });
      const plateSideMat = MET.black;
      const plateFaceMat = new THREE.MeshBasicMaterial({ map: founderPlateT, toneMapped: false });
      const founderPlateMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.2, 0.055),
        [plateSideMat, plateSideMat, plateSideMat, plateSideMat, plateFaceMat, plateFaceMat]
      );
      founderPlateMesh.position.set(0.12, FY + 0.85, 1.46);
      founderPlateMesh.rotation.y = Math.PI * 0.94;
      B.add(founderPlateMesh);

      // Growthora orange ergonomic high-back executive chair with headrest
      chairAt(0.9, FY, 0.34, 0, 0xe9660c, true);

      // Visitor seating off to the right + plant
      chairAt(2.62, FY, 2.05, Math.PI, 0x2b2f36, false);
      plant(3.45, FY, 1.45, 1.05);

      // 3 sleek recessed ceiling light fixtures clear of global troffers
      [-0.6, 0.9, 2.4].forEach((lx) =>
        box(B, 0.54, 0.016, 0.54, lx, 9.25, 0.25, new THREE.MeshBasicMaterial({ color: 0xfff8eb }), false)
      );
    }
    plant(-3.6, Y, 4, 1.3);
  }

  /* ---------- MANAGEMENT FLOOR CORRIDOR & CABIN DOORS ---------- */
  const mDoors = [];
  let gateSign = () => { };
  {
    const Y = 6.4;
    const navy = M(0x0e2244);
    const gold = M(0xc69a45, { metalness: 0.6, roughness: 0.35 });
    const name = (t, w, x, y, z, ry) =>
      flat(
        tex(512, 100, (c) => {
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
        ry
      );
    const door = (x, z, w, axis, m, slide, y = Y, exit = false) => {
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
    door(-4.16, -3, 1.7, "z", navy, 1.6);
    door(4.16, -3, 1.7, "z", orange, 1.6);
    door(0.9, 3.45, 1.4, "x", wood, 1.45);
    door(-4.16, -3, 1.7, "z", navy, 1.6, 3.2);
    door(4.16, -3, 1.7, "z", orange, 1.6, 3.2);
    const nIn = name("Entry", 1.2, 0, 3.04, 4.86, 0);
    const nOut = name("Exit", 1.2, 0, 3.04, 4.865, 0);
    nOut.visible = false;
    gateSign = (x) => {
      nIn.visible = !x;
      nOut.visible = Boolean(x);
    };
    name("Branch Manager", 1.7, -3.85, Y + 2.65, -3, Math.PI / 2);
    name("Operations", 1.7, 3.85, Y + 2.65, -3, -Math.PI / 2);
    name("Founder", 1.5, 0.9, Y + 2.75, 3.5, 0);

    const wallX = (x0, x1, z) => {
      const w = x1 - x0;
      const c = (x0 + x1) / 2;
      pane(w, 2.6, 0.03, c, Y + 1.3, z);
      box(B, w, 0.07, 0.07, c, Y + 2.6, z, dark, false);
      [x0, x1].forEach((x) => box(B, 0.06, 2.6, 0.06, x, Y + 1.3, z, dark, false));
    };
    wallX(-1.65, 0.15, 3.45);
    wallX(1.65, 3.75, 3.45);
    box(B, 5.4, 0.07, 0.07, 1.05, Y + 2.6, -2.2, dark, false);
    pane(0.03, 2.6, 1.2, -1.65, Y + 1.3, 2.85);
    box(B, 0.07, 0.07, 5.65, -1.65, Y + 2.6, 0.625, dark, false);
    box(B, 0.06, 2.6, 0.06, -1.65, Y + 1.3, 2.25, dark, false);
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

  /* ---------- DEPARTMENTS, DESKS, EXECUTIVES, BOARDS ---------- */
  const board = (k, t, x, y, z, ry) =>
    dbl(
      tex(512, 320, (c) => {
        c.fillStyle = "#0e2244";
        c.fillRect(0, 0, 512, 320);
        c.strokeStyle = "#e9660c";
        c.lineWidth = 8;
        c.strokeRect(4, 4, 504, 312);
        c.fillStyle = "#ffc48a";
        c.textAlign = "center";
        c.font = '600 34px "Trebuchet MS", sans-serif';
        c.fillText(t, 256, 56);
        if (k === "line") {
          c.strokeStyle = "#7be07b";
          c.lineWidth = 8;
          c.beginPath();
          [
            [40, 260],
            [130, 220],
            [220, 235],
            [320, 160],
            [420, 120],
            [480, 80],
          ].forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b)));
          c.stroke();
        } else {
          ["To do", "Doing", "Done"].forEach((q, i) => {
            c.fillStyle = "#fff";
            c.font = '26px "Trebuchet MS", sans-serif';
            c.fillText(q, 90 + i * 166, 110);
            for (let j = 0; j < 3 - i; j++) {
              c.fillStyle = j % 2 ? "#e9660c" : "#8fa3c8";
              c.fillRect(30 + i * 166, 130 + j * 55, 120, 40);
            }
          });
        }
      }),
      1.3,
      0.81,
      x,
      y,
      z,
      ry
    );

  // Branch Manager already has its dedicated wall-mounted Branch Performance LED inside the cabin
  const DECO = {};

  const execs = [];
  Object.keys(FLOOR_PLAN).forEach((id, i) => {
    const g = deptGeo(id);
    const y = FLOOR_PLAN[id].y;
    const [dx, dz] = g.desk;
    if (id !== "conf" && id !== "sales" && id !== "design" && id !== "hr" && id !== "founder") {
      if (FLOOR_PLAN[id].s !== "F") {
        deskAt(dx, y, dz, 0, 2.2, 1, { dr: "R" });
        kitAt(dx + 0.15, y + 0.76, dz + 0.06, 0, id.length);
      }
      const sd = FLOOR_PLAN[id].s;
      const wing = sd === "L" || sd === "R";
      const sg = sd === "L" ? 1 : -1;
      const ry = wing ? (sg * Math.PI) / 2 : 0;
      const NP = {
        bm: ["Branch Manager", dx - 0.55, 0.86, dz - 0.42],
      }[id];
      if (NP) {
        dbl(
          tex(768, 192, (c) => {
            c.fillStyle = "#0e2244";
            c.fillRect(0, 0, 768, 192);
            c.fillStyle = "#e9660c";
            c.fillRect(0, 176, 768, 16);
            c.fillStyle = "#fff";
            c.textAlign = "center";
            c.textBaseline = "middle";
            c.font = '700 92px "Trebuchet MS", sans-serif';
            c.fillText(NP[0], 384, 92, 700);
          }),
          0.72,
          0.18,
          NP[1],
          y + NP[2],
          NP[3],
          Math.PI,
          0
        );
      }
      if (DECO[id] && wing) board(DECO[id][0], DECO[id][1], dx - sg * 1.05, y + 1.6, dz, ry);
    }
    if (id === "founder") return;
    const role = ["hr", "bm"].includes(id) ? id : "staff";
    const e = person(id === "hr", 70 + i, false, role);
    e.g.position.set(g.ex[0], y, g.ex[1]);
    e.g.rotation.y = g.erot;
    if (id === "conf") e.g.position.set(-8.2, y, -3.3);
    if (id === "hr") e.g.position.set(-7.85, y, 0.2);
    if (id === "design") e.g.position.set(7.05, y, 1.55);
    if (id === "sales") e.g.position.set(4.5, 0, 1.7);
    B.add(e.g);
    execs.push({ p: e, id });
  });

  // Proven baked seated executive Founder positioned squarely in the orange chair
  {
    const FY = 6.436;
    const founderExec = person(true, 71, false, "bm");
    founderExec.g.position.set(0.9, FY + 0.04, 0.4);
    founderExec.g.rotation.y = 0;
    B.add(founderExec.g);
    execs.push({ id: "founder", p: founderExec });
  }

  /* ---------- CEILINGS & RECESSED LED TROFFERS ---------- */
  {
    const cg = (x0, x1, z0, z1) => {
      const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0);
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, (uv.getX(i) * (x1 - x0)) / 0.6, (uv.getY(i) * (z1 - z0)) / 0.6);
      }
      return g;
    };
    const LED = new THREE.MeshBasicMaterial({ color: 0xfff4e0, toneMapped: false });
    const pos = [];
    const ceil = (x0, x1, z0, z1, y) => {
      const m = new THREE.Mesh(cg(x0, x1, z0, z1), CEILM);
      m.rotation.x = Math.PI / 2;
      m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2);
      B.add(m);
      for (let x = x0 + 1.2; x < x1 - 0.5; x += 2.4) {
        for (let z = z0 + 1.2; z < z1 - 0.5; z += 2.4) pos.push([x, y - 0.012, z]);
      }
    };
    [2.88, 6.08].forEach((y) => {
      ceil(-9, -4, -4.5, 4.5, y);
      ceil(4, 9, -4.5, 2.6, y);
      ceil(-4, 4, -4.5, -1, y);
    });
    ceil(-4, 4, 3, 4.5, 6.08);
    ceil(-2.3, 4, -1, 3, 6.08);
    ceil(-4, -3.5, -1, 3, 6.08);
    ceil(-9, 4, -4.5, 4.5, 9.28);
    ceil(4, 9, -4.5, 2.6, 9.28);
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.6, 0.02, 0.6), LED, pos.length);
    const mx = new THREE.Matrix4();
    pos.forEach((p, i) => {
      mx.makeTranslation(...p);
      im.setMatrixAt(i, mx);
    });
    B.add(im);
  }

  /* ---------- EXTERIOR PRIVACY FROSTED GLASS PANELS (obscures interior cabins from outside) ---------- */
  const extPanels = new THREE.Group();
  const doorPrivacy = [];
  {
    const frostT = TX(512, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, "#bcd6e7");
      gr.addColorStop(0.45, "#deedf7");
      gr.addColorStop(1, "#e9f3f9");
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 96) {
        g.fillStyle = "rgba(255,255,255,0.14)";
        g.fillRect(x, 0, 3, h);
      }
    });
    const extMat = new THREE.MeshStandardMaterial({
      color: 0xe6f1f8,
      map: frostT,
      roughness: 0.16,
      metalness: 0.32,
      envMapIntensity: 0.95,
      side: THREE.DoubleSide,
    });
    const pl = (w, h, x, y, z, ry) => {
      const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), extMat);
      q.position.set(x, y, z);
      q.rotation.y = ry || 0;
      q.castShadow = false;
      extPanels.add(q);
    };
    // Left wing front + outer side frosted glass
    pl(4.96, 9.52, -6.5, 4.78, 4.46);
    pl(8.96, 9.52, -8.96, 4.78, 0, Math.PI / 2);
    // Right wing front (aligned to RZ = 2.6) + exit bay + outer side frosted glass
    pl(4.96, 6.32, 6.5, 6.38, RZ - 0.04);
    pl(4.98, 3.18, 6.5, 1.6, RZ - 0.04);
    pl(7.06, 9.52, 8.96, 4.78, -0.95, Math.PI / 2);
    // Center upper mezzanine & flanking entrance glass (conceals reception & atrium depth cleanly)
    pl(6.36, 3.16, 0, 4.8, 4.66);
    pl(6.36, 0.48, 0, 2.94, 4.66);
    pl(1.92, 2.68, -2.22, 1.34, 4.66);
    pl(1.92, 2.68, 2.22, 1.34, 4.66);
    // Frosted privacy film over front automatic sliding doors while outside
    doors.forEach((dg) => {
      const dp = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 2.58), extMat);
      dp.position.set(0, 1.32, 0.028);
      dp.castShadow = false;
      dg.add(dp);
      doorPrivacy.push(dp);
    });
    extPanels.visible = false;
    doorPrivacy.forEach((dp) => {
      dp.visible = false;
    });
    B.add(extPanels);
  }

  /* ---------- FINALISE REFLECTIONS & SHADOWS ---------- */
  scene.traverse((o) => {
    if (!o.isMesh) return;
    if (o.material && o.material.isMeshBasicMaterial) return;
    o.receiveShadow = true;
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    ms.forEach((m) => {
      if (m && m.isMeshStandardMaterial && !m.userData.envSet) {
        m.userData.envSet = 1;
        if (m !== glass && m !== doorM && m !== floorM && m !== MARBLE && m.envMapIntensity === 1) {
          m.envMapIntensity = 0.3;
        }
      }
    });
  });

  // Landing dust ring for Step 1 intro
  const dustM = new THREE.MeshBasicMaterial({
    color: 0xd8c7ad,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const dust = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), dustM, 90);
  const dm4 = new THREE.Object3D();
  dust.frustumCulled = false;
  dust.visible = false;
  scene.add(dust);
  const puff = (a) => {
    dust.visible = a > 0 && a < 1;
    if (!dust.visible) return;
    dustM.opacity = 0.4 * (1 - a);
    for (let i = 0; i < 90; i++) {
      const u = (i / 90) * 4;
      const e = Math.floor(u);
      const f = u - e;
      const x = e === 0 ? -9.3 + 18.6 * f : e === 1 ? 9.3 : e === 2 ? 9.3 - 18.6 * f : -9.3;
      const z = e === 0 ? 5.9 : e === 1 ? 5.9 - 10.8 * f : e === 2 ? -4.9 : -4.9 + 10.8 * f;
      const o = a * (1.2 + (i % 5) * 0.35);
      dm4.position.set(
        x + Math.sign(x) * (e % 2 ? o : 0),
        H + 0.1 + a * (0.2 + (i % 3) * 0.2),
        z + (e % 2 ? 0 : e ? -o : o)
      );
      dm4.scale.setScalar(0.12 + a * (0.3 + (i % 4) * 0.08));
      dm4.updateMatrix();
      dust.setMatrixAt(i, dm4.matrix);
    }
    dust.instanceMatrix.needsUpdate = true;
  };

  // Visitor / client character
  const client = person(false, 60, true, "client");
  client.g.visible = false;
  B.add(client.g);
  const marker = new THREE.Mesh(
    new THREE.ConeGeometry(0.12, 0.28, 8),
    new THREE.MeshBasicMaterial({ color: 0xff7a1a })
  );
  marker.rotation.x = Math.PI;
  client.g.add(marker);

  const totalEmployees = seatedP.length + walkers.length + idle.length;
  queueMicrotask(() => setEmpCount(totalEmployees));

  // Suppress unused cam warning if needed
  void cam;

  return {
    B,
    sun,
    doors,
    sensorMat,
    cabinDoor,
    mDoors,
    exitDoor,
    gateSign,
    glass,
    doorM,
    extPanels,
    doorPrivacy,
    dust,
    puff,
    ledDraw,
    dashDraw,
    founderLedDraw,
    opsLedDraw,
    videos,
    poseSeated,
    seatedP,
    walkers,
    idle,
    salesP,
    execs,
    PEOPLE,
    plantsList,
    rp,
    visitor,
    client,
    marker,
    textures,
  };
}
