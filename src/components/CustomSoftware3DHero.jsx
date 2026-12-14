import { useEffect, useRef } from "react";
import * as THREE from "three";

const O = "#F26B21";
const S = "#FF8C42";
const C = "#C2410C";
const N = "#B43B0B";
const G = "#FFF8F3";
const W = "#FFFFFF";
const P = "#FFE4D1";

const CODE_LINES = [
  ["// tailored to your workflow", P],
  ["import { createApp } from './core'", W],
  ["import { api, db } from './services'", W],
  ["", W],
  ["const app = createApp({", W],
  ["  name: 'CustomSoftware',", P],
  ["  platforms: ['web', 'mobile'],", P],
  ["})", W],
  ["", W],
  ["app.post('/orders', async (req) => {", P],
  ["  const order = validate(req.body)", W],
  ["  await db.orders.insert(order)", W],
  ["  await api.notify('created', order)", W],
  ["  return { ok: true }", P],
  ["})", W],
  ["", W],
  ["app.deploy()", W],
];

const ease = (v) => {
  const clamped = Math.min(1, Math.max(0, v));
  return clamped * clamped * (3 - 2 * clamped);
};

const drawRoundedBox = (g, x, y, w, h, color, r = 10) => {
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.fill();
};

const drawText = (g, str, x, y, color, size, mono = false, align = "left") => {
  g.fillStyle = color;
  g.font = `${mono ? "500 " : "700 "}${size}px ${
    mono ? "Consolas, Menlo, monospace" : "Figtree, Poppins, Arial, sans-serif"
  }`;
  g.textAlign = align;
  g.fillText(str, x, y);
};

const drawAppMockup = (g, x, y, w, k) => {
  const anim = (start, fn) => {
    const v = ease((k - start) * 1.2);
    g.globalAlpha = v;
    if (v) fn((1 - v) * 30);
    g.globalAlpha = 1;
  };
  anim(3, (d) => {
    drawRoundedBox(g, x, y + d, w, 56, O);
    drawText(g, "CUSTOM SOFTWARE", x + 18, y + 37 + d, W, 24);
  });
  anim(4, (d) => {
    drawRoundedBox(g, x, y + 72 + d, w, 150, W);
    drawText(g, "TAILORED", x + 18, y + 120 + d, C, 34);
    drawText(g, "SOLUTIONS", x + 18, y + 158 + d, C, 34);
    drawRoundedBox(g, x + 18, y + 174 + d, 130, 32, S, 16);
  });
  [0, 1, 2].forEach((i) =>
    anim(5 + i * 0.5, (d) => {
      const cw = (w - 24) / 3;
      const cx = x + i * (cw + 12);
      drawRoundedBox(g, cx, y + 238 + d, cw, 130, W);
      drawRoundedBox(g, cx + 14, y + 254 + d, 40, 40, i === 1 ? C : O);
      drawRoundedBox(g, cx + 14, y + 312 + d, cw - 28, 10, "#DDDDDD", 5);
      drawRoundedBox(g, cx + 14, y + 334 + d, cw - 50, 10, "#DDDDDD", 5);
    })
  );
};

const drawGlare = (g, w, h, t) => {
  const x = (((t * 0.16) % 1.8) - 0.4) * w;
  const l = g.createLinearGradient(x, 0, x + w * 0.35, h * 0.3);
  l.addColorStop(0, "rgba(255,122,53,0)");
  l.addColorStop(0.5, "rgba(255,122,53,0.09)");
  l.addColorStop(1, "rgba(255,122,53,0)");
  g.fillStyle = l;
  g.fillRect(0, 0, w, h);
};

const drawDesktopScreen = (g, k, t) => {
  drawRoundedBox(g, 0, 0, 1600, 900, N, 0);
  drawText(g, "SOFTWARE DEVELOPMENT", 32, 50, W, 28);
  [O, S, "#777777"].forEach((c, i) =>
    drawRoundedBox(g, 1490 + i * 30, 30, 18, 18, c, 9)
  );
  let n = Math.floor(k * 55 + Math.sin(k * 9) * 4);
  let cur = false;
  CODE_LINES.forEach(([line, c], i) => {
    const y = 120 + i * 43;
    drawText(g, String(i + 1), 32, y, P, 23, true);
    const partial = line.slice(0, Math.max(0, n));
    drawText(g, partial, 86, y, c, 25, true);
    if (!cur && n <= line.length) {
      cur = true;
      if (n > 0 || i === 0) {
        drawRoundedBox(
          g,
          89 + g.measureText(partial).width,
          y - 22,
          11,
          28,
          S,
          1
        );
      }
    }
    n -= line.length + 3;
  });
  if (!cur && (t * 2) % 2 < 1) {
    drawRoundedBox(g, 89, 820, 11, 28, S, 1);
  }
  drawRoundedBox(g, 730, 86, 846, 790, G, 18);
  drawText(g, "WEB APPLICATIONS", 760, 138, C, 26);
  drawAppMockup(g, 760, 166, 786, k);

  const v = ease(k - 7.5);
  g.globalAlpha = v;
  drawRoundedBox(g, 760, 552 + (1 - v) * 30, 786, 190, N, 14);
  drawText(g, "API INTEGRATION", 784, 600 + (1 - v) * 30, W, 28);
  ["App", "API", "Database"].forEach((label, i) => {
    const x = 784 + i * 278;
    drawRoundedBox(g, x, 636, 180, 70, i === 1 ? O : W, 14);
    drawText(g, label, x + 90, 680, i === 1 ? W : C, 26, false, "center");
    if (i < 2) {
      drawRoundedBox(g, x + 186, 669, 86, 4, "#777777", 2);
      drawRoundedBox(
        g,
        x + 186 + ((t * 0.8) % 1) * 74,
        664,
        14,
        14,
        S,
        7
      );
    }
  });
  g.globalAlpha = 1;

  const now = Math.min(3, Math.floor(k / 3.5));
  ["Design", "Code", "Integrate", "Launch"].forEach((step, i) => {
    const x = 760 + i * 198;
    drawRoundedBox(g, x, 790, 186, 12, i <= now ? O : "#FFD7BF", 6);
    drawText(g, step, x, 842, i <= now ? C : "#E08B5A", 24);
  });
  drawGlare(g, 1600, 900, t);
};

const drawPhoneScreen = (g, k, t) => {
  g.clearRect(0, 0, 420, 860);
  g.save();
  drawRoundedBox(g, 0, 0, 420, 860, G, 48);
  g.clip();
  const page = ease((k - 9) / 0.9) + ease((k - 13) / 0.9);
  const atPage = (i, fn) => {
    g.save();
    g.translate((i - page) * 420, 0);
    fn();
    g.restore();
  };
  const drawHead = (a, b) => {
    drawText(g, a, 210, 110, N, 38, false, "center");
    drawText(g, b, 210, 156, N, 38, false, "center");
  };

  atPage(0, () => {
    drawHead("MOBILE", "APPLICATIONS");
    for (let i = 0; i < 4; i += 1) {
      const v = ease(k - 3 - i * 0.8);
      g.globalAlpha = v;
      const y = 200 + i * 140 + (1 - v) * 60;
      drawRoundedBox(g, 28, y, 364, 120, i ? W : O, 22);
      drawRoundedBox(g, 50, y + 30, 60, 60, i ? S : W, 16);
      drawRoundedBox(g, 132, y + 40, 210, 14, i ? C : W, 7);
      drawRoundedBox(g, 132, y + 70, 150, 12, "#CCCCCC", 6);
    }
    g.globalAlpha = 1;
  });

  atPage(1, () => {
    drawHead("TAILORED", "SOLUTIONS");
    drawRoundedBox(g, 28, 200, 364, 260, N, 26);
    [0.4, 0.65, 0.5, 0.85, 1].forEach((h, i) => {
      const v = h * 190 * ease(k - 9.6 - i * 0.2);
      drawRoundedBox(g, 60 + i * 66, 430 - v, 38, v, i === 4 ? W : S, 8);
    });
    [0, 1, 2].forEach((i) => {
      drawRoundedBox(g, 28, 490 + i * 88, 364, 70, W, 18);
      drawRoundedBox(g, 50, 509 + i * 88, 32, 32, O, 16);
      drawRoundedBox(g, 100, 519 + i * 88, 220, 12, "#CCCCCC", 6);
    });
  });

  atPage(2, () => {
    drawHead("CUSTOM", "SOFTWARE");
    const v = ease(k - 13.7);
    drawRoundedBox(g, 210 - 90 * v, 420 - 90 * v, 180 * v, 180 * v, O, 90 * v);
    if (v > 0.9) drawText(g, "✓", 210, 455, W, 100, false, "center");
    drawText(g, "Launched", 210, 590, C, 36, false, "center");
  });

  drawRoundedBox(g, 145, 18, 130, 32, N, 16);
  drawRoundedBox(g, 28, 770, 364, 60, N, 30);
  [0, 1, 2].forEach((i) =>
    drawRoundedBox(
      g,
      150 + i * 50,
      792,
      Math.round(page) === i ? 28 : 16,
      16,
      Math.round(page) === i ? O : W,
      8
    )
  );
  drawGlare(g, 420, 860, t + 3);
  g.restore();
};

export default function CustomSoftware3DHero() {
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.touchAction = "pan-y";
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    const world = new THREE.Group();
    scene.add(world);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xdddddd, 0.8));

    const sun = new THREE.DirectionalLight(0xffffff, 0.45);
    sun.position.set(4, 9, 7);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
    scene.add(sun);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.ShadowMaterial({ opacity: 0.1 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.5;
    floor.receiveShadow = true;
    scene.add(floor);

    const geometries = [floor.geometry];
    const materials = [floor.material];
    const textures = [];

    const makeMat = (c) => {
      const m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: 0.1 });
      materials.push(m);
      return m;
    };

    const slab = (w, h, d, r, c, x, y, z, parent = world) => {
      const s = new THREE.Shape();
      const a = -w / 2;
      const b = -h / 2;
      s.moveTo(a + r, b);
      s.lineTo(-a - r, b);
      s.quadraticCurveTo(-a, b, -a, b + r);
      s.lineTo(-a, -b - r);
      s.quadraticCurveTo(-a, -b, -a - r, -b);
      s.lineTo(a + r, -b);
      s.quadraticCurveTo(a, -b, a, -b - r);
      s.lineTo(a, b + r);
      s.quadraticCurveTo(a, b, a + r, b);

      const geom = new THREE.ExtrudeGeometry(s, {
        depth: d,
        bevelEnabled: true,
        bevelSize: 0.02,
        bevelThickness: 0.02,
        bevelSegments: 2,
      });
      geom.translate(0, 0, -d / 2);
      geometries.push(geom);
      const mesh = new THREE.Mesh(geom, makeMat(c));
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      parent.add(mesh);
      return mesh;
    };

    const screens = [];
    const makeScreen = (w, h, pw, ph, draw, x, y, z, parent = world) => {
      const cv = document.createElement("canvas");
      cv.width = pw;
      cv.height = ph;
      const tex = new THREE.CanvasTexture(cv);
      tex.anisotropy = 8;
      textures.push(tex);
      const geom = new THREE.PlaneGeometry(w, h);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        toneMapped: false,
      });
      geometries.push(geom);
      materials.push(mat);
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(x, y, z);
      parent.add(mesh);
      screens.push({ g: cv.getContext("2d"), t: tex, draw });
      return mesh;
    };

    const shell = (m) => {
      m.material.metalness = 0.65;
      m.material.roughness = 0.25;
      return m;
    };

    const mon = new THREE.Group();
    world.add(mon);
    shell(slab(6.5, 3.8, 0.18, 0.14, N, -0.35, 0.55, 0, mon));
    makeScreen(6.25, 3.52, 1600, 900, drawDesktopScreen, -0.35, 0.57, 0.12, mon);
    shell(slab(0.7, 1.1, 0.12, 0.05, "#D8D8D8", -0.35, -1.75, -0.2, mon));
    shell(slab(2.2, 0.1, 1, 0.04, "#D8D8D8", -0.35, -2.28, 0, mon));

    const kb = new THREE.Group();
    kb.position.set(-0.8, -2.4, 1.9);
    world.add(kb);
    shell(slab(3.4, 0.1, 1.15, 0.04, "#D8D8D8", 0, 0, 0, kb));
    for (let r = 0; r < 4; r += 1) {
      for (let i = 0; i < 13; i += 1) {
        slab(0.19, 0.05, 0.17, 0.02, r === 1 && i === 12 ? O : W, -1.5 + i * 0.25, 0.08, -0.38 + r * 0.25, kb);
      }
    }

    const ph = new THREE.Group();
    world.add(ph);
    shell(slab(1.58, 3.2, 0.16, 0.2, N, 0, 0, 0, ph));
    makeScreen(1.46, 2.99, 420, 860, drawPhoneScreen, 0, 0, 0.12, ph);

    const rim = new THREE.PointLight(0xe5480f, 1.6, 12);
    const rim2 = new THREE.PointLight(0xff7a35, 1, 10);
    scene.add(rim, rim2);

    const gc = document.createElement("canvas");
    gc.width = gc.height = 256;
    const gx = gc.getContext("2d");
    const rg = gx.createRadialGradient(128, 128, 0, 128, 128, 128);
    rg.addColorStop(0, "rgba(255,122,53,0.28)");
    rg.addColorStop(1, "rgba(255,122,53,0)");
    gx.fillStyle = rg;
    gx.fillRect(0, 0, 256, 256);
    const glowTex = new THREE.CanvasTexture(gc);
    const glowGeom = new THREE.PlaneGeometry(11, 5);
    const glowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
    });
    textures.push(glowTex);
    geometries.push(glowGeom);
    materials.push(glowMat);
    const glow = new THREE.Mesh(glowGeom, glowMat);
    glow.rotation.x = -Math.PI / 2;
    glow.position.set(0, -2.49, 0.5);
    scene.add(glow);

    const makeCurve = (pts) =>
      new THREE.CatmullRomCurve3(
        pts.map((v) => new THREE.Vector3(...v)),
        true,
        "centripetal"
      );
    const eye = makeCurve([
      [0, 1.2, 13],
      [-4, 1, 7.6],
      [1.2, 0.9, 8],
      [5.2, 0.1, 7.2],
      [3.8, 2.4, 11.5],
      [-4.5, 2, 11.5],
    ]);
    const aim = makeCurve([
      [0, 0, 0],
      [-1.6, 0.6, 0],
      [0.8, 0.5, 0],
      [2.2, -0.4, 0.8],
      [0, 0, 0],
      [-0.2, 0, 0],
    ]);

    let mx = 0;
    let sx = 0;
    const onPointerMove = (e) => {
      if (stage.clientWidth > 0) mx = e.offsetX / stage.clientWidth - 0.5;
    };
    const onPointerLeave = () => {
      mx = 0;
    };
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerleave", onPointerLeave);

    const updateSize = () => {
      const w = stage.clientWidth || 480;
      const h = stage.clientHeight || 420;
      renderer.setSize(w, h);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(updateSize);
    ro.observe(stage);
    updateSize();

    let last = -1;
    let start;
    const pos = new THREE.Vector3();
    const look = new THREE.Vector3();

    renderer.setAnimationLoop((ms) => {
      if (start === undefined) start = ms;
      const t = (ms - start) / 1000;
      const k = still ? 12 : t % 18;
      const a = still ? 0 : t;
      if (t - last > 0.033) {
        last = t;
        screens.forEach((s) => {
          s.draw(s.g, k, t);
          s.t.needsUpdate = true;
        });
      }
      mon.position.y = 0.08 + Math.sin(a * 0.9) * 0.07;
      mon.rotation.z = Math.sin(a * 0.55) * 0.008;
      ph.position.set(2.9, -0.55 + Math.sin(a * 1.1 + 2) * 0.13, 1.5);
      ph.rotation.set(
        Math.sin(a * 0.7) * 0.04,
        -0.3 + Math.sin(a * 0.5) * 0.16,
        Math.sin(a * 0.6) * 0.025
      );
      rim.position.set(Math.sin(a * 0.45) * 5, 2.2, 2.4);
      rim2.position.set(-Math.sin(a * 0.35) * 4, -1.2, 3);

      const u = still ? 0 : (t / 18) % 1;
      eye.getPoint(u, pos);
      aim.getPoint(u, look);
      sx += (mx - sx) * 0.05;
      pos.sub(look);
      const near = 0.97 + 0.07 * Math.min(1, Math.max(0, (pos.length() - 7) / 6));
      pos.x *= 0.4;
      pos.y *= 0.5;
      pos.normalize().multiplyScalar(Math.max(11.5, 15.5 / cam.aspect) * near);
      look.multiplyScalar(0.15);
      pos.add(look);
      pos.x += sx * 0.6;
      cam.position.copy(pos);
      cam.lookAt(look);
      renderer.render(scene, cam);
    });

    return () => {
      renderer.setAnimationLoop(null);
      ro.disconnect();
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === stage) {
        stage.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="sdp-3d-stage"
      role="img"
      aria-label="3D development workspace where code becomes a web and mobile application connected to APIs and a database"
    />
  );
}
