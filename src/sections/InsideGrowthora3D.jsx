import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";

const ROOM_DATA = [
  {
    name: "Research",
    desc: "Scheme screening, eligibility checklist and official guideline review.",
    output: "Opportunity shortlist",
    floorColor: "#d9c3a5",
  },
  {
    name: "Finance",
    desc: "DPR, CMA, projections and assumptions review.",
    output: "Redacted financial model",
    floorColor: "#b9c3cc",
  },
  {
    name: "Documentation",
    desc: "Document checklist, completeness review and application preparation.",
    output: "Sample checklist",
    floorColor: "#d5cfc4",
  },
  {
    name: "Creative",
    desc: "Pitch narrative, market research and slide design.",
    output: "Sample deck preview",
    floorColor: "#e8b48a",
  },
  {
    name: "Technology",
    desc: "Website planning, development, testing and SEO.",
    output: "Demo website",
    floorColor: "#a9b4bd",
  },
  {
    name: "Client support",
    desc: "Milestone communication and query handling.",
    output: "Anonymised status timeline",
    floorColor: "#e6d2b5",
  },
];

const WOOD = "#c89463";
const DARK = "#2b313a";
const WHITE = "#f4f1ec";
const ORANGE = "#e8751f";
const METAL = { metalness: 0.6, roughness: 0.35 };

function buildOfficeScene(scene) {
  const mats = {};
  const getMat = (color, opts) => {
    const key = color + JSON.stringify(opts || 0);
    if (!mats[key]) {
      const m = new THREE.MeshStandardMaterial({ roughness: 0.7, ...opts });
      m.color.set(color);
      mats[key] = m;
    }
    return mats[key];
  };

  const addMesh = (group, geo, mat, x, y, z, shadow = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = shadow;
    m.receiveShadow = shadow;
    group.add(m);
    return m;
  };

  const box = (group, w, h, d, c, x, y, z, opts) =>
    addMesh(
      group,
      new THREE.BoxGeometry(w, h, d),
      getMat(c, opts),
      x,
      y,
      z,
      !(opts && opts.transparent)
    );

  const cyl = (group, a, b, h, c, x, y, z) =>
    addMesh(group, new THREE.CylinderGeometry(a, b, h, 24), getMat(c), x, y, z);

  const ball = (group, r, c, x, y, z) =>
    addMesh(group, new THREE.SphereGeometry(r, 16, 12), getMat(c), x, y, z);

  const makeGroup = (parent, x, z, rotY = 0) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    parent.add(g);
    return g;
  };

  const addChair = (p, x, z, r, c = DARK) => {
    const g = makeGroup(p, x, z, r);
    box(g, 0.55, 0.1, 0.52, c, 0, 0.55, 0);
    box(g, 0.52, 0.62, 0.09, c, 0, 0.96, 0.25);
    cyl(g, 0.05, 0.05, 0.45, "#888", 0, 0.3, 0);
    box(g, 0.6, 0.05, 0.08, DARK, 0, 0.08, 0);
    box(g, 0.08, 0.05, 0.6, DARK, 0, 0.08, 0);
  };

  const addPerson = (p, x, z, c) => {
    const g = makeGroup(p, x, z);
    cyl(g, 0.19, 0.25, 0.62, c, 0, 0.92, 0);
    ball(g, 0.18, "#c68d68", 0, 1.42, 0);
    ball(g, 0.185, "#2a1d17", 0, 1.49, 0.04);
  };

  const addDesk = (p, x, z, r, whoColor) => {
    const g = makeGroup(p, x, z, r);
    box(g, 1.7, 0.09, 0.82, WOOD, 0, 0.86, 0);
    [-0.78, 0.78].forEach((a) => box(g, 0.07, 0.82, 0.72, WHITE, a, 0.41, 0));
    box(g, 0.82, 0.5, 0.05, DARK, 0, 1.27, -0.18);
    box(g, 0.74, 0.42, 0.01, "#8fd0ff", 0, 1.27, -0.15, { emissive: 0x2a6a99 });
    box(g, 0.08, 0.16, 0.06, DARK, 0, 0.98, -0.2);
    box(g, 0.55, 0.03, 0.19, "#ddd", 0, 0.92, 0.17);
    cyl(g, 0.07, 0.06, 0.14, ORANGE, 0.62, 0.98, 0.12);
    box(g, 0.3, 0.05, 0.38, WHITE, -0.58, 0.93, 0.05);
    addChair(g, 0, 0.7, 0);
    if (whoColor) addPerson(g, 0, 0.66, whoColor);
  };

  const addPlant = (p, x, z) => {
    cyl(p, 0.24, 0.17, 0.46, WHITE, x, 0.23, z);
    [
      [0, 0.78, 0, 0.3],
      [0.15, 1.05, 0.05, 0.21],
      [-0.14, 1, -0.08, 0.2],
      [0, 1.27, 0, 0.16],
    ].forEach((a) => ball(p, a[3], "#4f8a57", x + a[0], a[1], z + a[2]));
  };

  const addShelf = (p, x, z) => {
    box(p, 2.2, 1.9, 0.42, WOOD, x, 0.95, z);
    for (let y = 0; y < 3; y++) {
      box(p, 2.05, 0.5, 0.05, "#8a603d", x, 0.38 + y * 0.59, z + 0.2);
      for (let i = 0; i < 9; i++) {
        box(
          p,
          0.14,
          0.34 + (i % 3) * 0.04,
          0.2,
          [ORANGE, DARK, WHITE, "#5d8aa8"][(i + y) % 4],
          x - 0.86 + i * 0.21,
          0.34 + y * 0.59,
          z + 0.2
        );
      }
    }
  };

  const addScreen = (p, x, z) => {
    box(p, 2.3, 1.25, 0.08, DARK, x, 1.6, z);
    box(p, 2.15, 1.1, 0.02, WHITE, x, 1.6, z + 0.05, { emissive: 0x333333 });
    [0.3, 0.5, 0.42, 0.68, 0.85].forEach((h, i) =>
      box(
        p,
        0.22,
        h,
        0.02,
        i > 3 ? ORANGE : "#44566c",
        x - 0.7 + i * 0.35,
        1.12 + h / 2,
        z + 0.07
      )
    );
  };

  const addMeeting = (p, x, z, n) => {
    cyl(p, 1.05, 1.05, 0.09, WOOD, x, 0.82, z);
    cyl(p, 0.12, 0.3, 0.8, DARK, x, 0.4, z);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + 0.4;
      addChair(p, x + Math.sin(a) * 1.35, z + Math.cos(a) * 1.35, a, ORANGE);
    }
    box(p, 0.5, 0.04, 0.35, DARK, x, 0.89, z);
    cyl(p, 0.08, 0.08, 0.18, WHITE, x + 0.5, 0.96, z + 0.2);
  };

  const decorators = [
    (g) => {
      addShelf(g, -1.4, -2.5);
      addDesk(g, -1.5, 0, 0, "#4a6f8f");
      addDesk(g, 1.4, 0, 0);
      addScreen(g, 1.5, -2.75);
    },
    (g) => {
      addScreen(g, 0, -2.75);
      addDesk(g, -1.5, -0.6, 0, ORANGE);
      addDesk(g, 1.5, -0.6, 0, "#38495c");
      addMeeting(g, 0.3, 1.6, 3);
    },
    (g) => {
      for (let i = 0; i < 4; i++) {
        box(g, 0.78, 1.5, 0.55, i % 2 ? "#7d8894" : "#98a2ad", -2.4 + i * 0.82, 0.75, -2.45);
        [0.4, 0.85, 1.3].forEach((y) =>
          box(g, 0.3, 0.05, 0.04, WHITE, -2.4 + i * 0.82, y, -2.15)
        );
      }
      addDesk(g, -1.3, 0.3, 0, "#6b8f71");
      addDesk(g, 1.4, 0.3, 0);
      for (let i = 0; i < 6; i++) {
        box(g, 0.5, 0.09, 0.66, i % 2 ? WHITE : "#f0d9a8", 2.3, 0.06 + i * 0.09, -1.7);
      }
    },
    (g) => {
      addMeeting(g, -0.6, 0.2, 5);
      box(g, 2.4, 1.3, 0.08, WHITE, 0.3, 1.6, -2.75);
      [ORANGE, "#f2c14e", "#5d8aa8", "#6b8f71", ORANGE, "#f2c14e"].forEach((c, i) =>
        box(g, 0.34, 0.34, 0.02, c, -0.35 + (i % 3) * 0.65, 1.9 - (i > 2 ? 0.55 : 0), -2.69)
      );
      box(g, 0.8, 0.45, 1.9, "#38495c", 2.5, 0.3, 0.3);
      box(g, 0.25, 0.9, 1.9, "#38495c", 2.85, 0.55, 0.3);
    },
    (g) => {
      addDesk(g, -1.5, -0.8, 0, "#7a5c9e");
      addDesk(g, 0.5, -0.8, 0);
      addDesk(g, -1.5, 1.4, 0);
      addDesk(g, 0.5, 1.4, 0, "#38495c");
      for (let i = 0; i < 2; i++) {
        box(g, 0.75, 1.9, 0.7, DARK, 2.2, 0.95, -2.2 + i * 0.85);
        for (let j = 0; j < 7; j++) {
          box(g, 0.02, 0.05, 0.4, "#5dffb0", 1.81, 0.35 + j * 0.23, -2.2 + i * 0.85, {
            emissive: 0x22aa66,
          });
        }
      }
    },
    (g) => {
      addDesk(g, -1.5, -1, 0, ORANGE);
      addDesk(g, 0.8, -1, 0, "#4a6f8f");
      box(g, 2.4, 0.45, 0.85, ORANGE, 0.2, 0.32, 2);
      box(g, 2.4, 0.9, 0.25, "#c96015", 0.2, 0.55, 2.45);
      cyl(g, 0.55, 0.55, 0.07, WOOD, 0.2, 0.45, 0.8);
      cyl(g, 0.07, 0.07, 0.42, DARK, 0.2, 0.22, 0.8);
    },
  ];

  // Floor base slab
  box(scene, 22.6, 0.4, 14.6, "#8d8f93", 0, -0.35, 0);

  const glassOpts = {
    transparent: true,
    opacity: 0.22,
    roughness: 0.08,
    metalness: 0.3,
    depthWrite: false,
  };

  return ROOM_DATA.map((d, i) => {
    const g = makeGroup(scene, ((i % 3) - 1) * 7.3, (Math.floor(i / 3) - 0.5) * 7.1);
    const floor = addMesh(
      g,
      new THREE.BoxGeometry(6.8, 0.2, 6.2),
      getMat(d.floorColor, { roughness: 0.55 }),
      0,
      -0.1,
      0
    );
    box(g, 3.8, 0.02, 3.4, WHITE, 0, 0.01, 0.2, { transparent: true, opacity: 0.35 });

    // Glass walls + mullions
    box(g, 6.8, 2.5, 0.05, "#bfe4f2", 0, 1.25, -3.07, glassOpts);
    box(g, 0.05, 2.5, 6.2, "#bfe4f2", -3.37, 1.25, 0, glassOpts);
    box(g, 6.8, 0.09, 0.09, DARK, 0, 2.52, -3.07, METAL);
    box(g, 0.09, 0.09, 6.2, DARK, -3.37, 2.52, 0, METAL);
    [-3.37, -1.12, 1.12, 3.37].forEach((x) =>
      box(g, 0.08, 2.5, 0.08, DARK, x, 1.25, -3.07, METAL)
    );
    [-1, 1.03, 3.07].forEach((z) => box(g, 0.08, 2.5, 0.08, DARK, -3.37, 1.25, z, METAL));

    [
      [-2.3, 3.07, 2.2],
      [2.3, 3.07, 2.2],
    ].forEach((a) => {
      box(g, a[2], 0.6, 0.04, "#bfe4f2", a[0], 0.3, a[1], glassOpts);
      box(g, a[2], 0.05, 0.07, DARK, a[0], 0.62, a[1], METAL);
    });
    box(g, 0.04, 0.6, 6.2, "#bfe4f2", 3.37, 0.3, 0, glassOpts);
    box(g, 0.07, 0.05, 6.2, DARK, 3.37, 0.62, 0, METAL);

    decorators[i](g);
    addPlant(g, -2.8, 2.4);

    // Warm pendant lamp
    cyl(g, 0.015, 0.015, 0.5, DARK, -2.6, 2.75, -2.3);
    addMesh(
      g,
      new THREE.SphereGeometry(0.16, 16, 12),
      getMat("#fff2cc", { emissive: 0xffb85c }),
      -2.6,
      2.45,
      -2.3,
      false
    );
    const pointLight = new THREE.PointLight(0xffb870, 1.4, 8, 2);
    pointLight.position.set(-1.8, 2.3, -1.5);
    g.add(pointLight);

    // Highlight border on floor
    const edge = new THREE.Group();
    [
      [6.9, 0.1, 0, 3.14],
      [6.9, 0.1, 0, -3.14],
      [0.1, 6.3, 3.44, 0],
      [0.1, 6.3, -3.44, 0],
    ].forEach((a) =>
      addMesh(
        edge,
        new THREE.BoxGeometry(a[0], 0.12, a[1]),
        new THREE.MeshBasicMaterial({ color: 0xff7a14 }),
        a[2],
        0.04,
        a[3],
        false
      )
    );
    edge.visible = false;
    g.add(edge);

    g.traverse((obj) => {
      obj.userData.roomIndex = i;
    });

    return { g, edge, floor };
  });
}

export default function InsideGrowthora3D({ selectedRoom, onSelectRoom, onOpenDepartment }) {
  const stageRef = useRef(null);
  const tagRefs = useRef([]);
  const navRefs = useRef([]);
  const selRef = useRef(selectedRoom);
  const hoverRef = useRef(-1);
  const [hoverRoom, setHoverRoom] = useState(-1);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    selRef.current = selectedRoom;
  }, [selectedRoom]);

  const handleSelect = useCallback(
    (idx) => {
      selRef.current = idx;
      onSelectRoom(idx);
    },
    [onSelectRoom]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && selRef.current >= 0) {
        handleSelect(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleSelect]);

  useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      queueMicrotask(() => setWebglError(true));
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.className = "ig3d-canvas";
    container.prepend(canvas);

    const scene = new THREE.Scene();
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 200);

    scene.add(new THREE.HemisphereLight(0xfff6ea, 0x6b6258, 1.35));
    const sun = new THREE.DirectionalLight(0xffead0, 1.25);
    sun.position.set(9, 22, 13);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18 });
    sun.shadow.bias = -0.0005;
    sun.shadow.radius = 3;
    scene.add(sun);

    const rooms = buildOfficeScene(scene);

    let width = container.clientWidth || 800;
    let height = container.clientHeight || 520;
    const resize = () => {
      width = container.clientWidth || 800;
      height = container.clientHeight || 520;
      renderer.setSize(width, height);
    };
    resize();
    window.addEventListener("resize", resize);

    const raycaster = new THREE.Raycaster();
    const pickAt = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = 1 - ((e.clientY - rect.top) / rect.height) * 2;
      raycaster.setFromCamera({ x, y }, cam);
      const floorHits = raycaster.intersectObjects(rooms.map((r) => r.floor));
      const solidHit = raycaster
        .intersectObjects(
          rooms.map((r) => r.g),
          true
        )
        .find((hit) => !hit.object.material.transparent && hit.object.visible);
      if (solidHit) return solidHit.object.userData.roomIndex ?? -1;
      if (floorHits[0]) return floorHits[0].object.userData.roomIndex ?? -1;
      return -1;
    };

    let az = 0.6;
    let dragX = null;
    let moved = 0;

    const onPointerDown = (e) => {
      dragX = e.clientX;
      moved = 0;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (dragX !== null) {
        const dx = e.clientX - dragX;
        dragX = e.clientX;
        moved += Math.abs(dx);
        az = Math.max(0.15, Math.min(1.4, az - dx * 0.005));
      } else {
        const picked = pickAt(e);
        if (picked !== hoverRef.current) {
          hoverRef.current = picked;
          setHoverRoom(picked);
        }
        canvas.style.cursor = picked < 0 ? "grab" : "pointer";
      }
    };

    const onPointerUp = (e) => {
      dragX = null;
      if (moved < 8) {
        const picked = pickAt(e);
        if (picked >= 0) {
          handleSelect(picked);
        }
      }
    };

    const onPointerCancel = () => {
      dragX = null;
    };

    const onPointerLeave = () => {
      if (hoverRef.current !== -1) {
        hoverRef.current = -1;
        setHoverRoom(-1);
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerCancel);
    canvas.addEventListener("pointerleave", onPointerLeave);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const goal = new THREE.Vector3();
    const look = new THREE.Vector3();
    const projected = new THREE.Vector3();
    let half = 12;
    let ox = 0;
    let oy = 0;
    let curAz = az;
    let firstFrame = true;
    let lastTime = performance.now();
    let rafId = 0;

    const animate = (now) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(now - lastTime, 100);
      lastTime = now;
      const k = reducedMotion || firstFrame ? 1 : 1 - Math.exp(-dt / 220);
      firstFrame = false;

      const aspect = width / Math.max(height, 1);
      const small = width <= 700;
      const activeSel = selRef.current;
      const activeHover = hoverRef.current;

      let targetHalf;
      let tx = 0;
      let ty = 0;

      if (activeSel < 0) {
        goal.set(0, 0.5, 0);
        targetHalf = Math.max(9.6, 13.8 / aspect);
      } else {
        goal.copy(rooms[activeSel].g.position).setY(0.8);
        targetHalf = small ? Math.max(8, 5.4 / aspect) : Math.max(5, 7.5 / aspect);
        if (small) ty = height * 0.17;
        else tx = 145;
      }

      look.lerp(goal, k);
      half += (targetHalf - half) * k;
      ox += (tx - ox) * k;
      oy += (ty - oy) * k;
      curAz += (az - curAz) * k;

      cam.left = -half * aspect;
      cam.right = half * aspect;
      cam.top = half;
      cam.bottom = -half;
      cam.setViewOffset(width, height, ox, oy, width, height);
      cam.position.set(Math.sin(curAz) * 40, 30, Math.cos(curAz) * 40).add(look);
      cam.lookAt(look);
      cam.updateMatrixWorld();

      rooms.forEach((r, idx) => {
        r.edge.visible = idx === activeHover || idx === activeSel;
        const targetY = idx === activeHover && activeSel < 0 ? 0.25 : 0;
        r.g.position.y += (targetY - r.g.position.y) * k;

        const tagEl = tagRefs.current[idx];
        if (tagEl) {
          projected.set(0, 3.1, -1.5).add(r.g.position).project(cam);
          const px = (projected.x + 1) * (width / 2);
          const py = (1 - projected.y) * (height / 2);
          tagEl.style.transform = `translate(${px}px, ${py}px) translate(-50%, -50%)`;
        }
      });

      renderer.render(scene, cam);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerCancel);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      canvas.remove();
    };
  }, [handleSelect]);

  const activeRoom = selectedRoom >= 0 ? ROOM_DATA[selectedRoom] : null;

  return (
    <div className="ig3d-stage" ref={stageRef} aria-label="Interactive 3D Growthora virtual office">
      <div className="ig3d-header" style={{ visibility: activeRoom ? "hidden" : "visible" }}>
        <h3 className="ig3d-title">Growthora virtual office</h3>
        <small className="ig3d-subtitle">
          {webglError
            ? "3D view could not start. Select a room button below to explore."
            : "Drag to rotate. Select a room to step inside."}
        </small>
      </div>

      <div className="ig3d-tags">
        {ROOM_DATA.map((room, idx) => (
          <button
            key={room.name}
            ref={(el) => {
              tagRefs.current[idx] = el;
            }}
            type="button"
            className={`ig3d-tag ${selectedRoom === idx || hoverRoom === idx ? "is-active" : ""}`}
            hidden={selectedRoom >= 0 && selectedRoom !== idx}
            onClick={() => handleSelect(idx)}
            onPointerEnter={() => {
              hoverRef.current = idx;
              setHoverRoom(idx);
            }}
            onPointerLeave={() => {
              hoverRef.current = -1;
              setHoverRoom(-1);
            }}
          >
            {room.name}
          </button>
        ))}
      </div>

      {activeRoom && (
        <div className="ig3d-panel" aria-live="polite">
          <h4>{activeRoom.name}</h4>
          <p>{activeRoom.desc}</p>
          <p>
            <strong>You receive:</strong> {activeRoom.output}
          </p>
          <div className="ig3d-panel-actions">
            <button
              type="button"
              className="ig3d-more-btn"
              onClick={() => onOpenDepartment(selectedRoom)}
            >
              Open department
            </button>
            <button
              type="button"
              className="ig3d-back-btn"
              onClick={() => {
                const idx = selectedRoom;
                handleSelect(-1);
                navRefs.current[idx]?.focus();
              }}
            >
              ← Back to office
            </button>
          </div>
        </div>
      )}

      <div className="ig3d-nav" role="group" aria-label="Select office department">
        {ROOM_DATA.map((room, idx) => (
          <button
            key={room.name}
            ref={(el) => {
              navRefs.current[idx] = el;
            }}
            type="button"
            className={`ig3d-nav-btn ${selectedRoom === idx ? "is-active" : ""}`}
            aria-pressed={selectedRoom === idx}
            onClick={() => handleSelect(idx)}
          >
            {room.name}
          </button>
        ))}
      </div>
    </div>
  );
}
