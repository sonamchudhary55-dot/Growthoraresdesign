import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { buildGrowthoraHQScene, H } from "./growthoraHqBuilder";
import {
  bfs,
  deptGeo,
  DEPTS,
  FLOOR_MAP_ITEMS,
  FLOOR_PLAN,
  FOLLOW,
  FREE_EXPLORE_GROUPS,
  INDUSTRIES,
  needsDocs,
  NODES,
  RANKED,
  recommendDept,
  STAGES,
  STATES,
  TO_SALES,
  TOUR_GROUPS,
  TOUR_HOLDS,
  TOUR_NAMES,
  TOUR_STOPS,
  validateLeadForm,
} from "./growthoraHqData";

const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const sm = (t) => t * t * (3 - 2 * t);
const ease5 = (v) => {
  const x = cl(v, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
};
const stepY = (z) => (z > 10.19 ? 0 : Math.min(5, Math.floor((10.19 - z) / 0.76) + 1) * 0.16) - H;

const INTRO = { land: 5.5, orbit: 19, entry: 22, end: 27, lift: 14 };
const VS0 = 1;
const VS1 = 7.6;

const LOOK_AT_STOP = {
  1: [-7.2, 0.6],
  2: [7, -1.6],
  3: [-6.8, -1.8],
  4: [7.6, -2.2],
  5: [-6.8, 2],
  6: [7.2, -2.2],
  7: [0.85, -0.35],
};

const STOP_WIDE_CAM = [
  null,
  [-4.5, 2.3, 3.9, -7.2, 0.9, 0.6],
  [5.1, 2.45, 3.3, 7, 0.8, -1.6],
  [-4.4, 2.55, 2.6, -6.8, 0.8, -1.8],
  [5.25, 2.45, 2.2, 7.6, 0.8, -2.2],
  [-4.6, 2.45, -2.2, -6.8, 0.9, 2],
  [4.95, 2.38, 2.05, 7.25, 0.95, -2.2],
  [2.35, 1.92, 2.85, 0.85, 1.08, -0.35],
];

const FREE_STILL_VIEWS = {
  rcp: [0.2, 2.5, 6.2, -1.3, 1.2, 1.8],
  hr: [-4.6, 2.1, 3.7, -7.6, 1.2, -1],
  sales: [4.4, 2.6, 2.3, 7.4, 1, -2.2],
  design: [4.85, 2.35, 2.1, 7.2, 0.95, -2.2],
  conf: [0, 2.5, 0.9, 0, 1.3, -4],
  dm: [4.4, 2.6, 2.4, 8.2, 1.3, -2.2],
  bm: [-4.6, 2.1, 3.7, -7.2, 0.9, -1.2],
  founder: [2.15, 2.0, 3.2, 0.85, 1.08, -0.35],
};

const ROUNDED_STOPS = TOUR_STOPS.map((st) => st);

function roundRoute(r) {
  const P = (a) => new THREE.Vector3(...a);
  const o = [r[0]];
  for (let i = 1; i < r.length - 1; i++) {
    const b = P(r[i]);
    const to = (q) => {
      const v = P(q).sub(b);
      const l = v.length();
      return v.multiplyScalar(l ? Math.min(0.45, l / 2) / l : 0).add(b);
    };
    const a = to(r[i - 1]);
    const c = to(r[i + 1]);
    for (let j = 0; j <= 5; j++) {
      const u = j / 5;
      o.push(
        a
          .clone()
          .multiplyScalar((1 - u) * (1 - u))
          .addScaledVector(b, 2 * u * (1 - u))
          .addScaledVector(c, u * u)
          .toArray()
      );
    }
  }
  o.push(r[r.length - 1]);
  return o;
}

const getFloorLabel = (text) => {
  const match = FLOOR_MAP_ITEMS.find(([, names]) =>
    names.some((n) => text.includes(`${n} `) || text.endsWith(n))
  );
  return match ? match[0] : "";
};

const EMPTY_FORM = {
  name: "",
  company: "",
  mobile: "",
  email: "",
  industry: "",
  stage: "",
  state: "",
  city: "",
  cat: "",
  svc: "",
  desc: "",
  x: {
    funding_type: "",
    funding_amt: "",
    entity: "",
    reg_status: "",
    brand_need: "",
    budget: "",
    timeline: "",
    cert: "",
    cert_status: "",
  },
};

export default function GrowthoraHQHero({ onScrollExplore }) {
  const containerRef = useRef(null);
  const simRef = useRef(null);
  const audioRef = useRef(null);
  const sayTimerRef = useRef(null);

  const [empCount, setEmpCount] = useState(50);
  const [navMode, setNavMode] = useState("tour"); // 'tour' | 'orbit' | 'approach' | 'follow' | 'leave'
  const [introDoneUI, setIntroDoneUI] = useState(false);
  const [tourState, setTourState] = useState("TOUR_OUTSIDE");
  const [tourIdx, setTourIdx] = useState(-1);
  const [tourDone, setTourDone] = useState(0);
  const [curStopIdx, setCurStopIdx] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [freeWalking, setFreeWalking] = useState(false);
  const [whereText, setWhereText] = useState("Current location: Main entrance");
  const [caption, setCaption] = useState("Welcome to Growthora Advisory.");
  const [showWelcomeBanner, setShowWelcomeBanner] = useState(true);
  const [showEndModal, setShowEndModal] = useState(false);
  const [showFloorMap, setShowFloorMap] = useState(true);
  const [spinActive, setSpinActive] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [eveningMode, setEveningMode] = useState(false);

  // Service Desk Tablet (#sheet) state (Free Explore mode)
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetStep, setSheetStep] = useState("form"); // 'form' | 'followup' | 'rec'
  const [leadForm, setLeadForm] = useState(EMPTY_FORM);
  const [formErr, setFormErr] = useState([]);
  const [recData, setRecData] = useState(null);

  // Consultation / Documentation Drawer (#consult)
  const [consultDept, setConsultDept] = useState(null);
  const [consultView, setConsultView] = useState("info"); // 'info' | 'docsCard' | 'docsPanel'
  const [activeLead, setActiveLead] = useState(null);
  const [showBookForm, setShowBookForm] = useState(false);
  const [bookName, setBookName] = useState("");
  const [bookMobile, setBookMobile] = useState("");
  const [bookEmail, setBookEmail] = useState("");
  const [bookTime, setBookTime] = useState("Morning");
  const [bookConsent, setBookConsent] = useState(false);
  const [bookErr, setBookErr] = useState("");
  const [bookStatus, setBookStatus] = useState("");
  const [docConsent, setDocConsent] = useState(false);
  const [docFiles, setDocFiles] = useState([]);
  const [docErr, setDocErr] = useState("");

  const say = useCallback((msg, durationMs) => {
    setCaption(msg || "");
    clearTimeout(sayTimerRef.current);
    if (msg && durationMs && durationMs < 60000) {
      sayTimerRef.current = setTimeout(() => setCaption(""), durationMs);
    }
  }, []);

  // Fade out welcome banner quickly once shown or as soon as intro moves to entrance
  useEffect(() => {
    if (!showWelcomeBanner) return undefined;
    const id = setTimeout(() => setShowWelcomeBanner(false), 5000);
    return () => clearTimeout(id);
  }, [showWelcomeBanner]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;

    const canvas = renderer.domElement;
    canvas.className = "ighq-canvas";
    container.prepend(canvas);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 500);

    const built = buildGrowthoraHQScene({ renderer, scene, cam, setEmpCount });
    const {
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
    } = built;

    let hemiLight = null;
    scene.traverse((o) => {
      if (o.isHemisphereLight) hemiLight = o;
    });
    const sunDay = sun.color.clone();
    const sunWarm = new THREE.Color(0xffc37a);
    const sunEvening = new THREE.Color(0xff9a55);
    const fogDay = scene.fog ? scene.fog.color.clone() : new THREE.Color(0xdde8ec);
    const fogEvening = new THREE.Color(0x26324f);
    const baseSunInt = sun.intensity;
    const baseHemiInt = hemiLight ? hemiLight.intensity : 0;
    const baseExposure = renderer.toneMappingExposure;

    const host = rp;
    idle.splice(idle.indexOf(rp), 1);

    const P = (a) => new THREE.Vector3(...a);
    const face = (o, p) => {
      o.rotation.y = Math.atan2(p.x - o.position.x, p.z - o.position.z);
    };
    const moveChar = (p, pos, on, d, smooth = false) => {
      if (on && Math.hypot(pos.x - p.g.position.x, pos.z - p.g.position.z) > 0.008) {
        if (smooth) {
          const to = Math.atan2(pos.x - p.g.position.x, pos.z - p.g.position.z);
          const diff = Math.atan2(Math.sin(to - p.g.rotation.y), Math.cos(to - p.g.rotation.y));
          p.g.rotation.y += diff * 0.25;
        } else {
          face(p.g, pos);
        }
      }
      p.g.position.copy(pos);
      const s = on ? Math.sin(d * 5) * 0.6 : 0;
      p.lL.rotation.x = s;
      p.lR.rotation.x = -s;
      p.aL.rotation.x = -s * 0.7;
      p.aR.rotation.x = s * 0.7;
    };

    const ctr = new THREE.Vector3(0, 4.8, 0.5);
    const sim = {
      mode: "tour",
      auto: true,
      az: 0.6,
      el: 0.3,
      rad: 32,
      rotK: 1,
      lastOrbitDrag: 0,
      dragOrbit: false,
      px: 0,
      py: 0,
      // Free explore state
      fNodes: [],
      fCum: [0],
      fCs: 0,
      fTotal: 0,
      fCurId: "out0",
      fTripTo: null,
      fEntryS: -1,
      fWideUntil: 0,
      fWideDone: true,
      fEndRot: Math.PI,
      fTalk: false,
      fRcpTalk: false,
      fDismissed: false,
      fWantExit: false,
      fBlend: 0,
      fChS: Math.PI,
      fCamH: Math.PI,
      fDocsFlow: false,
      fDept: null,
      fTxt: "",
      // Guided tour state
      state: "TOUR_OUTSIDE",
      cur: 0,
      done: 0,
      idx: -1,
      review: false,
      hold: 0,
      wait: 0,
      yaw: 0,
      pitch: 0,
      gate: false,
      talk: false,
      curId: "out0",
      trail: [],
      cum: [0],
      ct: [],
      cc: [0],
      hs: 0,
      vs: 0,
      hsT: 0,
      hsK: 0,
      rpPhase: 0,
      rpT: 0,
      crumbs: [],
      introStarted: false,
      introStart: performance.now(),
      introDone: false,
      wantEnter: false,
      capNow: "",
      revC: -1,
      revT: 0,
      spin: false,
      eveningTarget: 0,
      eveningK: 0,
      dOpen: 0,
      panelOpen: false,
      dx: null,
      dy: 0,
      hp: null,
      cp: null,
      cmv: false,
      tP: new THREE.Vector3(0, 13, 35),
      tL: new THREE.Vector3(0, 15, 0),
      look: new THREE.Vector3(0, 15, 0),
    };

    const setTrail = (pts) => {
      sim.trail = pts.map(P);
      sim.cum = [0];
      for (let i = 1; i < sim.trail.length; i++) {
        sim.cum.push(sim.cum[i - 1] + sim.trail[i].distanceTo(sim.trail[i - 1]));
      }
    };
    const trailLen = () => sim.cum[sim.cum.length - 1] || 0;
    const atTrail = (s) => {
      const clamped = cl(s, 0, trailLen());
      let i = 1;
      while (i < sim.cum.length - 1 && clamped > sim.cum[i]) i++;
      return sim.trail[i - 1]
        .clone()
        .lerp(
          sim.trail[i],
          (clamped - sim.cum[i - 1]) / (sim.cum[i] - sim.cum[i - 1] || 1)
        );
    };

    const syncUI = (s, i, d, rev, stopCur) => {
      sim.state = s;
      sim.idx = i;
      sim.done = d;
      sim.review = rev;
      sim.cur = stopCur;
      setTourState(s);
      setTourIdx(i);
      setTourDone(d);
      setCurStopIdx(stopCur);
      setShowEndModal(s === "TOUR_COMPLETE");

      let locTxt;
      if (s === "TOUR_COMPLETE") locTxt = "Tour complete";
      else if (i < 0) locTxt = "Current location: Main entrance";
      else {
        const prefix = s.startsWith("WALK:") ? "Heading to" : "Current location";
        const namePart =
          s === "TOUR_FAREWELL"
            ? "Founder cabin · Farewell"
            : s === "TOUR_EXIT"
              ? "Exit route"
              : s === "TOUR_EXTERIOR"
                ? "Outside"
                : `${TOUR_NAMES[i]}${rev ? " (revisit)" : ""}`;
        locTxt = `${prefix}: ${namePart} · ${Math.min(i, TOUR_NAMES.length - 1) + 1} of ${TOUR_NAMES.length}`;
      }
      setWhereText(locTxt);
    };

    const cap = (t) => {
      if (t !== sim.capNow) {
        sim.capNow = t;
        say(t);
      }
    };

    const finishIntro = () => {
      sim.introDone = true;
      sim.vs = VS1;
      B.position.y = H;
      sun.color.copy(sunDay);
      dust.visible = false;
      setIntroDoneUI(true);
      if (sim.wantEnter) {
        sim.wantEnter = false;
        startTour();
      }
    };

    const setupStopView = (stopIdx) => {
      sim.hold = sim.review
        ? stopIdx < sim.done
          ? 4
          : 5
        : TOUR_HOLDS[stopIdx];
      sim.yaw = 0;
      sim.pitch = 0;
    };

    const greet = () => {
      sim.curId = "rcp";
      sim.talk = false;
      const rev = sim.cur >= sim.done ? false : sim.review;
      syncUI("TOUR_RECEPTION", 0, sim.done, rev, 0);
      face(host.g, client.g.position);
      face(client.g, host.g.position);
      say(
        sim.done
          ? "Welcome back to reception."
          : "Welcome to Growthora Advisory. It’s a pleasure to have you here. Let me show you around our office."
      );
      setupStopView(0);
    };

    const welcome = () => {
      sim.state = "TOUR_WELCOME";
      sim.idx = 0;
      setTourState("TOUR_WELCOME");
      setTourIdx(0);
      setWhereText(`Current location: ${TOUR_NAMES[0]} · 1 of ${TOUR_NAMES.length}`);
      setTrail(roundRoute([[-1.2, 0, 2.12], [0.65, 0, 2.15], [0.68, 0, 3.25], [0.32, 0, 3.62]]));
      sim.hs = 0;
      sim.hsT = 0;
      sim.hsK = 0;
      sim.rpPhase = 0;
      sim.rpT = 0;
      say("Our receptionist welcomes you at the reception desk.");
    };

    const arrive = () => {
      if (sim.state === "TOUR_ENTER") {
        welcome();
      } else if (sim.state === "TOUR_EXIT") {
        syncUI("TOUR_EXTERIOR", TOUR_NAMES.length - 1, sim.done, sim.review, sim.cur);
        sim.wait = 4.5;
        client.g.rotation.y = Math.PI;
        moveChar(client, client.g.position.clone(), false, 0);
      } else if (sim.state === "TOUR_EXTERIOR") {
        sim.gate = false;
        sim.talk = false;
        syncUI("TOUR_COMPLETE", TOUR_NAMES.length, TOUR_NAMES.length, false, sim.cur);
        say("Thank you for visiting Growthora Advisory. Tour complete.");
      } else {
        const idxNum = Number(sim.state.slice(5));
        if (!idxNum) {
          greet();
          return;
        }
        const st = ROUNDED_STOPS[idxNum - 1];
        const nextDone = Math.max(sim.done, idxNum);
        const rev = idxNum >= nextDone ? false : sim.review;
        sim.curId = st[4];
        syncUI(st[0], idxNum, nextDone, rev, idxNum);
        face(host.g, client.g.position);
        face(client.g, host.g.position);
        const execObj = execs.find((x) => x.id === sim.curId);
        if (execObj) {
          if (!execObj.p.seated) face(execObj.p.g, client.g.position);
          sim.talk = true;
        }
        say(st[3]);
        setupStopView(idxNum);
      }
    };

    const goToStop = (n) => {
      const pts0 =
        n > sim.cur
          ? ROUNDED_STOPS[n - 1][2]
          : [...ROUNDED_STOPS[sim.cur - 1][2]]
            .reverse()
            .concat(n ? [ROUNDED_STOPS[n - 1][2].slice(-1)[0]] : []);
      const pts = n === 1 && sim.cur === 0 ? pts0.slice(4) : pts0;
      const route = [host.g.position.toArray()];
      pts.forEach((p) => {
        const L = route.length;
        if (P(p).distanceTo(P(route[L - 1])) < 0.2) return;
        if (L > 1 && P(p).distanceTo(P(route[L - 2])) < 0.2) {
          route.pop();
          return;
        }
        route.push(p);
      });
      const clientWaypoints = n === 1 && sim.cur === 0 ? route.slice(2) : route.slice(1);
      setTrail(roundRoute([client.g.position.toArray(), ...clientWaypoints]));
      sim.ct = sim.trail;
      sim.cc = sim.cum;

      // If receptionist's first leg passes straight through the client, add a clean side-step bypass so she walks beside the client
      const hostRoute = [...route];
      if (!(n === 1 && sim.cur === 0) && hostRoute.length > 1) {
        const h0 = P(hostRoute[0]);
        const h1 = P(hostRoute[1]);
        const c0 = client.g.position.clone();
        const seg = h1.clone().sub(h0);
        seg.y = 0;
        const segLen = seg.length();
        if (segLen > 0.25 && Math.abs(c0.y - h0.y) < 0.8) {
          const dir = seg.clone().divideScalar(segLen);
          const rel = c0.clone().sub(h0);
          rel.y = 0;
          const along = rel.dot(dir);
          const perpDist = Math.abs(rel.x * -dir.z + rel.z * dir.x);
          if (along > -0.15 && along < segLen + 0.2 && perpDist < 0.65) {
            const pA = new THREE.Vector3(-dir.z, 0, dir.x);
            const pB = new THREE.Vector3(dir.z, 0, -dir.x);
            const candA = h0.clone().addScaledVector(pA, 0.62);
            const candB = h0.clone().addScaledVector(pB, 0.62);
            // Prefer stepping toward the open center aisle (smaller |x| when inside side wings)
            const side =
              Math.abs(h0.x) > 4
                ? Math.abs(candA.x) < Math.abs(candB.x)
                  ? pA
                  : pB
                : candA.distanceTo(c0) >= candB.distanceTo(c0)
                  ? pA
                  : pB;
            const b1 = h0.clone().addScaledVector(side, 0.58).addScaledVector(dir, Math.min(0.45, segLen * 0.35));
            const b2 = c0.clone().addScaledVector(side, 0.58).addScaledVector(dir, 0.35);
            b1.y = h0.y;
            b2.y = h0.y;
            hostRoute.splice(1, 0, b1.toArray(), b2.toArray());
          }
        }
      }

      setTrail(roundRoute(hostRoute));
      sim.hs = 0;
      sim.vs = 0;
      sim.talk = false;
      setConsultDept(null);
      syncUI(`WALK:${n}`, n, sim.done, sim.review, sim.cur);
      say("");
    };

    const leaveCabin = () => {
      sim.talk = false;
      setConsultDept(null);
      syncUI("TOUR_EXIT", TOUR_NAMES.length - 1, sim.done, sim.review, sim.cur);
      say("Please follow the route to the Exit Gate.");
      setTrail(
        roundRoute([
          client.g.position.toArray(),
          [0.9, 6.4, 2.9],
          [0.9, 6.4, 3.95],
          [-1.95, 6.4, 3.95],
          [-2.9, 6.4, 3],
          [-2.9, 3.2, -1],
          [-2.9, 3.2, -1.6],
          [2.9, 3.2, -1.6],
          [2.9, 3.2, -1],
          [2.9, 0, 3],
          [2.9, 0, 3.7],
          [7.5, 0, 3.7],
          [7.5, 0, 6.3],
          [7.5, -0.8, 10.2],
          [7.5, -0.8, 11.6],
        ])
      );
      sim.vs = 0;
      sim.hs = 0;
    };

    const farewell = () => {
      sim.cur = 8;
      sim.idx = 8;
      sim.done = 8;
      sim.review = false;
      sim.hold = 7;
      syncUI("TOUR_FAREWELL", 8, 8, false, 8);
      face(client.g, host.g.position);
      face(host.g, client.g.position);
      say(ROUNDED_STOPS[7][3]);
    };

    const nextStop = () => {
      if (sim.cur < 7) goToStop(sim.cur + 1);
      else farewell();
    };

    const goBackStop = () => {
      if (sim.cur <= 0) return;
      sim.review = true;
      goToStop(sim.cur - 1);
    };

    const resetTour = () => {
      sim.mode = "tour";
      setNavMode("tour");
      sim.crumbs = [];
      sim.introStarted = false;
      sim.introStart = performance.now();
      sim.introDone = false;
      sim.wantEnter = false;
      sim.review = false;
      sim.cur = 0;
      sim.done = 0;
      sim.gate = false;
      sim.talk = false;
      sim.hsK = 0;
      sim.curId = "out0";
      setIntroDoneUI(false);
      setShowEndModal(false);
      setSheetOpen(false);
      setConsultDept(null);
      setShowWelcomeBanner(true);
      visitor.g.visible = false;
      setTrail([
        [0, -0.8, 14.5],
        [0, -0.8, 11],
        [0, 0, 6.3],
        [-0.2, 0, 4.55],
        [-0.45, 0, 3.65],
      ]);
      sim.vs = VS0;
      sim.hs = 0;
      sim.rpPhase = 0;
      sim.rpT = 0;
      client.g.visible = false;
      marker.visible = true;
      client.g.position.copy(atTrail(sim.vs));
      client.g.rotation.y = Math.PI;
      B.position.y = H + INTRO.lift;
      sim.capNow = "";
      host.g.position.set(-1.2, 0, 2.12);
      host.g.rotation.y = 0;
      poseSeated(rp, 1);
      execs.forEach((x) => {
        x.p.g.rotation.y = deptGeo(x.id).erot;
        x.p.b.rotation.y = 0;
      });
      const d0 = Math.min(62, Math.max(25, 31 / cam.aspect));
      cam.position.set(0, 13, d0 * 1.2);
      sim.tP.set(0, 13, d0 * 1.2);
      sim.tL.set(0, 15, 0);
      sim.look.set(0, 15, 0);
      cam.fov = 45;
      cam.updateProjectionMatrix();
      syncUI("TOUR_OUTSIDE", -1, 0, false, 0);
      cap("Welcome to Growthora Advisory.");
    };

    const skipIntro = () => {
      sim.introStart = performance.now() - INTRO.end * 1000;
    };

    const startTour = () => {
      if (sim.mode !== "tour" || sim.state !== "TOUR_OUTSIDE") return;
      setShowWelcomeBanner(false);
      if (!sim.introDone) {
        sim.wantEnter = true;
        skipIntro();
        return;
      }
      sim.gate = true;
      sim.wait = 1.6;
      syncUI("TOUR_GATE_OPEN", -1, 0, false, 0);
      say("");
    };

    // Free Explore pathfinding helpers
    const startTrip = (to) => {
      if (to === "docs") sim.fDocsFlow = true;
      let target = to;
      if (TO_SALES.includes(to)) target = "sales";
      const ids = bfs(sim.fCurId, target);
      if (!ids) return;
      sim.fNodes = ids.map((i) => new THREE.Vector3(...NODES[i]));
      sim.fCum = [0];
      for (let i = 1; i < sim.fNodes.length; i++) {
        sim.fCum.push(sim.fCum[i - 1] + sim.fNodes[i].distanceTo(sim.fNodes[i - 1]));
      }
      sim.fCs = 0;
      sim.fTotal = sim.fCum[sim.fCum.length - 1];
      sim.fTripTo = target;
      const k = ids.indexOf(FLOOR_PLAN[target] && FLOOR_PLAN[target].e);
      sim.fEntryS = k > 0 ? sim.fCum[k] : -1;
      sim.fWideDone = false;
      sim.fTalk = false;
      sim.fRcpTalk = false;
      sim.fEndRot =
        target === "rcp"
          ? Math.atan2(-0.5, -1.6)
          : FLOOR_PLAN[target]
            ? deptGeo(target).vrot
            : Math.PI;
      if (ids.length < 2) {
        sim.fNodes = [sim.fNodes[0], sim.fNodes[0].clone().add(new THREE.Vector3(0, 0, -0.001))];
        sim.fCum = [0, 0.001];
        sim.fTotal = 0.001;
      }
      setFreeWalking(true);
    };

    const enterFreeExplore = (goReception = false) => {
      setShowEndModal(false);
      setConsultDept(null);
      setSheetOpen(false);
      host.g.position.set(-1.2, 0, 2.12);
      host.g.rotation.y = 0;
      poseSeated(rp, 1);
      visitor.g.visible = true;
      B.position.y = H;
      dust.visible = false;
      sim.mode = "approach";
      sim.fWantExit = false;
      sim.fDismissed = goReception ? false : false;
      setNavMode("approach");
      setWhereText("Moving to the front gate…");
      say("");
    };

    const orbitT = () => {
      sim.tP.set(
        sim.rad * Math.cos(sim.el) * Math.sin(sim.az),
        ctr.y + sim.rad * Math.sin(sim.el),
        sim.rad * Math.cos(sim.el) * Math.cos(sim.az)
      );
      sim.tL.copy(ctr);
    };

    const freeClientStep = (dt) => {
      if (sim.fNodes.length < 2) return false;
      const d = sim.fTotal - sim.fCs;
      const mv = Math.abs(d) > 0.01;
      if (mv) sim.fCs += Math.sign(d) * Math.min(Math.abs(d), dt * 1.7);
      let i = 1;
      while (i < sim.fNodes.length - 1 && sim.fCs > sim.fCum[i]) i++;
      const a = sim.fNodes[i - 1];
      const b = sim.fNodes[i];
      const f = cl((sim.fCs - sim.fCum[i - 1]) / (sim.fCum[i] - sim.fCum[i - 1] || 1), 0, 1);
      client.g.position.lerpVectors(a, b, f);
      let ch = sim.fChS;
      if (mv) {
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        if (Math.hypot(dx, dz) > 0.01) ch = Math.atan2(dx, dz);
      } else {
        ch = sim.fEndRot;
      }
      let da = ch - sim.fChS;
      da = Math.atan2(Math.sin(da), Math.cos(da));
      sim.fChS += da * Math.min(1, dt * 3.5);
      client.g.rotation.y = sim.fChS;
      const sw = mv ? Math.sin(sim.fCs * 5) * 0.6 : 0;
      client.lL.rotation.x = sw;
      client.lR.rotation.x = -sw;
      client.aL.rotation.x = -sw * 0.7;
      client.aR.rotation.x = sw * 0.7;
      return mv;
    };

    const zoneOf = (c) => {
      if (c.x < -4.6 && c.z < 4.3 && c.y > -0.5) return [-8.7, -4.2, -4.1, 4.1, 1];
      if (c.x > 4.6 && c.z < 3.3) return [4.2, 8.7, -4.1, 2.2, 1];
      if (c.z < 3.4) return [-3.3, 3.3, -4.1, 4.1, 0];
      return null;
    };

    const onFreeArrive = (id) => {
      setFreeWalking(false);
      setConsultDept(null);
      if (id === "rcp") {
        sim.fRcpTalk = true;
        say("Welcome to Growthora! Please share a few details on our service tablet.", 7000);
        if (!sim.fDismissed) {
          setSheetStep("form");
          setSheetOpen(true);
        }
        return;
      }
      if (id === "x0") {
        if (sim.fWantExit) {
          sim.mode = "leave";
          setNavMode("leave");
        }
        return;
      }
      sim.fTalk = true;
      if (id === "sales" && sim.fDocsFlow && sim.fDept && sim.fDept !== "docs") {
        setConsultDept(sim.fDept);
        setConsultView("docsPanel");
      } else {
        setConsultDept(id);
        setConsultView("info");
      }
    };

    simRef.current = {
      startTour,
      skipIntro,
      resetTour,
      goBackStop,
      leaveCabin,
      enterFreeExplore,
      startFreeExit: () => {
        if (sim.mode !== "follow" || sim.fTripTo) return;
        setSheetOpen(false);
        setConsultDept(null);
        sim.fWantExit = true;
        startTrip("x0");
      },
      goFreeDept: (v) => {
        if (sim.mode === "follow" && !sim.fTripTo) {
          setSheetOpen(false);
          setConsultDept(null);
          if (v === "rcp") sim.fDismissed = false;
          if (v === "exit") {
            sim.fWantExit = true;
            startTrip("x0");
          } else {
            startTrip(v);
          }
        } else if (sim.mode === "tour") {
          setSheetOpen(false);
          setConsultDept(v);
          setConsultView("info");
        }
      },
      confirmFreeDept: (id) => {
        sim.fDept = id;
        setSheetOpen(false);
        sim.fRcpTalk = true;
        const n = DEPTS[id].n;
        say(
          `Thank you for sharing your requirements. Based on your business needs, we recommend ${TO_SALES.includes(id) ? `our Sales team for ${n}` : `visiting our ${n} department`
          }. Let me guide you to the right expert.`,
          8000
        );
        setTimeout(() => {
          sim.fRcpTalk = false;
          if (needsDocs(id)) {
            setConsultDept(id);
            setConsultView("docsCard");
          } else {
            sim.fDocsFlow = false;
            startTrip(id);
          }
        }, 3600);
      },
      startTripDirect: (id, docsFlow) => {
        sim.fDocsFlow = docsFlow;
        startTrip(id);
      },
      dismissSheet: () => {
        sim.fDismissed = true;
        sim.fRcpTalk = false;
        setSheetOpen(false);
      },
      setAuto: (v) => {
        sim.auto = v;
      },
      setSpin: (v) => {
        sim.spin = v;
      },
      setEvening: (v) => {
        sim.eveningTarget = v ? 1 : 0;
      },
      setConsultOpen: (v) => {
        sim.panelOpen = v;
      },
    };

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

    const V0 = new THREE.Vector3();
    const dodge = (p, base, movers, dt) => {
      V0.set(0, 0, 0);
      movers.forEach((m) => {
        const dx = base.x - m.g.position.x;
        const dz = base.z - m.g.position.z;
        const d = Math.hypot(dx, dz);
        if (d < 1.1 && Math.abs(base.y - m.g.position.y) < 1) {
          const px = Math.cos(m.g.rotation.y);
          const pz = -Math.sin(m.g.rotation.y);
          const k = (dx * px + dz * pz >= 0 ? 1 : -1) * Math.min(0.7, 1.1 - d);
          V0.x += px * k;
          V0.z += pz * k;
        }
      });
      p.off = p.off || new THREE.Vector3();
      p.off.lerp(V0, Math.min(1, dt * 7));
    };

    const tourFix = (dt) => {
      const mv = sim.hp
        ? Math.hypot(host.g.position.x - sim.hp.x, host.g.position.z - sim.hp.z)
        : 0;
      sim.hp = host.g.position.clone();
      sim.cmv = sim.cp
        ? Math.hypot(client.g.position.x - sim.cp.x, client.g.position.z - sim.cp.z) > 0.004
        : false;
      sim.cp = client.g.position.clone();
      if (mv > 0.004 && sim.idx === 1 && !sim.hsK && sim.state !== "TOUR_WELCOME") {
        host.aL.rotation.x = -1.15;
        host.aL.rotation.z = -0.35;
      }
      const lk = LOOK_AT_STOP[sim.cur];
      if (
        lk &&
        sim.state !== "TOUR_COMPLETE" &&
        sim.hs >= trailLen() - 0.1 &&
        sim.vs >= trailLen() - 0.1 &&
        !sim.hsK
      ) {
        const g = client.g;
        const a = Math.atan2(lk[0] - g.position.x, lk[1] - g.position.z);
        g.rotation.y +=
          Math.atan2(Math.sin(a - g.rotation.y), Math.cos(a - g.rotation.y)) * Math.min(1, dt * 4);
      }
      const c = client.g.position;
      const h = host.g.position;
      const movers = client.g.visible ? [client, host] : [host];
      walkers.forEach((w) => {
        dodge(w.p, w.g.position, movers, dt);
        w.g.position.add(w.p.off);
      });
      PEOPLE.forEach((p) => {
        if (
          p.seated ||
          p === client ||
          p === host ||
          walkers.some((w) => w.p === p) ||
          execs.some((x) => x.p === p)
        ) {
          return;
        }
        p.home = p.home || p.g.position.clone();
        dodge(p, p.home, movers, dt);
        p.g.position.copy(p.home).add(p.off);
      });
      if (sim.hsK > 0) {
        if (sim.state === "TOUR_WELCOME") {
          sim.tP.set(1.55, H + 1.56, 4.55);
          sim.tL.set(-0.06, H + 1.08, 3.62);
        } else {
          const mx = (c.x + h.x) / 2;
          const mz = (c.z + h.z) / 2;
          const dx = h.x - c.x;
          const dz = h.z - c.z;
          const l = Math.hypot(dx, dz) || 1;
          let nx = -dz / l;
          let nz = dx / l;
          if (nz > 0) {
            nx = -nx;
            nz = -nz;
          }
          sim.tP.set(mx + nx * 2, c.y + H + 1.6, mz + nz * 2);
          sim.tL.set(mx, c.y + H + 1.1, mz);
        }
      }
    };

    const runIntroFrame = (T) => {
      const d = Math.min(62, Math.max(25, 31 / cam.aspect));
      const camBaseY = Math.min(8.6, 5 + d * 0.3);
      const front = new THREE.Vector3(0, camBaseY, d);
      const h = INTRO.lift * (1 - ease5(T / INTRO.land));
      B.position.y = H + h;
      sun.color.copy(sunWarm).lerp(sunDay, ease5(T / INTRO.land));
      puff((T - INTRO.land * 0.92) / 1.8);
      client.g.visible = false;
      if (T < INTRO.land) {
        const kLand = 1.15 - 0.15 * ease5(T / INTRO.land);
        sim.tP.set(0, camBaseY + h * 0.35, d * kLand);
        sim.tL.set(0, 4.8 + h * 0.85, 0);
        cap("Welcome to Growthora Advisory.");
      } else if (T < INTRO.orbit) {
        const p = (T - INTRO.land) / (INTRO.orbit - INTRO.land);
        const th = 0.95 * Math.sin(6.2831853 * (p * p * (3 - 2 * p)));
        sim.tP.set(d * Math.sin(th), camBaseY, d * Math.cos(th));
        sim.tL.set(0, 4.8, 0);
        cap(
          ["Front view", "Left side", "Rear view", "Right side", "Front view"][
          (Math.round(-th / 1.5707963) + 4) % 4
          ]
        );
      } else {
        const q = ease5((T - INTRO.orbit) / (INTRO.entry - INTRO.orbit));
        const w = cl((T - INTRO.entry) / (INTRO.end - INTRO.entry), 0, 1);
        const v = VS0 + (VS1 - VS0) * w;
        const cPos = atTrail(v);
        cPos.y = stepY(cPos.z);
        client.g.visible = true;
        moveChar(client, cPos, w > 0 && w < 1, v, true);
        if (w === 0 || w === 1) client.g.rotation.y = Math.PI;
        sim.tP.copy(front).lerp(new THREE.Vector3(1.6, 3, 18), q);
        sim.tL.set(0, 4.8, 0).lerp(new THREE.Vector3(0, cPos.y + H + 1.2, cPos.z - 2), q);
        cap("Our client arrives at Growthora headquarters.");
      }
    };

    const tourStep = (dt, t) => {
      const c = client.g.position;
      const h = host.g.position;
      const walking = sim.state.startsWith("WALK:");

      if (sim.state === "TOUR_GATE_OPEN") {
        sim.wait -= dt;
        if (sim.wait <= 0) syncUI("TOUR_ENTER", -1, 0, false, 0);
      }

      if (sim.state === "TOUR_WELCOME") {
        moveChar(client, c.clone(), false, 0, true);
        if (sim.rpPhase === 0) {
          face(client.g, h);
          face(host.g, c);
          host.aR.rotation.x = -0.35;
          sim.rpT += dt;
          if (sim.rpT >= 0.6) {
            sim.rpPhase = 1;
            sim.rpT = 0;
          }
        } else if (sim.rpPhase === 1) {
          face(client.g, h);
          face(host.g, c);
          sim.rpT += dt;
          const u = Math.min(1, sim.rpT / 0.75);
          poseSeated(rp, 1 - ease5(u));
          if (u >= 1) {
            poseSeated(rp, 0);
            sim.rpPhase = 2;
            sim.rpT = 0;
            say("Hello, and welcome to Growthora Advisory.");
          }
        } else if (sim.rpPhase === 2) {
          sim.hs = Math.min(trailLen(), sim.hs + dt * 1.25);
          moveChar(host, atTrail(sim.hs), true, sim.hs * 1.2, true);
          face(client.g, h);
          if (sim.hs >= trailLen()) {
            sim.rpPhase = 3;
            sim.hsT = 0;
          }
        } else {
          moveChar(host, h.clone(), false, 0, true);
          face(host.g, c);
          face(client.g, h);
          sim.hsT += dt;
          host.aR.rotation.x = 0;
          sim.hsK = Math.max(0, Math.min(1, sim.hsT / 0.45, (2.1 - sim.hsT) / 0.45)) * 0.8;
          if (sim.hsT > 2.1) {
            sim.hsK = 0;
            sim.cur = 0;
            greet();
          }
        }
      } else if (sim.state === "TOUR_ENTER") {
        sim.vs = Math.min(trailLen(), sim.vs + dt * 1.35);
        moveChar(client, atTrail(sim.vs), true, sim.vs, true);
        sim.gate = Math.abs(c.z - 4.7) < 1.8;
        if (sim.vs >= trailLen()) arrive();
      } else if (sim.state === "TOUR_FAREWELL") {
        moveChar(client, c.clone(), false, 0, true);
        face(host.g, c);
        host.aR.rotation.x = -2.6 + Math.sin(t * 7) * 0.35;
        const f = execs.find((x) => x.id === "founder");
        if (f) {
          if (!f.p.seated) face(f.p.g, c);
          f.p.aR.rotation.x = -2.2 + Math.sin(t * 7) * 0.3;
        }
        sim.hold -= dt;
        if (sim.hold <= 0) leaveCabin();
      } else if (sim.state === "TOUR_EXIT") {
        sim.gate = false;
        sim.vs = Math.min(trailLen(), sim.vs + dt * 1.6);
        const q = atTrail(sim.vs);
        if (q.y < 1 && q.z > 6.3) q.y = stepY(q.z);
        moveChar(client, q, true, sim.vs, true);
        if (sim.vs >= trailLen()) arrive();
      } else if (sim.state === "TOUR_EXTERIOR") {
        sim.wait -= dt;
        if (sim.wait <= 0) arrive();
      } else if (walking) {
        const lag = Math.min(0, sim.cc[sim.cc.length - 1] - trailLen());
        if (sim.hs + lag - sim.vs < 2.2) sim.hs = Math.min(trailLen(), sim.hs + dt * 1.55);
        const hm = sim.hs < trailLen() && sim.hs + lag - sim.vs < 2.2;
        moveChar(host, atTrail(sim.hs), hm, sim.hs * 1.2, true);
        if (!hm) face(host.g, c);
        const off = sim.cc[sim.cc.length - 1] - trailLen();
        const leadGap = sim.hs >= trailLen() ? 1.05 : 1.25;
        const goal = Math.max(0, off + sim.hs - leadGap);
        const vm = sim.vs < goal - 0.001;
        if (vm) {
          sim.vs = Math.min(goal, sim.vs + dt * 1.65);
          const ht = sim.trail;
          const hc = sim.cum;
          sim.trail = sim.ct;
          sim.cum = sim.cc;
          const q = atTrail(sim.vs);
          sim.trail = ht;
          sim.cum = hc;
          moveChar(client, q, true, sim.vs * 1.2, true);
        } else {
          moveChar(client, c.clone(), false, 0, true);
        }
        if (sim.hs >= trailLen() && sim.vs >= goal - 0.02) arrive();
      } else if (sim.state === "TOUR_RECEPTION" || sim.state === "TOUR_RECEPTION_FAREWELL") {
        host.aR.rotation.x = -1.1 + Math.sin(t * 4) * 0.35;
      }

      let rate = 3;
      let fov = 45;
      client.g.visible = true;
      marker.visible = false;
      if (!sim.crumbs.length) sim.crumbs = [new THREE.Vector3(0, -0.3, 10), c.clone()];
      if (sim.crumbs[sim.crumbs.length - 1].distanceTo(c) > 0.12) {
        sim.crumbs.push(c.clone());
        if (sim.crumbs.length > 80) sim.crumbs.shift();
      }
      const back = (n) => {
        let a = c;
        let left = n;
        for (let i = sim.crumbs.length - 1; i >= 0; i--) {
          const b = sim.crumbs[i];
          const l = a.distanceTo(b);
          if (l >= left && l > 0) return a.clone().lerp(b, left / l);
          left -= l;
          a = b;
        }
        return a.clone();
      };

      if (sim.state === "TOUR_OUTSIDE" && !sim.introDone) {
        if (!sim.introStarted) {
          sim.introStarted = true;
          sim.introStart = performance.now();
          runIntroFrame(0);
          cam.position.copy(sim.tP);
          sim.look.copy(sim.tL);
        }
        const T = Math.min(INTRO.end, (performance.now() - sim.introStart) / 1000);
        runIntroFrame(T);
        if (T >= INTRO.end) finishIntro();
        sim.crumbs = [];
        cam.fov = 45;
        cam.updateProjectionMatrix();
        return 1 - Math.exp(-dt * 8);
      }
      if (sim.state === "TOUR_WELCOME" && sim.rpPhase < 3) {
        sim.tP.set(1.65, H + 1.68, 4.45);
        sim.tL.set(-0.08, H + 1.1, 3.35);
      } else if (sim.state === "TOUR_OUTSIDE" || sim.state === "TOUR_GATE_OPEN") {
        client.g.position.y = stepY(client.g.position.z);
        sim.tP.set(1.6, 3, 18);
        sim.tL.set(0, client.g.position.y + H + 1.2, client.g.position.z - 2);
      } else if (
        sim.state === "TOUR_EXTERIOR" ||
        sim.state === "TOUR_COMPLETE" ||
        (sim.state === "TOUR_EXIT" && c.y < 1 && c.z > 6.6)
      ) {
        const d = cl(27 / cam.aspect, 23, 50);
        sim.tP.set(5, 3.6, 4 + d);
        sim.tL.set(1.6, 4.4, 4);
        rate = 1.6;
      } else if (sim.state === "TOUR_EXIT" && c.y < 1 && c.x > 4.4) {
        sim.tP.set(5.4, H + 2.5, 1.9 + (cam.aspect < 1 ? -0.3 : 0));
        sim.tL.set(7.4, H + 1.7, 5.7);
        fov = cam.aspect < 1 ? 75 : 58;
        rate = 2.6;
      } else if (sim.state === "TOUR_FAREWELL") {
        sim.tP.set(2.55, 6.4 + H + 1.88, 3.05);
        sim.tL.set(0.85, 6.4 + H + 1.05, 0.75);
        fov = cam.aspect < 1 ? 78 : 62;
        rate = 2.4;
      } else if (sim.state === "TOUR_EXIT") {
        const q = back(2.6);
        sim.tP.set(q.x, q.y + 2.2 + H, q.z);
        sim.tL.set(c.x, c.y + 1 + H, c.z);
        fov = cam.aspect < 1 ? 75 : 62;
        rate = 4;
      } else {
        const q = back(2.3);
        const near = Math.max(0, 1.4 - Math.hypot(q.x - c.x, q.z - c.z));
        sim.tP.set(q.x, q.y + 2.15 + H + near * 0.3, q.z);
        let x = (c.x + h.x) / 2;
        let y = (c.y + h.y) / 2 + 1.15;
        let z = (c.z + h.z) / 2;
        fov = cam.aspect < 1 ? 75 : 62;
        rate = walking ? 4 : 2.5;
        const W = !walking && STOP_WIDE_CAM[sim.cur];
        if (W && sim.state !== "TOUR_ENTER") {
          const fy = [0, 0, 0, 3.2, 3.2, 6.4, 6.4, 6.4][sim.cur] + H;
          const age =
            sim.revC === sim.cur
              ? (performance.now() - sim.revT) / 1000
              : ((sim.revC = sim.cur), (sim.revT = performance.now()), 0);
          const a =
            sim.yaw -
            0.22 * Math.pow(Math.max(0, 1 - age / 4.5), 2) +
            (sim.spin ? Math.sin(t * 0.5) * 0.9 : 0);
          const ux = W[3] - W[0];
          const uz = W[5] - W[2];
          sim.tP.set(W[0], fy + Math.min(W[1], 1.95), W[2]);
          x = W[0] + ux * Math.cos(a) + uz * Math.sin(a);
          z = W[2] - ux * Math.sin(a) + uz * Math.cos(a);
          y = fy + W[4] - H + sim.pitch * 2;
          fov = cam.aspect < 1 ? 80 : 64;
          rate = 2.4;
          sim.pitch = Math.max(-0.12, Math.min(0.12, sim.pitch));
          if (sim.dx === null && !sim.panelOpen) {
            sim.hold -= dt;
            if (sim.hold <= 0) nextStop();
          }
        } else if (!walking && sim.state !== "TOUR_ENTER") {
          const F = [
            [-1.2, 2.2],
            [-6.8, 2],
            [7.5, -1.5],
            [-6.6, -2],
            [7, -1],
            [-6.5, 2.5],
            [7.0, -2.0],
            [0.9, 0.6],
            [h.x, h.z],
          ][sim.cur];
          x += (F[0] - x) * 0.35;
          z += (F[1] - z) * 0.35;
          const dx_ = x - sim.tP.x;
          const dz_ = z - sim.tP.z;
          const cy = Math.cos(sim.yaw);
          const sy = Math.sin(sim.yaw);
          x = sim.tP.x + dx_ * cy + dz_ * sy;
          z = sim.tP.z - dx_ * sy + dz_ * cy;
          y += sim.pitch * 2;
          if (sim.dx === null && !sim.panelOpen) {
            sim.hold -= dt;
            if (sim.hold <= 0) nextStop();
          }
        }
        sim.tL.set(x, y + H, z);
      }

      if (sim.cmv && sim.idx === 1 && c.y < 1 && c.x > -1.4) {
        sim.tP.set(0.9, H + 2.6, 4.05);
        sim.tL.set((c.x + h.x) / 2, H + 1, (c.z + h.z) / 2);
        fov = cam.aspect < 1 ? 68 : 52;
        rate = 2.5;
      } else if (sim.cmv && sim.idx === 1 && c.y < 1 && c.x > -5.4) {
        sim.tP.set(-1.3, H + 2.4, 4);
        sim.tL.set(c.x - 0.6, H + 1, c.z);
        fov = cam.aspect < 1 ? 68 : 52;
        rate = 2.5;
      }

      gateSign(false);
      cam.fov += (fov - cam.fov) * Math.min(1, dt * 3);
      cam.updateProjectionMatrix();
      return 1 - Math.exp(-dt * rate);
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

    const onPointerDown = (e) => {
      if (sim.mode === "orbit") {
        sim.dragOrbit = true;
        sim.px = e.clientX;
        sim.py = e.clientY;
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = "grabbing";
        return;
      }
      sim.dx = e.clientX;
      sim.dy = e.clientY;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };

    const onPointerUp = () => {
      sim.dragOrbit = false;
      sim.dx = null;
      sim.lastOrbitDrag = performance.now();
      canvas.style.cursor = "grab";
    };

    const onPointerMove = (e) => {
      if (sim.dragOrbit && sim.mode === "orbit") {
        sim.az = cl(sim.az - (e.clientX - sim.px) * 0.006, -1.15, 1.15);
        sim.el = cl(sim.el + (e.clientY - sim.py) * 0.005, 0.05, 0.3);
        sim.px = e.clientX;
        sim.py = e.clientY;
        sim.lastOrbitDrag = performance.now();
        return;
      }
      if (sim.dx !== null) {
        sim.yaw += (e.clientX - sim.dx) * 0.005;
        sim.pitch = cl(sim.pitch + (e.clientY - sim.dy) * 0.004, -1.3, 1.3);
        sim.dx = e.clientX;
        sim.dy = e.clientY;
      }
    };

    const onWheel = (e) => {
      if (sim.mode === "orbit") {
        sim.rad = cl(sim.rad + e.deltaY * 0.02, 16, 50);
        sim.lastOrbitDrag = performance.now();
        e.preventDefault();
      }
    };

    const onKeyDown = (e) => {
      if (sim.mode !== "tour" || !/^TOUR_(?!OUTSIDE|GATE|ENTER|EXIT|COMPLETE)/.test(sim.state)) {
        return;
      }
      if (e.key === "ArrowLeft") sim.yaw += 0.08;
      else if (e.key === "ArrowRight") sim.yaw -= 0.08;
      else if (e.key === "ArrowUp") sim.pitch = cl(sim.pitch - 0.06, -1.3, 1.3);
      else if (e.key === "ArrowDown") sim.pitch = cl(sim.pitch + 0.06, -1.3, 1.3);
      else return;
      e.preventDefault();
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("keydown", onKeyDown);

    resetTour();
    renderer.compile(scene, cam);

    const clk = new THREE.Clock();
    let rafId = 0;
    let frameN = 0;
    let slow = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const raw = clk.getDelta();
      const dt = Math.min(raw, 0.05);
      const t = clk.elapsedTime;
      const nowSec = performance.now() / 1000;

      const isLanding = sim.state === "TOUR_OUTSIDE" && !sim.introDone;
      renderer.shadowMap.needsUpdate =
        frameN++ === 0 ||
        (isLanding ? frameN % 6 === 0 : frameN % 16 === 0) ||
        Math.abs(sim.eveningTarget - sim.eveningK) > 0.01;
      slow += ((raw > 0.033 ? 1 : 0) - slow) * 0.02;
      if (slow > 0.7 && renderer.getPixelRatio() > 1.1) {
        renderer.setPixelRatio(Math.max(1, renderer.getPixelRatio() - 0.25));
        resize();
        slow = 0;
      }

      // Day / Evening lighting interpolation
      if (Math.abs(sim.eveningTarget - sim.eveningK) > 0.001) {
        sim.eveningK += (sim.eveningTarget - sim.eveningK) * 0.12;
        if (sim.introDone || sim.state !== "TOUR_OUTSIDE") {
          sun.color.copy(sunDay).lerp(sunEvening, sim.eveningK);
        }
        sun.intensity = baseSunInt * (1 - 0.6 * sim.eveningK);
        if (hemiLight) hemiLight.intensity = baseHemiInt * (1 - 0.3 * sim.eveningK);
        renderer.toneMappingExposure = baseExposure * (1 - 0.15 * sim.eveningK);
        if (scene.fog) scene.fog.color.copy(fogDay).lerp(fogEvening, sim.eveningK);
      }

      // Articulated employee animations
      seatedP.forEach((p) => {
        p.aL.rotation.x = -0.72 + Math.sin(t * 9 + p.ph) * 0.03;
        p.aR.rotation.x = -0.72 + Math.cos(t * 11 + p.ph) * 0.03;
        p.eL.rotation.x = -0.85 + Math.sin(t * 9 + p.ph) * 0.07;
        p.eR.rotation.x = -0.85 + Math.cos(t * 11 + p.ph) * 0.07;
        p.b.rotation.x = 0.03 + Math.sin(t * 0.8 + p.ph) * 0.02;
      });
      idle.forEach((p) => {
        if (p === rp && sim.mode === "tour") return;
        p.aR.rotation.x = -0.8 + Math.sin(t * 2.5 + p.ph) * 0.35;
        p.b.rotation.y = Math.sin(t * 0.7 + p.ph) * 0.15;
      });
      if (sim.fRcpTalk) {
        rp.aR.rotation.x = -1.2 + Math.sin(t * 3) * 0.3;
        rp.aL.rotation.x = -0.5 + Math.sin(t * 2.2) * 0.25;
      }
      execs.forEach((x) => {
        const a =
          (sim.mode === "tour" ? sim.talk && x.id === sim.curId : sim.fTalk && x.id === sim.fCurId)
            ? 1
            : 0.25;
        if (x.p.seated) {
          x.p.aR.rotation.x = -0.68 + Math.sin(t * 3 + x.p.ph) * 0.22 * a;
          x.p.aL.rotation.x = -0.62 + Math.sin(t * 2.4 + 1) * 0.18 * a;
          x.p.b.rotation.y = Math.sin(t * 0.8 + x.p.ph) * 0.04 * a;
        } else {
          x.p.aR.rotation.x = -0.5 + Math.sin(t * 3 + x.p.ph) * 0.4 * a;
          x.p.aL.rotation.x = -0.3 + Math.sin(t * 2.4 + 1) * 0.3 * a;
          x.p.b.rotation.y = Math.sin(t * 0.8 + x.p.ph) * 0.08 * a;
        }
      });
      walkers.forEach((w) => stepWalker(w, dt));
      marker.position.y = 2 + Math.sin(t * 4) * 0.06;

      // Live screens & sales headsets
      ledDraw(nowSec);
      dashDraw(nowSec);
      founderLedDraw(nowSec);
      opsLedDraw(nowSec);
      salesP.forEach((p, i) => {
        if (i % 3 === 1) {
          p.aL.rotation.x = -0.55;
          p.aR.rotation.x = -0.55;
        } else if (i % 3 === 2) {
          p.g.rotation.y = Math.PI + (i % 2 ? 0.7 : -0.7);
          p.aR.rotation.x = -1 + Math.sin(t * 3 + i) * 0.4;
        }
      });

      // Keep plant rotations steady
      plantsList.forEach((p) => {
        p.rotation.y = p.userData.fixY;
      });

      // Sliding doors + HR cabin door + Exit Gate
      mDoors.forEach((d) => {
        const near = d.exit
          ? sim.state === "TOUR_EXIT" && Math.abs(client.g.position.z - 4.7) < 1.8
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

      exitDoor(
        dt,
        client.g.position,
        client.g.visible && (sim.mode === "follow" || sim.mode === "leave" || sim.state === "TOUR_EXIT")
      );

      let nearMainDoor =
        client.g.visible &&
        Math.abs(client.g.position.x) < 2.2 &&
        Math.abs(client.g.position.z - 4.7) < 3.3;
      for (const w of walkers) {
        if (Math.abs(w.g.position.x) < 2.2 && Math.abs(w.g.position.z - 4.7) < 3.3) {
          nearMainDoor = true;
        }
      }
      if (sim.mode === "tour") {
        nearMainDoor =
          sim.gate ||
          (client.g.visible && Math.abs(client.g.position.x) < 2.2 && Math.abs(client.g.position.z - 4.7) < 3.5);
      }
      sim.dOpen += ((nearMainDoor ? 1 : 0) - sim.dOpen) * Math.min(1, dt * 3.5);
      doors[0].position.x = -(0.6 + sim.dOpen * 1.15);
      doors[1].position.x = 0.6 + sim.dOpen * 1.15;
      sensorMat.color.setHex(nearMainDoor ? 0x30e060 : 0xff4020);

      // Keep exterior glass and entrance doors clear at all times (no frosted privacy overlay on start or exit)
      extPanels.visible = false;
      doorPrivacy.forEach((dp) => {
        dp.visible = false;
      });
      glass.opacity = 0.13;
      glass.roughness = 0.04;
      glass.metalness = 0.7;
      glass.color.setHex(0xd3edf5);
      glass.depthWrite = false;
      doorM.opacity = 0.2;
      doorM.roughness = 0.04;
      doorM.metalness = 0.7;
      doorM.color.setHex(0xcdeaf3);
      doorM.depthWrite = false;

      let k = 1 - Math.exp(-dt * 4);
      if (sim.mode === "orbit") {
        const vz = visitor.g.position.z;
        const entering = (vz > 3 && vz < 11.5) || nearMainDoor;
        sim.rotK += ((entering ? 0 : 1) - sim.rotK) * Math.min(1, dt * 3);
        if (sim.auto && !sim.dragOrbit && performance.now() - sim.lastOrbitDrag > 2200) {
          sim.az += dt * 0.17 * sim.rotK;
          if (entering) {
            const tg = Math.round(sim.az / 6.2832) * 6.2832 + 0.35;
            sim.az += (tg - sim.az) * Math.min(1, dt * 1.1);
          }
        }
        orbitT();
        k = 1 - Math.exp(-dt * 6);
      } else if (sim.mode === "approach") {
        const tg = Math.round(sim.az / 6.2832) * 6.2832;
        sim.az += (tg - sim.az) * Math.min(1, dt * 1.6);
        sim.rad += (19 - sim.rad) * Math.min(1, dt * 1.6);
        sim.el += (0.17 - sim.el) * Math.min(1, dt * 1.6);
        orbitT();
        k = 1 - Math.exp(-dt * 6);
        if (Math.abs(tg - sim.az) < 0.1 && Math.abs(sim.rad - 19) < 0.8) {
          sim.mode = "follow";
          setNavMode("follow");
          sim.fCurId = "out0";
          sim.fDept = null;
          sim.fDocsFlow = false;
          startTrip("rcp");
          sim.fChS = sim.fCamH = Math.PI;
          sim.fBlend = 0;
          client.g.visible = true;
          marker.visible = true;
          freeClientStep(0);
        }
      } else if (sim.mode === "follow") {
        const mv = freeClientStep(dt);
        const c = client.g.position;
        sim.fBlend = Math.min(1, sim.fBlend + dt * 0.4);
        if (!mv && sim.fTripTo) {
          const id = sim.fTripTo;
          sim.fTripTo = null;
          sim.fCurId = id;
          onFreeArrive(id);
        }
        if (!sim.fWideDone && sim.fEntryS >= 0 && sim.fCs >= sim.fEntryS - 0.01) {
          sim.fWideDone = true;
          sim.fWideUntil = t + 3.2;
        }
        let dh = sim.fChS - sim.fCamH;
        dh = Math.atan2(Math.sin(dh), Math.cos(dh));
        sim.fCamH += dh * Math.min(1, dt * 1.8);
        const o = sm(cl((c.z - 4.2) / 5, 0, 1));
        const zn = zoneOf(c);
        const dist = (c.y < 1 && !zn ? 4.8 : 3.7) * (1 - o) + 8 * o;
        let x = c.x - Math.sin(sim.fCamH) * dist;
        let z = c.z - Math.cos(sim.fCamH) * dist;
        let y = c.y + 1.9 * (1 - o) + 3.4 * o;
        if (zn) {
          x = cl(x, zn[0], zn[1]);
          z = cl(z, zn[2], zn[3]);
          const lv = c.y > 5.5 ? 6.4 : c.y > 2.5 ? 3.2 : 0;
          y = Math.min(
            y,
            zn[4] ? lv + 2.6 : c.y > 5.5 ? 9.1 : z < -1 && c.y < 1.6 ? 2.6 : 5.9
          );
        }
        y = Math.max(y, c.y + 1.2);
        const d2 = Math.hypot(x - c.x, z - c.z);
        if (d2 < 2.4) y += (2.4 - d2) * 0.7;
        sim.tP.set(x, y + H, z);
        sim.tL.set(
          c.x + Math.sin(sim.fCamH) * 1.3,
          c.y + 1.2 + H,
          c.z + Math.cos(sim.fCamH) * 1.3
        );
        k = 1 - Math.exp(-dt * (1.4 + 3 * sim.fBlend));
        if (t < sim.fWideUntil && sim.fTripTo && FLOOR_PLAN[sim.fTripTo]) {
          const w = deptGeo(sim.fTripTo).wide;
          const y0 = FLOOR_PLAN[sim.fTripTo].y;
          sim.tP.set(w[0], y0 + w[1] + H, w[2]);
          sim.tL.set(w[3], y0 + w[4] + H, w[5]);
          k = 1 - Math.exp(-dt * 2.2);
        }
        const V = FREE_STILL_VIEWS[sim.fCurId];
        const still = !mv && !sim.fTripTo && V;
        client.g.visible = !still;
        if (still) {
          const y0 = FLOOR_PLAN[sim.fCurId] ? FLOOR_PLAN[sim.fCurId].y : 0;
          sim.tP.set(V[0], y0 + V[1] + H, V[2]);
          sim.tL.set(V[3], y0 + V[4] + H, V[5]);
          k = 1 - Math.exp(-dt * 3);
        }
        const loc = mv
          ? "Walking…"
          : FLOOR_PLAN[sim.fCurId]
            ? `${DEPTS[sim.fCurId].n} · ${DEPTS[sim.fCurId].fl}`
            : sim.fCurId === "rcp"
              ? "Reception"
              : "";
        if (loc !== sim.fTxt) {
          sim.fTxt = loc;
          setWhereText(loc);
        }
      } else if (sim.mode === "leave") {
        orbitT();
        k = 1 - Math.exp(-dt * 2.2);
        if (cam.position.distanceTo(sim.tP) < 1.5) {
          sim.mode = "orbit";
          setNavMode("orbit");
          client.g.visible = false;
          sim.fCurId = "out0";
        }
      } else if (sim.mode === "tour") {
        k = tourStep(dt, t);
        tourFix(dt);
      }

      if (sim.fTalk && sim.mode === "follow" && sim.fCurId !== sim.fTripTo) {
        client.aR.rotation.x = -0.5 + Math.sin(t * 3 + 1.5) * 0.35;
        client.aL.rotation.x = -0.3 + Math.sin(t * 2.6) * 0.25;
      }

      cam.position.lerp(sim.tP, k);
      sim.look.lerp(sim.tL, k);
      cam.lookAt(sim.look);

      // Articulated knee & elbow kinematics + handshake interpolation
      PEOPLE.forEach((p) => {
        if (p.seated) return;
        p.kL.rotation.x = Math.max(0, p.lL.rotation.x) * 1.3 + 0.03;
        p.kR.rotation.x = Math.max(0, p.lR.rotation.x) * 1.3 + 0.03;
        p.eL.rotation.x = -0.25 + Math.min(0, p.aL.rotation.x) * 0.7;
        p.eR.rotation.x = -0.25 + Math.min(0, p.aR.rotation.x) * 0.7;
      });
      [client, rp].forEach((p) => {
        const hs = sim.hsK || 0;
        if (!hs) {
          if (p.sh) {
            p.aL.rotation.z = p.sh;
            p.sh = 0;
          }
          return;
        }
        p.sh = p.sh || p.aL.rotation.z || 1e-6;
        const b = Math.sin(t * 9) * 0.045 * hs;
        p.aL.rotation.x = -0.5 * hs + b;
        p.aL.rotation.z = 0.42 * hs;
        p.eL.rotation.x = -0.25 - 0.55 * hs;
      });

      renderer.render(scene, cam);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("wheel", onWheel);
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
      videos.forEach((v) => {
        v.pause();
        v.src = "";
      });
      renderer.dispose();
      canvas.remove();
    };
  }, [say]);

  // Close audio context on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.close().catch(() => { });
        audioRef.current = null;
      }
    };
  }, []);

  // Pause auto-advance while forms/drawers are open
  useEffect(() => {
    if (simRef.current) simRef.current.setConsultOpen(Boolean(consultDept) || sheetOpen);
  }, [consultDept, sheetOpen]);

  const toggleSound = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioRef.current) {
      const ac = new AC();
      const buf = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate);
      const d = buf.getChannelData(0);
      let v = 0;
      for (let i = 0; i < d.length; i++) {
        v = (v + 0.02 * (Math.random() * 2 - 1)) / 1.02;
        d[i] = v * 0.35 + (Math.random() < 0.00012 ? (Math.random() - 0.5) * 0.5 : 0);
      }
      const src = ac.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.connect(ac.destination);
      src.start();
      audioRef.current = ac;
      setSoundOn(true);
    } else if (audioRef.current.state === "running") {
      audioRef.current.suspend();
      setSoundOn(false);
    } else {
      audioRef.current.resume();
      setSoundOn(true);
    }
  };

  const toggleEvening = () => {
    const next = !eveningMode;
    setEveningMode(next);
    simRef.current?.setEvening(next);
  };

  const toggleSpin = () => {
    const next = !spinActive;
    setSpinActive(next);
    simRef.current?.setSpin(next);
  };

  const handleHome = () => {
    setSpinActive(false);
    simRef.current?.setSpin(false);
    setEveningMode(false);
    simRef.current?.setEvening(false);
    simRef.current?.resetTour();
  };

  const handleMapClick = (label) => {
    if (navMode !== "follow") return;
    const match = Object.keys(DEPTS).find((id) =>
      DEPTS[id].n.toLowerCase().includes(label.toLowerCase())
    );
    if (label === "Reception") simRef.current?.goFreeDept("rcp");
    else if (match) simRef.current?.goFreeDept(match);
  };

  // Service Desk handlers
  const setField = (k, val) => setLeadForm((s) => ({ ...s, [k]: val }));
  const setExtra = (k, val) => setLeadForm((s) => ({ ...s, x: { ...s.x, [k]: val } }));

  const appDev =
    /app/i.test(leadForm.x.brand_need) || /\bapp (development|developer)|mobile app/i.test(leadForm.desc);

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    const trimmed = {
      ...leadForm,
      name: leadForm.name.trim(),
      company: leadForm.company.trim(),
      mobile: leadForm.mobile.trim(),
      email: leadForm.email.trim(),
      state: leadForm.state.trim(),
      city: leadForm.city.trim(),
      desc: leadForm.desc.trim(),
    };
    const errors = validateLeadForm(trimmed);
    const list = Object.values(errors);
    if (list.length) {
      setFormErr(list);
      return;
    }
    setFormErr([]);
    setActiveLead(trimmed);
    const rec = recommendDept(trimmed);
    setRecData(rec);
    setSheetStep(rec.uncertain ? "followup" : "rec");
  };

  const confirmDepartment = (id) => {
    setActiveLead((prev) => ({ ...(prev || leadForm), dept: id }));
    simRef.current?.confirmFreeDept(id);
  };

  const handleBookSend = () => {
    const m = bookMobile.trim();
    const e = bookEmail.trim();
    const n = activeLead ? activeLead.name : bookName.trim();
    if (!n || !(m || e) || !bookConsent) {
      setBookErr("Please add your name, a mobile or email, and tick consent.");
      return;
    }
    const check = validateLeadForm({
      name: n,
      company: "x",
      industry: "x",
      stage: "x",
      cat: consultDept || "sales",
      mobile: m,
      email: e,
      desc: "",
    });
    if (check.mobile || check.email) {
      setBookErr(check.mobile || check.email);
      return;
    }
    setBookErr("");
    setBookStatus(
      `Callback requested for ${DEPTS[consultDept]?.n || "Growthora"} (${bookTime}). Our advisory team will contact you, or call 1800 410 2598.`
    );
  };

  const activeDept = consultDept ? DEPTS[consultDept] : null;
  const activeFloor = getFloorLabel(whereText);
  const isInsideTour = navMode === "tour" && !/^TOUR_(OUTSIDE|COMPLETE)$/.test(tourState);
  const isInsideAny = isInsideTour || navMode === "follow" || navMode === "approach";
  const canGoBack =
    navMode === "tour" &&
    /^TOUR_(?!OUTSIDE|GATE|ENTER|EXIT|COMPLETE)/.test(tourState) &&
    !tourState.startsWith("WALK:");

  const leadInfoForDept =
    activeLead && (activeLead.dept === consultDept || (consultDept === "sales" && TO_SALES.includes(activeLead.dept)))
      ? activeLead
      : null;

  return (
    <section
      className={`ighq-hero ${isInsideAny ? "is-inside" : ""}`}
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

      {/* Welcome Title Banner (only during initial outside landing, fades cleanly before entry/UI pills) */}
      {!isInsideAny && !introDoneUI && (
        <div className={`ighq-title-banner ${showWelcomeBanner ? "" : "is-faded"}`}>
          <b>WELCOME TO GROWTHORA ADVISORY</b>
          <span>Where businesses transform into growth stories.</span>
        </div>
      )}

      {/* Left Utility Toolbar */}
      <div className="ighq-toolbar">
        <button type="button" onClick={handleHome}>
          Home
        </button>
        <button
          type="button"
          className={showFloorMap ? "is-active" : ""}
          onClick={() => setShowFloorMap((v) => !v)}
        >
          Floor map
        </button>
        <button type="button" className={spinActive ? "is-active" : ""} onClick={toggleSpin}>
          360°
        </button>
        <button type="button" className={soundOn ? "is-active" : ""} onClick={toggleSound}>
          Sound: {soundOn ? "on" : "off"}
        </button>
        <button type="button" className={eveningMode ? "is-active" : ""} onClick={toggleEvening}>
          {eveningMode ? "Evening" : "Day"}
        </button>
      </div>

      {/* Center Location Pill with YOU ARE HERE + Floor */}
      {isInsideAny && (
        <div className="ighq-panel ighq-where" data-floor={activeFloor}>
          {whereText}
        </div>
      )}

      {/* Top-right Tour Progress Checklist */}
      {navMode === "tour" && (
        <div className="ighq-panel ighq-prog" aria-label="Growthora office tour progress">
          <strong>Growthora office tour</strong>
          <div className="ighq-prog-list">
            {TOUR_NAMES.map((name, i) => {
              const cls = i === tourIdx ? "is-now" : "";
              const sym =
                i === tourIdx
                  ? "● "
                  : i < tourDone || (i === tourDone && i !== tourIdx && tourIdx >= 0)
                    ? "✓ "
                    : "○ ";
              return (
                <div key={name} className={cls}>
                  {sym}
                  {name}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Bottom-right Interactive Floor Map */}
      {showFloorMap && (
        <div className={`ighq-panel ighq-map ${navMode === "follow" ? "is-free" : ""}`}>
          {FLOOR_MAP_ITEMS.map(([floor, names]) => (
            <div key={floor}>
              <div className={`ighq-map-floor ${activeFloor === floor ? "is-on" : ""}`}>{floor}</div>
              {names.map((n) => (
                <button
                  key={n}
                  type="button"
                  className="ighq-map-link"
                  onClick={() => handleMapClick(n)}
                >
                  {n}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Status / Speech Caption */}
      {caption && (
        <div className="ighq-panel ighq-cap" role="status">
          {caption}
        </div>
      )}

      {/* Growthora Service Desk Tablet (#sheet) */}
      {sheetOpen && (
        <aside className="ighq-panel ighq-sheet" aria-label="Growthora service desk">
          <div className="ighq-sheet-bar">
            <strong>Growthora Service Desk</strong>
            <button
              type="button"
              aria-label="Close form"
              onClick={() => simRef.current?.dismissSheet()}
            >
              ✕
            </button>
          </div>
          <div className="ighq-scr">
            {sheetStep === "form" && (
              <form onSubmit={handleLeadSubmit} noValidate>
                {formErr.length > 0 && (
                  <div className="ighq-err" role="alert">
                    {formErr.map((err) => (
                      <div key={err}>{err}</div>
                    ))}
                  </div>
                )}
                <label htmlFor="hq-name">Visitor name *</label>
                <input
                  id="hq-name"
                  autoComplete="name"
                  value={leadForm.name}
                  onChange={(e) => setField("name", e.target.value)}
                />
                <label htmlFor="hq-co">Company name *</label>
                <input
                  id="hq-co"
                  value={leadForm.company}
                  onChange={(e) => setField("company", e.target.value)}
                />
                <div className="ighq-row">
                  <div>
                    <label htmlFor="hq-mob">Mobile (optional)</label>
                    <input
                      id="hq-mob"
                      inputMode="tel"
                      placeholder="optional"
                      value={leadForm.mobile}
                      onChange={(e) => setField("mobile", e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="hq-em">Email (optional)</label>
                    <input
                      id="hq-em"
                      type="email"
                      placeholder="optional"
                      value={leadForm.email}
                      onChange={(e) => setField("email", e.target.value)}
                    />
                  </div>
                </div>
                <div className="ighq-note">Needed only if you ask for a callback or booking.</div>
                <div className="ighq-row">
                  <div>
                    <label htmlFor="hq-ind">Industry *</label>
                    <select
                      id="hq-ind"
                      value={leadForm.industry}
                      onChange={(e) => setField("industry", e.target.value)}
                    >
                      <option value="">Select</option>
                      {INDUSTRIES.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="hq-stg">Business stage *</label>
                    <select
                      id="hq-stg"
                      value={leadForm.stage}
                      onChange={(e) => setField("stage", e.target.value)}
                    >
                      <option value="">Select</option>
                      {STAGES.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="ighq-row">
                  <div>
                    <label htmlFor="hq-st">State</label>
                    <input
                      id="hq-st"
                      list="hq-sts"
                      value={leadForm.state}
                      onChange={(e) => setField("state", e.target.value)}
                    />
                    <datalist id="hq-sts">
                      {STATES.map((x) => (
                        <option key={x} value={x} />
                      ))}
                    </datalist>
                  </div>
                  <div>
                    <label htmlFor="hq-ci">City</label>
                    <input
                      id="hq-ci"
                      value={leadForm.city}
                      onChange={(e) => setField("city", e.target.value)}
                    />
                  </div>
                </div>
                <label htmlFor="hq-cat">Service category *</label>
                <select
                  id="hq-cat"
                  value={leadForm.cat}
                  onChange={(e) => {
                    setField("cat", e.target.value);
                    setField("svc", "");
                  }}
                >
                  <option value="">Select</option>
                  {RANKED.map((id) => (
                    <option key={id} value={id}>
                      {DEPTS[id].n}
                    </option>
                  ))}
                  <option value="unsure">Not sure — help me choose</option>
                </select>
                <label htmlFor="hq-svc">Specific service</label>
                <select
                  id="hq-svc"
                  value={leadForm.svc}
                  onChange={(e) => setField("svc", e.target.value)}
                >
                  <option value="">Select (optional)</option>
                  {(leadForm.cat && DEPTS[leadForm.cat]
                    ? [...DEPTS[leadForm.cat].svc, "Other / not listed"]
                    : ["Other / not listed"]
                  ).map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>

                {leadForm.cat === "fin" && (
                  <>
                    <label>Funding type</label>
                    <select
                      value={leadForm.x.funding_type}
                      onChange={(e) => setExtra("funding_type", e.target.value)}
                    >
                      <option value="">Select</option>
                      {[
                        "Business loan",
                        "Government grant",
                        "Debt funding",
                        "Equity funding",
                        "CMA / DPR",
                        "Investor pitch deck",
                        "Not sure",
                      ].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    <label>Approximate funding requirement</label>
                    <select
                      value={leadForm.x.funding_amt}
                      onChange={(e) => setExtra("funding_amt", e.target.value)}
                    >
                      <option value="">Select</option>
                      {[
                        "Up to ₹10 lakh",
                        "₹10 lakh – ₹50 lakh",
                        "₹50 lakh – ₹2 crore",
                        "₹2 crore – ₹10 crore",
                        "Above ₹10 crore",
                        "Not decided",
                      ].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </>
                )}

                {leadForm.cat === "reg" && (
                  <>
                    <label>Entity type</label>
                    <select
                      value={leadForm.x.entity}
                      onChange={(e) => setExtra("entity", e.target.value)}
                    >
                      <option value="">Select</option>
                      {["Private Limited", "LLP", "OPC", "GST", "MSME / Udyam", "GeM", "Not sure"].map(
                        (o) => (
                          <option key={o}>{o}</option>
                        )
                      )}
                    </select>
                    <label>Existing registration status</label>
                    <select
                      value={leadForm.x.reg_status}
                      onChange={(e) => setExtra("reg_status", e.target.value)}
                    >
                      <option value="">Select</option>
                      {[
                        "Nothing registered yet",
                        "Already have some registrations",
                        "Registered, need another registration",
                      ].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </>
                )}

                {leadForm.cat === "brand" && (
                  <>
                    <label>Website / marketing requirement</label>
                    <select
                      value={leadForm.x.brand_need}
                      onChange={(e) => setExtra("brand_need", e.target.value)}
                    >
                      <option value="">Select</option>
                      {[
                        "Website development",
                        "Logo design",
                        "SEO",
                        "Social media",
                        "Digital marketing",
                        "Performance advertising",
                        "Mobile / app development",
                      ].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    <label>Estimated project budget</label>
                    <select
                      value={leadForm.x.budget}
                      onChange={(e) => setExtra("budget", e.target.value)}
                    >
                      <option value="">Select</option>
                      {[
                        "Under ₹50,000",
                        "₹50,000 – ₹2 lakh",
                        "₹2 lakh – ₹5 lakh",
                        "Above ₹5 lakh",
                        "Not decided",
                      ].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </>
                )}

                {leadForm.cat === "cert" && (
                  <>
                    <label>Required certificate</label>
                    <select
                      value={leadForm.x.cert}
                      onChange={(e) => setExtra("cert", e.target.value)}
                    >
                      <option value="">Select</option>
                      {[
                        "DPIIT recognition",
                        "Startup India",
                        "ISO",
                        "ZED",
                        "FSSAI",
                        "BIS",
                        "DUNS",
                        "Not sure",
                      ].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    <label>Current certification status</label>
                    <select
                      value={leadForm.x.cert_status}
                      onChange={(e) => setExtra("cert_status", e.target.value)}
                    >
                      <option value="">Select</option>
                      {["None yet", "Applied / in progress", "Hold some, need more", "Renewal needed"].map(
                        (o) => (
                          <option key={o}>{o}</option>
                        )
                      )}
                    </select>
                  </>
                )}

                <label htmlFor="hq-desc">Requirement description</label>
                <textarea
                  id="hq-desc"
                  rows={3}
                  placeholder="Tell us what you need in a sentence or two"
                  value={leadForm.desc}
                  onChange={(e) => setField("desc", e.target.value)}
                />
                <div className="ighq-note">
                  Please do not enter Aadhaar, PAN or bank details here.
                </div>
                <div className="ighq-form-btns">
                  <button type="submit" className="ighq-btn ighq-pri ighq-sm">
                    Find the right department
                  </button>
                  <button
                    type="button"
                    className="ighq-btn ighq-sm"
                    onClick={() => {
                      simRef.current?.dismissSheet();
                      say("No problem — explore with the department menu below.", 5000);
                    }}
                  >
                    Skip — just look around
                  </button>
                </div>
              </form>
            )}

            {sheetStep === "followup" && (
              <div>
                <h3>Let me ask one quick question</h3>
                <p>What best describes what you are looking for?</p>
                {FOLLOW.map(([txt, id]) => (
                  <button
                    key={id}
                    type="button"
                    className="ighq-btn ighq-opt ighq-sm"
                    onClick={() => {
                      setRecData({
                        primary: id,
                        method: "followup",
                        reason: `You told me: "${txt}".`,
                        also: [],
                        uncertain: false,
                      });
                      setSheetStep("rec");
                    }}
                  >
                    {txt}
                  </button>
                ))}
                <p className="ighq-note">
                  Your answer only helps me pick a department — you can still change it.
                </p>
              </div>
            )}

            {sheetStep === "rec" && recData && (
              <div>
                <h3>We suggest: {DEPTS[recData.primary].n}</h3>
                <p>{recData.reason}</p>
                {recData.also?.length > 0 && (
                  <p>
                    You also mentioned needs handled by{" "}
                    <strong>{recData.also.map((i) => DEPTS[i].n).join(", ")}</strong>. We will start
                    with {DEPTS[recData.primary].n} — you can ask the expert about the rest.
                  </p>
                )}
                {leadForm.cat === "brand" && appDev && (
                  <p className="ighq-note">
                    Mobile / app development is not in our listed service catalogue. We will pass
                    your request to an expert to confirm the scope.
                  </p>
                )}
                <button
                  type="button"
                  className="ighq-btn ighq-pri ighq-sm"
                  onClick={() => confirmDepartment(recData.primary)}
                >
                  Yes, guide me to {DEPTS[recData.primary].n}
                </button>
                <label htmlFor="hq-alt">Or pick a different department</label>
                <select
                  id="hq-alt"
                  defaultValue={recData.primary}
                  onChange={(e) => confirmDepartment(e.target.value)}
                >
                  {RANKED.map((i) => (
                    <option key={i} value={i}>
                      {DEPTS[i].n}
                    </option>
                  ))}
                </select>
                <p className="ighq-note">
                  This is guidance only. Scheme eligibility and loan or grant approval are decided by
                  the relevant authority or lender, never by this tool.
                </p>
                <button
                  type="button"
                  className="ighq-btn ighq-sm"
                  onClick={() => setSheetStep("form")}
                >
                  ← Edit my details
                </button>
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Department Info / Documents Drawer (#consult) */}
      {consultDept && activeDept && (
        <aside className="ighq-panel ighq-consult" aria-label="Department information">
          {consultView === "docsCard" ? (
            <>
              <h3>Documents for {activeLead?.svc || activeDept.n}</h3>
              <p>Typically needed for your first step (your expert confirms the exact list):</p>
              <ul>
                {activeDept.docs.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="ighq-note">
                Please do not share Aadhaar, PAN or bank statements here. Uploads are optional,
                consent-based and pre-checked by software only; authorised Growthora staff do the
                final verification.
              </p>
              <div className="ighq-form-btns">
                <button
                  type="button"
                  className="ighq-btn ighq-pri ighq-sm"
                  onClick={() => {
                    setConsultDept(null);
                    simRef.current?.startTripDirect("docs", true);
                  }}
                >
                  Continue to Documentation &amp; Verification
                </button>
                <button
                  type="button"
                  className="ighq-btn ighq-sm"
                  onClick={() => {
                    setConsultDept(null);
                    simRef.current?.startTripDirect(consultDept, false);
                  }}
                >
                  Skip for now — go to {activeDept.n}
                </button>
              </div>
            </>
          ) : consultView === "docsPanel" ? (
            <>
              <h3>Documentation &amp; Verification</h3>
              <small>{DEPTS.docs.fl}</small>
              <p>{DEPTS.docs.about}</p>
              <p>
                <strong>Checklist for {activeDept.n}:</strong>
              </p>
              <ul>
                {activeDept.docs.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <label className="ighq-consent-label">
                <input
                  type="checkbox"
                  checked={docConsent}
                  onChange={(e) => setDocConsent(e.target.checked)}
                />
                I consent to uploading these documents for preliminary checking and staff review.
              </label>
              <input
                type="file"
                multiple
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={(e) => setDocFiles([...e.target.files])}
              />
              <div className="ighq-note">
                No Aadhaar, PAN or bank statements at this stage. Software only does preliminary
                checks (OCR); staff verify finally.
              </div>
              {docErr && <div className="ighq-err">{docErr}</div>}
              {docFiles.length > 0 && docConsent && (
                <ul>
                  {docFiles.map((f) => (
                    <li key={f.name}>
                      {f.name} ({Math.round(f.size / 1024)} KB) — ready for staff verification
                    </li>
                  ))}
                </ul>
              )}
              <div className="ighq-form-btns">
                <button
                  type="button"
                  className="ighq-btn ighq-sm"
                  onClick={() => {
                    if (!docConsent || !docFiles.length) {
                      setDocErr("Tick consent and choose a file first.");
                      return;
                    }
                    setDocErr("");
                  }}
                >
                  Run preliminary check
                </button>
                <button
                  type="button"
                  className="ighq-btn ighq-pri ighq-sm"
                  onClick={() => {
                    setConsultDept(null);
                    simRef.current?.startTripDirect(consultDept, false);
                  }}
                >
                  Continue to {activeDept.n}
                </button>
              </div>
            </>
          ) : (
            <>
              <h3>{activeDept.n}</h3>
              <small>{activeDept.fl}</small>
              <p>{activeDept.about}</p>
              {leadInfoForDept ? (
                <p>
                  <strong>Your requirement:</strong> {leadInfoForDept.svc || "General enquiry"}
                  {leadInfoForDept.desc ? ` — ${leadInfoForDept.desc.slice(0, 150)}` : ""}
                </p>
              ) : (
                <p className="ighq-note">Anonymous tour — nothing is saved.</p>
              )}
              <p>
                <strong>Services here:</strong> {activeDept.svc.join(", ")}
              </p>
              {activeDept.docs.length > 0 ? (
                <>
                  <p>
                    <strong>Documents typically needed:</strong>
                  </p>
                  <ul>
                    {activeDept.docs.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </>
              ) : (
                <p>No documents are needed for the first conversation.</p>
              )}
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
                  {!activeLead && (
                    <>
                      <label htmlFor="hq-bn">Name</label>
                      <input
                        id="hq-bn"
                        value={bookName}
                        onChange={(e) => setBookName(e.target.value)}
                      />
                    </>
                  )}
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
            </>
          )}
        </aside>
      )}

      {/* Tour Complete Choice Overlay (#gend) */}
      {showEndModal && (
        <div className="ighq-end-overlay" role="dialog" aria-modal="true" aria-label="Tour complete">
          <div className="ighq-panel ighq-end-card">
            <h2>Tour complete</h2>
            <p>Thank you for visiting Growthora Advisory.</p>
            <div className="ighq-end-actions">
              <button
                type="button"
                className="ighq-btn ighq-go"
                onClick={() => simRef.current?.enterFreeExplore(false)}
              >
                Explore freely
              </button>
              <button
                type="button"
                className="ighq-btn"
                onClick={() => simRef.current?.resetTour()}
              >
                Replay tour
              </button>
              <button
                type="button"
                className="ighq-btn"
                onClick={() => simRef.current?.enterFreeExplore(true)}
              >
                Talk to Growthora
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Dock */}
      <div className="ighq-panel ighq-dock">
        <div className="ighq-dock-row">
          {navMode === "tour" && tourState === "TOUR_OUTSIDE" && !introDoneUI && (
            <button
              type="button"
              className="ighq-btn"
              onClick={() => simRef.current?.skipIntro()}
            >
              Skip introduction
            </button>
          )}

          {navMode === "tour" && tourState === "TOUR_OUTSIDE" && introDoneUI && (
            <>
              <button
                type="button"
                className="ighq-btn ighq-go"
                onClick={() => simRef.current?.startTour()}
              >
                Enter office
              </button>
              <button
                type="button"
                className="ighq-btn"
                onClick={() => simRef.current?.resetTour()}
              >
                Replay introduction
              </button>
            </>
          )}

          {navMode === "tour" && tourState === "TOUR_FAREWELL" && (
            <button
              type="button"
              className="ighq-btn ighq-go"
              onClick={() => simRef.current?.leaveCabin()}
            >
              Go to the exit
            </button>
          )}

          {navMode === "tour" && tourState === "TOUR_COMPLETE" && (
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
                    setConsultView("info");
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

          {navMode === "orbit" && (
            <>
              <button
                type="button"
                className="ighq-btn ighq-go"
                onClick={() => simRef.current?.enterFreeExplore(false)}
              >
                Enter building
              </button>
              <button
                type="button"
                className={`ighq-btn ${autoRotate ? "ighq-on" : ""}`}
                onClick={() => {
                  const next = !autoRotate;
                  setAutoRotate(next);
                  simRef.current?.setAuto(next);
                }}
              >
                Auto-rotate: {autoRotate ? "on" : "off"}
              </button>
            </>
          )}

          {navMode === "follow" && (
            <>
              <button
                type="button"
                className="ighq-btn"
                disabled={freeWalking}
                onClick={() => simRef.current?.goFreeDept("rcp")}
              >
                Reception
              </button>
              <select
                className="ighq-dept-select"
                aria-label="Explore a department"
                defaultValue=""
                disabled={freeWalking}
                onChange={(e) => {
                  const v = e.target.value;
                  e.target.value = "";
                  if (v) simRef.current?.goFreeDept(v);
                }}
              >
                <option value="">Explore a department…</option>
                {FREE_EXPLORE_GROUPS.map(([grp, ids]) => (
                  <optgroup key={grp} label={grp}>
                    {ids.map((id) => (
                      <option key={id} value={id}>
                        {id === "rcp" ? "Reception" : id === "exit" ? "Exit" : DEPTS[id].n}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <button
                type="button"
                className="ighq-btn"
                disabled={freeWalking}
                onClick={() => simRef.current?.startFreeExit()}
              >
                Exit
              </button>
            </>
          )}

          {(tourState === "TOUR_OUTSIDE" || tourState === "TOUR_COMPLETE" || navMode === "orbit") &&
            onScrollExplore && (
              <button type="button" className="ighq-btn" onClick={onScrollExplore}>
                Explore rooms ↓
              </button>
            )}
        </div>
      </div>
    </section>
  );
}
