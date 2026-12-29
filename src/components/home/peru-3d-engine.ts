import * as THREE from "three";
import {
  PERU_DEPARTMENTS_GEO,
  PERU_GEO_BOUNDS,
} from "@/data/peru-departments-geo";

export interface Pole3DDefinition {
  id: string;
  label: string;
  department: string;
  lon: number;
  lat: number;
  isHeadquarters: boolean;
  corridorHub: string;
  cluster: "selva" | "lima" | "arequipa" | "sierra-sur" | "terminales-sur";
}

export const POLES_3D: readonly Pole3DDefinition[] = [
  {
    id: "tarapoto",
    label: "Tarapoto",
    department: "SAN MARTIN",
    lon: -76.365,
    lat: -6.487,
    isHeadquarters: false,
    corridorHub: "Corredor Selva Norte conectado con Sede Lima",
    cluster: "selva",
  },
  {
    id: "pucallpa",
    label: "Pucallpa",
    department: "UCAYALI",
    lon: -74.554,
    lat: -8.379,
    isHeadquarters: false,
    corridorHub: "Corredor Conchán (Lima) – Carretera Central – Pucallpa",
    cluster: "selva",
  },
  {
    id: "lima",
    label: "Lima",
    department: "LIMA",
    lon: -76.925,
    lat: -12.026,
    isHeadquarters: true,
    corridorHub: "Base Principal (1,500 m²) · Despacho Costa, Centro y Selva",
    cluster: "lima",
  },
  {
    id: "cusco",
    label: "Cusco",
    department: "CUSCO",
    lon: -71.967,
    lat: -13.532,
    isHeadquarters: false,
    corridorHub: "Corredor Minero y Energético conectado con Base Arequipa",
    cluster: "sierra-sur",
  },
  {
    id: "juliaca",
    label: "Juliaca",
    department: "PUNO",
    lon: -70.133,
    lat: -15.5,
    isHeadquarters: false,
    corridorHub: "Nodo Altiplánico conectado con Base Arequipa y Terminales Sur",
    cluster: "sierra-sur",
  },
  {
    id: "arequipa",
    label: "Arequipa",
    department: "AREQUIPA",
    lon: -71.566,
    lat: -16.379,
    isHeadquarters: true,
    corridorHub: "Base Macro Sur (1,200 m²) · Distribución Sierra y Terminales",
    cluster: "arequipa",
  },
  {
    id: "mollendo",
    label: "Mollendo",
    department: "AREQUIPA",
    lon: -72.015,
    lat: -17.023,
    isHeadquarters: false,
    corridorHub: "Terminal Costero de Carga de Combustibles del Sur",
    cluster: "terminales-sur",
  },
  {
    id: "ilo",
    label: "Ilo",
    department: "MOQUEGUA",
    lon: -71.339,
    lat: -17.639,
    isHeadquarters: false,
    corridorHub: "Puerto y Terminal Energético Corredor Sur",
    cluster: "terminales-sur",
  },
  {
    id: "tacna",
    label: "Tacna",
    department: "TACNA",
    lon: -70.253,
    lat: -18.014,
    isHeadquarters: false,
    corridorHub: "Cobertura Operativa Extremo Sur desde Arequipa e Ilo",
    cluster: "terminales-sur",
  },
] as const;

interface RouteArcSpec {
  id: string;
  from: string;
  to: string;
  apexZ: number;
  bidirectional: boolean;
}

const ROUTE_ARCS: readonly RouteArcSpec[] = [
  { id: "r-lima-tarapoto", from: "lima", to: "tarapoto", apexZ: 0.92, bidirectional: true },
  { id: "r-lima-pucallpa", from: "lima", to: "pucallpa", apexZ: 0.82, bidirectional: true },
  { id: "r-lima-arequipa", from: "lima", to: "arequipa", apexZ: 0.98, bidirectional: true },
  { id: "r-aqp-cusco", from: "arequipa", to: "cusco", apexZ: 0.72, bidirectional: true },
  { id: "r-aqp-juliaca", from: "arequipa", to: "juliaca", apexZ: 0.66, bidirectional: true },
  { id: "r-aqp-mollendo", from: "arequipa", to: "mollendo", apexZ: 0.45, bidirectional: false },
  { id: "r-mollendo-ilo", from: "mollendo", to: "ilo", apexZ: 0.46, bidirectional: false },
  { id: "r-ilo-tacna", from: "ilo", to: "tacna", apexZ: 0.48, bidirectional: true },
];

const HQ_DEPARTMENTS = new Set(["LIMA", "AREQUIPA"]);
const CORRIDOR_DEPARTMENTS = new Set([
  "SAN MARTIN",
  "UCAYALI",
  "CUSCO",
  "PUNO",
  "MOQUEGUA",
  "TACNA",
]);

const DEPT_TO_DEFAULT_POLE: Record<string, string> = {
  LIMA: "lima",
  CALLAO: "lima",
  AREQUIPA: "arequipa",
  "SAN MARTIN": "tarapoto",
  UCAYALI: "pucallpa",
  CUSCO: "cusco",
  PUNO: "juliaca",
  MOQUEGUA: "ilo",
  TACNA: "tacna",
};

// Vertical upright projection in XY plane (+X East, +Y North, +Z 3D Relief forward)
const MAP_SCALE = 0.54;
const LON_COS = 0.987;

function projectLonLatToXY(lon: number, lat: number): [number, number] {
  const x = (lon - PERU_GEO_BOUNDS.centerLon) * MAP_SCALE * LON_COS;
  const y = (lat - PERU_GEO_BOUNDS.centerLat) * MAP_SCALE;
  return [x, y];
}

function resolveCssVarToThreeColor(
  host: HTMLElement,
  cssVar: string,
  fallbackRgb: [number, number, number]
): THREE.Color {
  try {
    const probe = document.createElement("span");
    probe.style.color = `var(${cssVar})`;
    probe.style.display = "none";
    host.appendChild(probe);
    const computed = getComputedStyle(probe).color;
    host.removeChild(probe);

    const cv = document.createElement("canvas");
    cv.width = 1;
    cv.height = 1;
    const ctx = cv.getContext("2d");
    if (ctx && computed) {
      ctx.fillStyle = computed;
      ctx.fillRect(0, 0, 1, 1);
      const data = ctx.getImageData(0, 0, 1, 1).data;
      return new THREE.Color().setRGB(
        data[0] / 255,
        data[1] / 255,
        data[2] / 255,
        THREE.SRGBColorSpace
      );
    }
  } catch {
    // Fallback below
  }
  return new THREE.Color().setRGB(
    fallbackRgb[0] / 255,
    fallbackRgb[1] / 255,
    fallbackRgb[2] / 255,
    THREE.SRGBColorSpace
  );
}

export interface ProjectedPinPosition {
  id: string;
  anchorX: number;
  anchorY: number;
  visible: boolean;
}

export interface HoverTelemetry {
  departmentName: string;
  poleId: string | null;
  statusText: string;
  x: number;
  y: number;
}

export interface Peru3DEngineCallbacks {
  onSelectPole: (poleId: string) => void;
  onHoverChange: (info: HoverTelemetry | null) => void;
  onProjectPins: (pins: ProjectedPinPosition[]) => void;
}

export interface Peru3DEngineController {
  setSelectedPole: (poleId: string) => void;
  setHoveredPole: (poleId: string | null) => void;
  resetCamera: () => void;
  dispose: () => void;
}

/**
 * Frameless Vertical White 3D Porcelain Relief Engine of Peru (25 real INEI departments):
 * - Transparent canvas (`alpha: true`) sitting directly on the white page background
 * - Upright vertical orientation (+Y North, +X East, +Z 3D volumetric relief forward)
 * - Clean sculpted white top caps + cool architectural silver-stone 3D beveled walls + cast silhouette shadow
 * - Smooth circulating city-to-city location pulses along 3D parabolic corridors
 */
export function mountPeru3DEngine(
  container: HTMLElement,
  initialPoleId: string,
  callbacks: Peru3DEngineCallbacks
): Peru3DEngineController | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = reducedMotionQuery.matches;
  const onReducedMotionChange = (ev: MediaQueryListEvent) => {
    reducedMotion = ev.matches;
  };
  reducedMotionQuery.addEventListener("change", onReducedMotionChange);

  const applyDpr = () => {
    const isPhone = window.innerWidth < 768;
    renderer.setPixelRatio(isPhone ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
  };
  applyDpr();
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.display = "block";
  renderer.domElement.style.touchAction = "pan-y";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  // Brand tokens resolved directly from CSS
  const colWhite = resolveCssVarToThreeColor(container, "--background", [255, 255, 255]);
  const colMuted = resolveCssVarToThreeColor(container, "--muted", [248, 250, 252]);
  const colBorder = resolveCssVarToThreeColor(container, "--border", [218, 226, 236]);
  const colMutedFg = resolveCssVarToThreeColor(
    container,
    "--muted-foreground",
    [100, 116, 139]
  );
  const colNavy = resolveCssVarToThreeColor(container, "--foreground", [17, 31, 45]);
  const colPrimary = resolveCssVarToThreeColor(container, "--primary", [245, 158, 11]);
  const colEnergy = resolveCssVarToThreeColor(
    container,
    "--accent-energy",
    [234, 88, 12]
  );

  // Clean White Porcelain 3D palette (white front faces, cool architectural stone 3D side walls)
  const colCapWhite = colWhite.clone();
  const colCapActiveWhite = colWhite.clone().lerp(colPrimary, 0.07);
  const colCapSelectedWhite = colWhite.clone().lerp(colPrimary, 0.16);

  const colSideStone = colBorder.clone().lerp(colMutedFg, 0.36);
  const colSideActive = colBorder.clone().lerp(colPrimary, 0.42);
  const colSideSelected = colPrimary.clone().lerp(colEnergy, 0.35);

  const colContourLine = colBorder.clone().lerp(colMutedFg, 0.28);
  const colContourActive = colPrimary.clone().lerp(colEnergy, 0.35);

  // Crisp studio lighting tuned so white front caps stay pure white (#FFFFFF)
  // while 3D beveled side walls shade cleanly into dimensional architectural stone
  const ambientLight = new THREE.AmbientLight(colWhite, 2.15);
  scene.add(ambientLight);

  const frontKeyLight = new THREE.DirectionalLight(colWhite, 1.15);
  frontKeyLight.position.set(-4.5, 5.5, 9.5);
  scene.add(frontKeyLight);

  const sideRimLight = new THREE.DirectionalLight(colMuted, 0.45);
  sideRimLight.position.set(6, -5, 2.5);
  scene.add(sideRimLight);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // Master upright map group so subtle 3D rotation pivots cleanly around Peru's center
  const peruRoot = new THREE.Group();
  scene.add(peruRoot);

  // =========================================================================
  // 1. ARCHITECTURAL SILHOUETTE DROP SHADOW ON WHITE PAGE + 25 WHITE 3D REGIONS
  // =========================================================================
  interface DepartmentRecord {
    name: string;
    tier: "hq" | "corridor" | "transit";
    baseDepth: number;
    group: THREE.Group;
    mesh: THREE.Mesh;
    topMat: THREE.MeshLambertMaterial;
    sideMat: THREE.MeshLambertMaterial;
    edgeMat: THREE.LineBasicMaterial;
    currentLift: number;
    targetLift: number;
  }

  const departmentRecords = new Map<string, DepartmentRecord>();
  const interactiveMeshes: THREE.Object3D[] = [];

  const shadowMat = track(
    new THREE.MeshBasicMaterial({
      color: colNavy,
      transparent: true,
      opacity: 0.085,
      depthWrite: false,
    })
  );
  const shadowSoftMat = track(
    new THREE.MeshBasicMaterial({
      color: colNavy,
      transparent: true,
      opacity: 0.045,
      depthWrite: false,
    })
  );

  for (const dept of PERU_DEPARTMENTS_GEO) {
    const shapes: THREE.Shape[] = [];
    for (const poly of dept.polygons) {
      const outer = poly[0];
      if (!outer || outer.length < 4) continue;
      const vecs: THREE.Vector2[] = [];
      for (let i = 0; i < outer.length - 1; i++) {
        const [sx, sy] = projectLonLatToXY(outer[i][0], outer[i][1]);
        const prev = vecs[vecs.length - 1];
        if (!prev || Math.hypot(sx - prev.x, sy - prev.y) > 0.0005) {
          vecs.push(new THREE.Vector2(sx, sy));
        }
      }
      if (vecs.length >= 3) {
        shapes.push(new THREE.Shape(vecs));
      }
    }
    if (shapes.length === 0) continue;

    // Authentic Peru-shaped two-layer soft cast shadow behind the 3D white maquette
    const flatShadowGeo = track(new THREE.ShapeGeometry(shapes, 2));
    const shadowInner = new THREE.Mesh(flatShadowGeo, shadowMat);
    shadowInner.position.set(0.18, -0.2, -0.04);
    peruRoot.add(shadowInner);

    const shadowOuter = new THREE.Mesh(flatShadowGeo, shadowSoftMat);
    shadowOuter.position.set(0.32, -0.34, -0.07);
    peruRoot.add(shadowOuter);

    const tier: "hq" | "corridor" | "transit" = HQ_DEPARTMENTS.has(dept.name)
      ? "hq"
      : CORRIDOR_DEPARTMENTS.has(dept.name)
        ? "corridor"
        : "transit";

    // Stepped 3D architectural relief heights while keeping the entire map white
    const baseDepth = tier === "hq" ? 0.44 : tier === "corridor" ? 0.34 : 0.24;

    const geo = track(
      new THREE.ExtrudeGeometry(shapes, {
        depth: baseDepth,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.018,
        bevelSegments: 2,
        curveSegments: 2,
      })
    );

    const topMat = track(
      new THREE.MeshLambertMaterial({
        color: tier === "transit" ? colCapWhite : colCapActiveWhite,
      })
    );

    const sideMat = track(
      new THREE.MeshLambertMaterial({
        color: tier === "transit" ? colSideStone : colSideActive,
      })
    );

    const mesh = new THREE.Mesh(geo, [topMat, sideMat]);
    mesh.userData = { kind: "department", departmentName: dept.name };

    const edgeMat = track(
      new THREE.LineBasicMaterial({
        color: colContourLine,
        transparent: true,
        opacity: 0.85,
      })
    );

    const deptGroup = new THREE.Group();
    deptGroup.add(mesh);

    const topZ = baseDepth + 0.027;
    for (const poly of dept.polygons) {
      const outer = poly[0];
      if (!outer || outer.length < 4) continue;
      const contourPts: THREE.Vector3[] = [];
      for (let i = 0; i < outer.length; i++) {
        const [wx, wy] = projectLonLatToXY(outer[i][0], outer[i][1]);
        contourPts.push(new THREE.Vector3(wx, wy, topZ));
      }
      const contourGeo = track(new THREE.BufferGeometry().setFromPoints(contourPts));
      deptGroup.add(new THREE.Line(contourGeo, edgeMat));
    }

    peruRoot.add(deptGroup);
    interactiveMeshes.push(mesh);

    departmentRecords.set(dept.name, {
      name: dept.name,
      tier,
      baseDepth,
      group: deptGroup,
      mesh,
      topMat,
      sideMat,
      edgeMat,
      currentLift: 0,
      targetLift: 0,
    });
  }

  // =========================================================================
  // 2. 9 CLEAN 3D LOCATION MARKERS PROTRUDING FORWARD IN +Z
  // =========================================================================
  interface BeaconRecord {
    pole: Pole3DDefinition;
    root: THREE.Group;
    x: number;
    y: number;
    baseZ: number;
    stemLength: number;
    pulseMat: THREE.MeshBasicMaterial;
    pulseMesh: THREE.Mesh;
    headMat: THREE.MeshBasicMaterial;
    crownWorldPos: THREE.Vector3;
  }

  const beaconRecords = new Map<string, BeaconRecord>();
  const sharedStemGeo = track(new THREE.CylinderGeometry(0.02, 0.02, 1, 12));
  sharedStemGeo.rotateX(Math.PI / 2); // Align cylinder along +Z axis
  const sharedPinHeadGeo = track(new THREE.SphereGeometry(0.088, 18, 18));
  const sharedHqHeadGeo = track(new THREE.SphereGeometry(0.12, 20, 20));
  const sharedHqCoreGeo = track(new THREE.SphereGeometry(0.055, 14, 14));
  const sharedBaseRingGeo = track(new THREE.RingGeometry(0.06, 0.135, 24));
  const sharedPulseRingGeo = track(new THREE.RingGeometry(0.13, 0.2, 28));
  const sharedHitGeo = track(new THREE.SphereGeometry(0.32, 10, 10));
  const sharedHitMat = track(
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );

  for (const pole of POLES_3D) {
    const [px, py] = projectLonLatToXY(pole.lon, pole.lat);
    const deptRec = departmentRecords.get(pole.department);
    const baseZ = (deptRec?.baseDepth ?? 0.34) + 0.03;
    const stemLength = pole.isHeadquarters ? 0.34 : 0.22;

    const root = new THREE.Group();
    root.position.set(px, py, baseZ);
    peruRoot.add(root);

    // Base ring flush on the white department cap
    const baseRingMat = track(
      new THREE.MeshBasicMaterial({
        color: pole.isHeadquarters ? colNavy : colEnergy,
        side: THREE.DoubleSide,
      })
    );
    const baseRing = new THREE.Mesh(sharedBaseRingGeo, baseRingMat);
    baseRing.position.z = 0.005;
    root.add(baseRing);

    // Expanding radar pulse ring
    const pulseMat = track(
      new THREE.MeshBasicMaterial({
        color: pole.isHeadquarters ? colPrimary : colEnergy,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
      })
    );
    const pulseMesh = new THREE.Mesh(sharedPulseRingGeo, pulseMat);
    pulseMesh.position.z = 0.008;
    root.add(pulseMesh);

    // 3D pin stem protruding forward along +Z
    const stemMat = track(
      new THREE.MeshBasicMaterial({
        color: pole.isHeadquarters ? colNavy : colEnergy,
      })
    );
    const stem = new THREE.Mesh(sharedStemGeo, stemMat);
    stem.scale.z = stemLength;
    stem.position.z = stemLength / 2;
    root.add(stem);

    // Crisp 3D sphere crown
    const headMat = track(
      new THREE.MeshBasicMaterial({
        color: pole.isHeadquarters ? colNavy : colEnergy,
      })
    );
    const head = new THREE.Mesh(
      pole.isHeadquarters ? sharedHqHeadGeo : sharedPinHeadGeo,
      headMat
    );
    head.position.z = stemLength;
    root.add(head);

    if (pole.isHeadquarters) {
      const hqCoreMat = track(new THREE.MeshBasicMaterial({ color: colPrimary }));
      const hqCore = new THREE.Mesh(sharedHqCoreGeo, hqCoreMat);
      hqCore.position.z = stemLength + 0.075;
      root.add(hqCore);
    }

    const hitMesh = new THREE.Mesh(sharedHitGeo, sharedHitMat);
    hitMesh.position.z = stemLength * 0.6;
    hitMesh.userData = {
      kind: "pole",
      poleId: pole.id,
      departmentName: pole.department,
    };
    root.add(hitMesh);
    interactiveMeshes.push(hitMesh);

    beaconRecords.set(pole.id, {
      pole,
      root,
      x: px,
      y: py,
      baseZ,
      stemLength,
      pulseMat,
      pulseMesh,
      headMat,
      crownWorldPos: new THREE.Vector3(),
    });
  }

  // =========================================================================
  // 3. 3D CITY-TO-CITY ARCHED CORRIDORS & CIRCULATING LOCATION PULSES
  // =========================================================================
  interface CirculatingNode {
    group: THREE.Group;
    offset: number;
    reverse: boolean;
    speed: number;
  }

  interface RouteRecord {
    spec: RouteArcSpec;
    curve: THREE.QuadraticBezierCurve3;
    mat: THREE.MeshBasicMaterial;
    nodes: CirculatingNode[];
    coreMat: THREE.MeshBasicMaterial;
    haloMat: THREE.MeshBasicMaterial;
    isHighlighted: boolean;
  }

  const routeRecords: RouteRecord[] = [];
  const sharedNodeCoreGeo = track(new THREE.SphereGeometry(0.062, 16, 16));
  const sharedNodeHaloGeo = track(new THREE.RingGeometry(0.075, 0.125, 20));

  for (let rIdx = 0; rIdx < ROUTE_ARCS.length; rIdx++) {
    const spec = ROUTE_ARCS[rIdx];
    const fromB = beaconRecords.get(spec.from);
    const toB = beaconRecords.get(spec.to);
    if (!fromB || !toB) continue;

    const start = new THREE.Vector3(fromB.x, fromB.y, fromB.baseZ + 0.08);
    const end = new THREE.Vector3(toB.x, toB.y, toB.baseZ + 0.08);
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    mid.z = Math.max(start.z, end.z) + spec.apexZ;

    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const tubeGeo = track(new THREE.TubeGeometry(curve, 44, 0.02, 8, false));
    const mat = track(
      new THREE.MeshBasicMaterial({
        color: colPrimary,
        transparent: true,
        opacity: 0.45,
      })
    );
    const tubeMesh = new THREE.Mesh(tubeGeo, mat);
    peruRoot.add(tubeMesh);

    const coreMat = track(
      new THREE.MeshBasicMaterial({
        color: colEnergy,
      })
    );
    const haloMat = track(
      new THREE.MeshBasicMaterial({
        color: colPrimary,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
      })
    );

    const makeNode = (
      offset: number,
      reverse: boolean,
      speed: number
    ): CirculatingNode => {
      const g = new THREE.Group();
      const core = new THREE.Mesh(sharedNodeCoreGeo, coreMat);
      const halo = new THREE.Mesh(sharedNodeHaloGeo, haloMat);
      g.add(core);
      g.add(halo);
      peruRoot.add(g);
      return { group: g, offset, reverse, speed };
    };

    const nodes: CirculatingNode[] = [
      makeNode((rIdx * 0.21) % 1, false, 0.26),
    ];
    if (spec.bidirectional) {
      nodes.push(makeNode((rIdx * 0.21 + 0.52) % 1, true, 0.24));
    }

    routeRecords.push({
      spec,
      curve,
      mat,
      nodes,
      coreMat,
      haloMat,
      isHighlighted: false,
    });
  }

  // =========================================================================
  // 4. VERTICAL 3D PERSPECTIVE POSE (Upright Peru + Gentle Interactive 3D Tilt)
  // =========================================================================
  const DEFAULT_ROT = {
    rotX: -0.21, // Slight upward 3D relief tilt (~12 deg) so coastal & southern 3D walls shine
    rotY: 0.22,  // Slight 3D turn (~12.5 deg) so Pacific coastline extruded thickness stands out
  };

  let rotXNow = DEFAULT_ROT.rotX;
  let rotYNow = DEFAULT_ROT.rotY;
  let rotXGoal = DEFAULT_ROT.rotX;
  let rotYGoal = DEFAULT_ROT.rotY;

  // Frame camera straight in front of upright vertical Peru filling the enlarged stage cleanly
  camera.position.set(0.08, -0.06, 17.8);
  camera.lookAt(0.08, -0.06, 0);

  // =========================================================================
  // 5. SELECTION & HOVER STATE SYNCHRONIZATION
  // =========================================================================
  let selectedPoleId = initialPoleId;
  let hoveredDepartment: string | null = null;
  let externalHoveredPoleId: string | null = null;

  const syncMaterialsAndTargets = () => {
    const focusId = externalHoveredPoleId ?? selectedPoleId;
    const activePole = POLES_3D.find((p) => p.id === focusId) ?? POLES_3D[2];
    const activeDeptName = activePole.department;

    for (const [, rec] of departmentRecords) {
      const isSelected = rec.name === activeDeptName;
      const isHovered = rec.name === hoveredDepartment;

      rec.targetLift = isSelected ? 0.18 : isHovered ? 0.09 : 0;

      if (isSelected) {
        rec.topMat.color.copy(colCapSelectedWhite);
        rec.sideMat.color.copy(colSideSelected);
        rec.edgeMat.color.copy(colContourActive);
        rec.edgeMat.opacity = 1;
      } else if (isHovered) {
        rec.topMat.color.copy(colCapActiveWhite);
        rec.sideMat.color.copy(colSideActive);
        rec.edgeMat.color.copy(colContourActive);
        rec.edgeMat.opacity = 0.9;
      } else {
        rec.topMat.color.copy(
          rec.tier === "transit" ? colCapWhite : colCapActiveWhite
        );
        rec.sideMat.color.copy(
          rec.tier === "transit" ? colSideStone : colSideActive
        );
        rec.edgeMat.color.copy(colContourLine);
        rec.edgeMat.opacity = 0.85;
      }
    }

    for (const [id, b] of beaconRecords) {
      const isActive = id === focusId;
      b.headMat.color.copy(
        isActive ? colEnergy : b.pole.isHeadquarters ? colNavy : colEnergy
      );
    }

    for (const r of routeRecords) {
      const connected =
        r.spec.from === focusId ||
        r.spec.to === focusId ||
        (focusId === "tacna" &&
          (r.spec.id === "r-aqp-mollendo" || r.spec.id === "r-mollendo-ilo")) ||
        (focusId === "ilo" && r.spec.id === "r-aqp-mollendo");

      r.isHighlighted = connected;
      r.mat.color.copy(connected ? colEnergy : colPrimary);
      r.mat.opacity = connected ? 0.92 : 0.42;
      r.coreMat.color.copy(connected ? colEnergy : colPrimary);
      r.haloMat.opacity = connected ? 0.72 : 0.4;
      for (const n of r.nodes) {
        n.group.scale.setScalar(connected ? 1.18 : 0.86);
      }
    }
  };

  syncMaterialsAndTargets();

  // =========================================================================
  // 6. GENTLE VERTICAL-SAFE 3D DRAG TILT, PARALLAX & RAYCASTING
  // =========================================================================
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  let isDragging = false;
  let dragDownX = 0;
  let dragDownY = 0;
  let prevX = 0;
  let prevY = 0;
  let movedDistance = 0;

  const updateRayHover = (clientX: number, clientY: number) => {
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    if (hits.length === 0) return null;

    const poleHit = hits.find((h) => h.object.userData?.kind === "pole");
    const chosen = poleHit ?? hits[0];
    return {
      userData: chosen.object.userData as {
        kind: "pole" | "department";
        poleId?: string;
        departmentName: string;
      },
      localX: clientX - rect.left,
      localY: clientY - rect.top,
    };
  };

  const onPointerDown = (e: PointerEvent) => {
    isDragging = true;
    dragDownX = prevX = e.clientX;
    dragDownY = prevY = e.clientY;
    movedDistance = 0;
    renderer.domElement.setPointerCapture(e.pointerId);
    renderer.domElement.style.cursor = "grabbing";
  };

  const onPointerMove = (e: PointerEvent) => {
    const rect = renderer.domElement.getBoundingClientRect();
    if (isDragging) {
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      movedDistance = Math.hypot(e.clientX - dragDownX, e.clientY - dragDownY);

      // Clamp rotation so Peru ALWAYS stays vertical and dignified while showing rich 3D depth
      rotYGoal = THREE.MathUtils.clamp(rotYGoal + dx * 0.006, -0.46, 0.52);
      rotXGoal = THREE.MathUtils.clamp(rotXGoal + dy * 0.005, -0.48, 0.24);
      return;
    }

    // Subtle pointer 3D parallax feel around current angle
    if (rect.width > 0 && rect.height > 0 && !reducedMotion) {
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      rotYGoal = DEFAULT_ROT.rotY + nx * 0.08;
      rotXGoal = DEFAULT_ROT.rotX + ny * 0.06;
    }

    const hit = updateRayHover(e.clientX, e.clientY);
    if (!hit) {
      if (hoveredDepartment !== null) {
        hoveredDepartment = null;
        syncMaterialsAndTargets();
      }
      renderer.domElement.style.cursor = "grab";
      callbacks.onHoverChange(null);
      return;
    }

    const deptName = hit.userData.departmentName;
    const mappedPoleId =
      hit.userData.poleId ?? DEPT_TO_DEFAULT_POLE[deptName] ?? null;

    if (hoveredDepartment !== deptName) {
      hoveredDepartment = deptName;
      syncMaterialsAndTargets();
    }

    renderer.domElement.style.cursor = mappedPoleId ? "pointer" : "grab";
    const statusText = HQ_DEPARTMENTS.has(deptName)
      ? "Sede propia TAGROUP"
      : CORRIDOR_DEPARTMENTS.has(deptName)
        ? "Polo operativo activo"
        : "Región de tránsito nacional";

    callbacks.onHoverChange({
      departmentName: deptName,
      poleId: mappedPoleId,
      statusText,
      x: hit.localX,
      y: hit.localY,
    });
  };

  const onPointerUp = (e: PointerEvent) => {
    if (!isDragging) return;
    isDragging = false;
    if (renderer.domElement.hasPointerCapture(e.pointerId)) {
      renderer.domElement.releasePointerCapture(e.pointerId);
    }
    renderer.domElement.style.cursor = "grab";

    if (movedDistance < 6) {
      const hit = updateRayHover(e.clientX, e.clientY);
      if (hit) {
        const targetPoleId =
          hit.userData.poleId ??
          DEPT_TO_DEFAULT_POLE[hit.userData.departmentName];
        if (targetPoleId) {
          callbacks.onSelectPole(targetPoleId);
        }
      }
    }
  };

  const onPointerLeave = () => {
    if (!isDragging) {
      hoveredDepartment = null;
      rotXGoal = DEFAULT_ROT.rotX;
      rotYGoal = DEFAULT_ROT.rotY;
      syncMaterialsAndTargets();
      callbacks.onHoverChange(null);
    }
  };

  renderer.domElement.style.cursor = "grab";
  renderer.domElement.addEventListener("pointerdown", onPointerDown);
  renderer.domElement.addEventListener("pointermove", onPointerMove);
  renderer.domElement.addEventListener("pointerup", onPointerUp);
  renderer.domElement.addEventListener("pointercancel", onPointerUp);
  renderer.domElement.addEventListener("pointerleave", onPointerLeave);

  // Project 9 3D pin crowns to 2D canvas pixel coordinates
  const tempVec = new THREE.Vector3();
  const computeProjectedPins = (width: number, height: number): ProjectedPinPosition[] => {
    peruRoot.updateMatrixWorld(true);
    camera.updateMatrixWorld();
    const out: ProjectedPinPosition[] = [];
    for (const pole of POLES_3D) {
      const b = beaconRecords.get(pole.id);
      if (!b) continue;
      tempVec.set(0, 0, b.stemLength);
      b.root.localToWorld(tempVec);
      tempVec.project(camera);
      const ax = (tempVec.x + 1) * 0.5 * width;
      const ay = (-tempVec.y + 1) * 0.5 * height;
      out.push({
        id: pole.id,
        anchorX: ax,
        anchorY: ay,
        visible:
          tempVec.z > -1 &&
          tempVec.z < 1 &&
          ax >= 12 &&
          ax <= width - 12 &&
          ay >= 12 &&
          ay <= height - 12,
      });
    }
    return out;
  };

  // =========================================================================
  // 7. RESIZE, VISIBILITY SLEEP & 60FPS CIRCULATING ROUTE LOOP
  // =========================================================================
  let viewWidth = container.clientWidth || 640;
  let viewHeight = container.clientHeight || 620;

  const handleResize = () => {
    viewWidth = container.clientWidth || 640;
    viewHeight = container.clientHeight || 620;
    applyDpr();
    camera.aspect = viewWidth / Math.max(1, viewHeight);
    // Adjust camera distance gently on narrow viewports so all of vertical Peru fills the stage
    const fitZ = camera.aspect < 0.72 ? 19.6 : camera.aspect < 0.85 ? 18.4 : 17.8;
    camera.position.set(0.08, -0.06, fitZ);
    camera.lookAt(0.08, -0.06, 0);
    camera.updateProjectionMatrix();
    renderer.setSize(viewWidth, viewHeight, false);
    callbacks.onProjectPins(computeProjectedPins(viewWidth, viewHeight));
  };

  const resizeObserver = new ResizeObserver(handleResize);
  resizeObserver.observe(container);
  handleResize();

  let isInViewport = true;
  let rafId = 0;
  let lastTime = performance.now();
  let elapsed = 0;

  const tick = (nowTime: number) => {
    if (!isInViewport || document.hidden) {
      rafId = 0;
      return;
    }

    const dt = Math.min(0.05, (nowTime - lastTime) / 1000);
    lastTime = nowTime;
    if (!reducedMotion) {
      elapsed += dt;
    }

    // Smoothly damp 3D upright rotation
    rotXNow = reducedMotion
      ? rotXGoal
      : THREE.MathUtils.damp(rotXNow, rotXGoal, 6, dt);
    rotYNow = reducedMotion
      ? rotYGoal
      : THREE.MathUtils.damp(rotYNow, rotYGoal, 6, dt);
    peruRoot.rotation.set(rotXNow, rotYNow, 0);

    // Smoothly damp 3D department Z-lift forward
    for (const [, rec] of departmentRecords) {
      rec.currentLift = reducedMotion
        ? rec.targetLift
        : THREE.MathUtils.damp(rec.currentLift, rec.targetLift, 8.5, dt);
      rec.group.position.z = rec.currentLift;
    }

    const focusId = externalHoveredPoleId ?? selectedPoleId;
    for (const [id, b] of beaconRecords) {
      const deptLift = departmentRecords.get(b.pole.department)?.currentLift ?? 0;
      b.root.position.z = b.baseZ + deptLift;

      const isActive = id === focusId;
      if (reducedMotion) {
        b.pulseMesh.scale.setScalar(isActive ? 1.45 : 1);
        b.pulseMat.opacity = isActive ? 0.65 : 0.25;
      } else {
        const speed = isActive ? 1.45 : 0.85;
        const phase = (elapsed * speed + (b.pole.isHeadquarters ? 0 : 0.45)) % 1;
        b.pulseMesh.scale.setScalar(1 + phase * (isActive ? 1.85 : 1.15));
        b.pulseMat.opacity = (1 - phase) * (isActive ? 0.85 : 0.42);
      }
    }

    // Circulate location nodes smoothly from city to city along 3D curves
    for (const r of routeRecords) {
      for (const node of r.nodes) {
        const speedBoost = r.isHighlighted ? 1.45 : 1;
        const rawT = reducedMotion
          ? node.offset
          : (elapsed * node.speed * speedBoost + node.offset) % 1;
        const t = node.reverse ? 1 - rawT : rawT;
        r.curve.getPointAt(t, node.group.position);
      }
    }

    renderer.render(scene, camera);
    callbacks.onProjectPins(computeProjectedPins(viewWidth, viewHeight));
    rafId = window.requestAnimationFrame(tick);
  };

  const ensureRunning = () => {
    if (rafId === 0 && isInViewport && !document.hidden) {
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }
  };

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      isInViewport = entries[0]?.isIntersecting ?? true;
      if (isInViewport) ensureRunning();
    },
    { threshold: 0.05 }
  );
  intersectionObserver.observe(container);

  const onVisibilityChange = () => {
    if (!document.hidden) ensureRunning();
  };
  document.addEventListener("visibilitychange", onVisibilityChange);
  ensureRunning();

  return {
    setSelectedPole(poleId: string) {
      selectedPoleId = poleId;
      syncMaterialsAndTargets();
      ensureRunning();
    },
    setHoveredPole(poleId: string | null) {
      externalHoveredPoleId = poleId;
      syncMaterialsAndTargets();
      ensureRunning();
    },
    resetCamera() {
      rotXGoal = DEFAULT_ROT.rotX;
      rotYGoal = DEFAULT_ROT.rotY;
      ensureRunning();
    },
    dispose() {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      reducedMotionQuery.removeEventListener("change", onReducedMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointercancel", onPointerUp);
      renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
      for (const d of disposables) d.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
