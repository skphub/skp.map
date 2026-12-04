import * as THREE from 'three';
import {
  BUILDINGS,
  ROAD_EDGES,
  ROAD_NODES,
  SKP_BOUNDARY_POLYGON,
  ZONES,
} from '../data/skpData';
import { ZoneId } from '../types/map';
import { ProceduralTextureSet } from './textures';

export interface EnvironmentBuildResult {
  group: THREE.Group;
  roadGroup: THREE.Group;
  boundaryGroup: THREE.Group;
  zoneGroups: Map<ZoneId, THREE.Group>;
  lampBulbMat: THREE.MeshStandardMaterial;
  streetLights: THREE.PointLight[];
  satelliteGroup: THREE.Group;
  starPoints: THREE.Points;
}

function createRoadRibbon(
  points: [number, number][],
  width: number,
  yOffset: number,
  material: THREE.Material,
): THREE.Mesh {
  const curvePts = points.map(([x, z]) => new THREE.Vector3(x, yOffset, z));
  // Subdivide smoothly for curves when >2 points
  let finalPts = curvePts;
  if (curvePts.length >= 3) {
    const curve = new THREE.CatmullRomCurve3(curvePts, false, 'catmullrom', 0.35);
    finalPts = curve.getPoints(curvePts.length * 10);
  }

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const halfW = width / 2;
  let accumLen = 0;

  for (let i = 0; i < finalPts.length; i++) {
    const curr = finalPts[i];
    if (i > 0) accumLen += curr.distanceTo(finalPts[i - 1]);

    const prev = finalPts[Math.max(0, i - 1)];
    const next = finalPts[Math.min(finalPts.length - 1, i + 1)];
    const tx = next.x - prev.x;
    const tz = next.z - prev.z;
    const len = Math.hypot(tx, tz) || 1;
    // Perpendicular vector in XZ
    const nx = -tz / len;
    const nz = tx / len;

    positions.push(curr.x - nx * halfW, yOffset, curr.z - nz * halfW);
    positions.push(curr.x + nx * halfW, yOffset, curr.z + nz * halfW);

    const vCoord = accumLen / (width * 2.2);
    uvs.push(0, vCoord, 1, vCoord);

    if (i < finalPts.length - 1) {
      const base = i * 2;
      indices.push(base, base + 1, base + 2);
      indices.push(base + 1, base + 3, base + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const mesh = new THREE.Mesh(geo, material);
  mesh.receiveShadow = true;
  mesh.castShadow = false;
  return mesh;
}

function isNearRoadOrBuilding(x: number, z: number): boolean {
  for (const b of BUILDINGS) {
    const dx = x - b.position[0];
    const dz = z - b.position[1];
    if (dx * dx + dz * dz < 14 * 14) return true;
  }
  for (const node of Object.values(ROAD_NODES)) {
    const dx = x - node.position[0];
    const dz = z - node.position[1];
    if (dx * dx + dz * dz < 5.5 * 5.5) return true;
  }
  // Keep roundabout & ponds clear
  if (Math.hypot(x + 22, z + 56) < 11) return true;
  if (x > -46 && x < -20 && z > 32 && z < 50) return true;
  // Keep NAIT turquoise pool clear
  if (x > -2 && x < 24 && z > 30 && z < 46) return true;
  return false;
}

export function buildSkpEnvironment(textures: ProceduralTextureSet): EnvironmentBuildResult {
  const group = new THREE.Group();

  // 1. Extended Ground Terrain (no floating box in empty void)
  const groundMat = new THREE.MeshStandardMaterial({
    map: textures.terrainColor,
    roughness: 0.92,
    metalness: 0.0,
  });
  const groundPlane = new THREE.Mesh(new THREE.PlaneGeometry(520, 520), groundMat);
  groundPlane.rotation.x = -Math.PI / 2;
  groundPlane.position.y = 0;
  groundPlane.receiveShadow = true;
  group.add(groundPlane);

  // Subtle exterior Sukhumvit Road along far South (+Z ≈ 84) matching Image 2
  const sukhumvitMat = new THREE.MeshStandardMaterial({
    map: textures.asphaltRoad,
    roughness: 0.72,
    metalness: 0.05,
  });
  const sukhumvit = createRoadRibbon(
    [
      [-150, 86],
      [0, 85],
      [150, 84],
    ],
    7.2,
    0.04,
    sukhumvitMat,
  );
  group.add(sukhumvit);

  // 2. Internal Road Network (Group toggleable)
  const roadGroup = new THREE.Group();
  const roadMat = new THREE.MeshStandardMaterial({
    map: textures.asphaltRoad,
    roughness: 0.7,
    metalness: 0.05,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const curbMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.8 });

  for (const edge of ROAD_EDGES) {
    if (!edge.verified) continue; // Do not draw unverified road pavement
    const pts: [number, number][] = [
      ROAD_NODES[edge.from].position,
      ...(edge.waypoints ?? []),
      ROAD_NODES[edge.to].position,
    ];
    const width = edge.category === 'entrance' || edge.category === 'main' ? 3.4 : 2.7;
    const curb = createRoadRibbon(pts, width + 0.55, 0.04, curbMat);
    const road = createRoadRibbon(pts, width, 0.08, roadMat);
    roadGroup.add(curb);
    roadGroup.add(road);
  }

  // Western perimeter tree-lined road (outside/along west edge) & North perimeter road from Image 1/3
  roadGroup.add(
    createRoadRibbon(
      [
        [-62, -78],
        [-12, -88],
        [24, -71],
        [68, -48],
      ],
      2.6,
      0.06,
      roadMat,
    ),
  );
  roadGroup.add(
    createRoadRibbon(
      [
        [-62, -78],
        [-64, -44],
        [-75, 8],
        [-90, 62],
        [-88, 78],
      ],
      2.6,
      0.06,
      roadMat,
    ),
  );

  // Main Roundabout (วงเวียนด้านหน้า) at (-22, -56)
  const rbGroup = new THREE.Group();
  rbGroup.position.set(-22, 0, -56);
  const rbOuter = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 8.4, 0.14, 36), curbMat);
  rbOuter.position.y = 0.07;
  rbOuter.receiveShadow = true;
  rbGroup.add(rbOuter);

  const rbAsphalt = new THREE.Mesh(
    new THREE.RingGeometry(4.3, 7.8, 36),
    new THREE.MeshStandardMaterial({ color: 0x424957, roughness: 0.72 }),
  );
  rbAsphalt.rotation.x = -Math.PI / 2;
  rbAsphalt.position.y = 0.16;
  rbAsphalt.receiveShadow = true;
  rbGroup.add(rbAsphalt);

  const rbCenterGrass = new THREE.Mesh(
    new THREE.CylinderGeometry(4.1, 4.2, 0.28, 32),
    new THREE.MeshStandardMaterial({ color: 0x45ad43, roughness: 0.85 }),
  );
  rbCenterGrass.position.y = 0.18;
  rbCenterGrass.receiveShadow = true;
  rbGroup.add(rbCenterGrass);

  const rbFountainBasin = new THREE.Mesh(
    new THREE.CylinderGeometry(2.1, 2.2, 0.42, 24),
    new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.2, metalness: 0.1 }),
  );
  rbFountainBasin.position.y = 0.25;
  rbGroup.add(rbFountainBasin);

  const rbSpire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.75, 1.3, 16),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 }),
  );
  rbSpire.position.y = 0.8;
  rbSpire.castShadow = true;
  rbGroup.add(rbSpire);
  roadGroup.add(rbGroup);

  // Semicircular Parking Loop SW of Building 4 (SI)
  const loop4 = createRoadRibbon(
    [
      [25, -24],
      [27, -14],
      [34, -10],
      [42, -13],
      [45, -20],
    ],
    2.8,
    0.08,
    roadMat,
  );
  roadGroup.add(loop4);

  // Sweeping Forecourt Driveway West of Building 10 (Space Centarium)
  const loop10 = createRoadRibbon(
    [
      [1, 14],
      [16, 16],
      [27, 25],
      [29, 38],
      [27, 50],
    ],
    3.2,
    0.09,
    roadMat,
  );
  roadGroup.add(loop10);

  group.add(roadGroup);

  // 3. Distinctive Campus Landmarks from Aerial Orthophoto (Image 1 & 3)
  const landmarkMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.75 });

  // 3a. Geometric Criss-Cross Lawn Plaza NW of Building 1 (-38, -46)
  const geoPlaza = new THREE.Group();
  geoPlaza.position.set(-39, 0.06, -45);
  geoPlaza.rotation.y = -0.22;
  const plazaBase = new THREE.Mesh(
    new THREE.BoxGeometry(13, 0.1, 12),
    new THREE.MeshStandardMaterial({ color: 0x62b94e, roughness: 0.88 }),
  );
  plazaBase.receiveShadow = true;
  geoPlaza.add(plazaBase);
  const cross1 = new THREE.Mesh(new THREE.BoxGeometry(14, 0.14, 0.7), landmarkMat);
  cross1.rotation.y = 0.7;
  geoPlaza.add(cross1);
  const cross2 = new THREE.Mesh(new THREE.BoxGeometry(14, 0.14, 0.7), landmarkMat);
  cross2.rotation.y = -0.7;
  geoPlaza.add(cross2);
  group.add(geoPlaza);

  // 3b. 3-Column Solar Parking Carports West of Building 1 (-42, -25)
  const carportGroup = new THREE.Group();
  carportGroup.position.set(-42, 0, -25);
  carportGroup.rotation.y = -0.22;
  const carportAsphalt = new THREE.Mesh(
    new THREE.BoxGeometry(13, 0.08, 12),
    new THREE.MeshStandardMaterial({ color: 0x525a69, roughness: 0.8 }),
  );
  carportAsphalt.position.y = 0.04;
  carportAsphalt.receiveShadow = true;
  carportGroup.add(carportAsphalt);

  const carportRoofMat = new THREE.MeshStandardMaterial({
    map: textures.solarPanel,
    roughness: 0.3,
    metalness: 0.4,
  });
  for (let col = -1; col <= 1; col++) {
    const shed = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.18, 9.6), carportRoofMat);
    shed.position.set(col * 3.8, 2.2, 0);
    shed.castShadow = true;
    carportGroup.add(shed);
    for (let p = -3.6; p <= 3.6; p += 3.6) {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.12, 2.2, 8),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8 }),
      );
      post.position.set(col * 3.8, 1.1, p);
      carportGroup.add(post);
    }
  }
  group.add(carportGroup);

  // 3c. Long Covered Walkway / Carport NE of Building 3 (+26, -54)
  const northCarport = new THREE.Mesh(
    new THREE.BoxGeometry(15.5, 0.22, 2.2),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.45 }),
  );
  northCarport.position.set(27, 2.1, -53);
  northCarport.rotation.y = -0.3;
  northCarport.castShadow = true;
  group.add(northCarport);

  // 3d. Rectangular Utility Yard NNE of Building 3 (-2, -67)
  const utilityYard = new THREE.Mesh(
    new THREE.BoxGeometry(14, 0.12, 18),
    new THREE.MeshStandardMaterial({ color: 0xd8c7af, roughness: 0.92 }),
  );
  utilityYard.position.set(-1, 0.06, -67);
  utilityYard.rotation.y = -0.3;
  utilityYard.receiveShadow = true;
  group.add(utilityYard);

  // 3e. Circular Monument / Stepped Plaza North of Building 10 (+43, +16)
  const plazaEast = new THREE.Group();
  plazaEast.position.set(43, 0, 16);
  const pRing1 = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.6, 0.16, 28), landmarkMat);
  pRing1.position.y = 0.08;
  pRing1.receiveShadow = true;
  plazaEast.add(pRing1);
  const pRing2 = new THREE.Mesh(
    new THREE.CylinderGeometry(2.2, 2.3, 0.35, 24),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 }),
  );
  pRing2.position.y = 0.22;
  plazaEast.add(pRing2);
  group.add(plazaEast);

  // 3f. Ponds Verified in Aerial Orthophoto
  // Pond 1: Small Koi Pond SE of Roundabout (-10, -45)
  const koiPond = new THREE.Mesh(
    new THREE.CylinderGeometry(3.1, 3.1, 0.15, 20),
    new THREE.MeshStandardMaterial({ color: 0x1e5c45, roughness: 0.25, metalness: 0.1 }),
  );
  koiPond.scale.set(1.25, 1, 0.85);
  koiPond.position.set(-10, 0.08, -45);
  group.add(koiPond);

  // Pond 2: SW Botanical L-Shaped Green Pond (-34, +43)
  const pondShape = new THREE.Shape();
  pondShape.moveTo(-11, -3.5);
  pondShape.lineTo(-4, -2.5);
  pondShape.lineTo(1, 0.5);
  pondShape.lineTo(11, 1.5);
  pondShape.lineTo(10, 5.2);
  pondShape.lineTo(-2, 4.0);
  pondShape.lineTo(-12, 0.5);
  pondShape.closePath();

  const pondGeo = new THREE.ExtrudeGeometry(pondShape, { depth: 0.12, bevelEnabled: false });
  pondGeo.rotateX(Math.PI / 2);
  const swPond = new THREE.Mesh(
    pondGeo,
    new THREE.MeshPhysicalMaterial({
      color: 0x65a30d,
      roughness: 0.16,
      metalness: 0.08,
      clearcoat: 0.85,
      map: textures.waterRipple,
    }),
  );
  swPond.position.set(-34, 0.14, 42);
  swPond.receiveShadow = true;
  group.add(swPond);

  // Concrete boardwalk north of SW Pond
  const boardwalk = createRoadRibbon(
    [
      [-50, 34],
      [-37, 36],
      [-23, 39],
    ],
    1.5,
    0.09,
    landmarkMat,
  );
  group.add(boardwalk);

  // Pond 3: Small square pond east of Building 9 (-62, +68)
  const b9Pond = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.14, 4.6),
    new THREE.MeshStandardMaterial({ color: 0x2f6b3c, roughness: 0.2 }),
  );
  b9Pond.position.set(-62, 0.08, 68);
  group.add(b9Pond);

  // 2 small garden gazebos west/south of Building 5 seen in Image 1 & 3
  const gazeboMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
  for (const [gx, gz] of [
    [-29, 14],
    [-19, 22],
  ]) {
    const gzBase = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.6, 0.25, 8), landmarkMat);
    gzBase.position.set(gx, 0.12, gz);
    group.add(gzBase);
    const gzRoof = new THREE.Mesh(new THREE.ConeGeometry(1.8, 1.2, 8), gazeboMat);
    gzRoof.position.set(gx, 2.0, gz);
    gzRoof.castShadow = true;
    group.add(gzRoof);
  }

  // 4. Red Project Boundary Line (เส้นเขตสีแดงจากภาพที่ 3)
  const boundaryGroup = new THREE.Group();
  const boundaryPoints = SKP_BOUNDARY_POLYGON.map(([x, z]) => new THREE.Vector3(x, 0.35, z));
  const boundaryCurve = new THREE.CatmullRomCurve3(boundaryPoints, false, 'catmullrom', 0.05);
  const boundaryTube = new THREE.Mesh(
    new THREE.TubeGeometry(boundaryCurve, 220, 0.32, 8, false),
    new THREE.MeshBasicMaterial({ color: 0xef4444 }),
  );
  boundaryTube.renderOrder = 4;
  boundaryGroup.add(boundaryTube);

  // Corner/perimeter boundary posts
  const postGeo = new THREE.CylinderGeometry(0.28, 0.34, 1.4, 8);
  const postMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: new THREE.Color(0x991b1b),
    emissiveIntensity: 0.35,
  });
  for (let i = 0; i < SKP_BOUNDARY_POLYGON.length - 1; i++) {
    const [bx, bz] = SKP_BOUNDARY_POLYGON[i];
    const post = new THREE.Mesh(postGeo, postMat);
    post.position.set(bx, 0.7, bz);
    boundaryGroup.add(post);
  }
  group.add(boundaryGroup);

  // 5. Zone Overlay Polygons (A–E)
  const zoneGroups = new Map<ZoneId, THREE.Group>();
  for (const zInfo of ZONES) {
    const zGroup = new THREE.Group();
    const shape = new THREE.Shape();
    zInfo.polygon.forEach(([px, pz], idx) => {
      if (idx === 0) shape.moveTo(px, pz);
      else shape.lineTo(px, pz);
    });
    shape.closePath();

    const fillGeo = new THREE.ShapeGeometry(shape);
    fillGeo.rotateX(Math.PI / 2);
    const fillMesh = new THREE.Mesh(
      fillGeo,
      new THREE.MeshBasicMaterial({
        color: zInfo.color,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    fillMesh.position.y = 0.07;
    zGroup.add(fillMesh);

    const outlinePts = [...zInfo.polygon, zInfo.polygon[0]].map(
      ([px, pz]) => new THREE.Vector3(px, 0.2, pz),
    );
    const outlineGeo = new THREE.BufferGeometry().setFromPoints(outlinePts);
    const outline = new THREE.Line(
      outlineGeo,
      new THREE.LineBasicMaterial({ color: zInfo.color, transparent: true, opacity: 0.75 }),
    );
    zGroup.add(outline);

    zGroup.visible = false; // Show when user activates zone highlight
    group.add(zGroup);
    zoneGroups.set(zInfo.id, zGroup);
  }

  // 6. InstancedMesh Tropical Trees (Ultrarealistic 3D Cartoon style matching Image 1 & 2)
  const treeCoords: [number, number, number][] = []; // [x, z, scale]
  const addTreeBelt = (
    x1: number,
    z1: number,
    x2: number,
    z2: number,
    count: number,
    jitter = 1.6,
    scaleBase = 1.0,
  ) => {
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const x = x1 + (x2 - x1) * t + (Math.random() - 0.5) * jitter;
      const z = z1 + (z2 - z1) * t + (Math.random() - 0.5) * jitter;
      if (!isNearRoadOrBuilding(x, z)) {
        treeCoords.push([x, z, scaleBase * (0.82 + Math.random() * 0.42)]);
      }
    }
  };

  // Western perimeter tree avenue (Image 1 & 3)
  addTreeBelt(-61, -70, -64, -42, 10, 1.5, 1.05);
  addTreeBelt(-65, -36, -73, 6, 16, 1.8, 1.1);
  addTreeBelt(-74, 14, -85, 55, 15, 2.0, 1.15);

  // Central green belt between Buildings 1/2/5 and Buildings 10/11 (dense green spine in Image 1)
  addTreeBelt(-4, -36, -6, -10, 10, 2.2, 1.15);
  addTreeBelt(-2, 18, -3, 56, 14, 2.4, 1.25);

  // Botanical park groves (around SW L-shaped pond)
  addTreeBelt(-50, 12, -25, 18, 12, 4.5, 1.0);
  addTreeBelt(-52, 24, -18, 31, 14, 4.0, 0.95);
  addTreeBelt(-54, 48, -16, 52, 12, 3.5, 1.0);

  // North entrance topiary & roundabout grove
  addTreeBelt(-26, -74, -18, -62, 7, 1.2, 0.85);
  addTreeBelt(-12, -70, -7, -56, 7, 1.2, 0.85);

  // Dense Southeast Tropical Forest Grove behind Building 10 (Image 1 & 2)
  for (let i = 0; i < 95; i++) {
    const x = 44 + Math.random() * 26;
    const z = 28 + Math.random() * 34;
    if (Math.hypot(x - 35, z - 39) > 16 && !isNearRoadOrBuilding(x, z)) {
      treeCoords.push([x, z, 0.95 + Math.random() * 0.55]);
    }
  }

  // Scattered trees in Northeast open parkland & outer surroundings
  for (let i = 0; i < 65; i++) {
    const x = 18 + Math.random() * 52;
    const z = -66 + Math.random() * 40;
    if (!isNearRoadOrBuilding(x, z)) {
      treeCoords.push([x, z, 0.85 + Math.random() * 0.45]);
    }
  }
  // West exterior village trees (subtle context outside red boundary)
  for (let i = 0; i < 45; i++) {
    const x = -112 + Math.random() * 24;
    const z = -65 + Math.random() * 130;
    treeCoords.push([x, z, 0.9 + Math.random() * 0.45]);
  }

  const treeCount = treeCoords.length;
  const trunkGeo = new THREE.CylinderGeometry(0.22, 0.34, 1.8, 7);
  trunkGeo.translate(0, 0.9, 0);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 });
  const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
  trunkInst.castShadow = true;
  trunkInst.receiveShadow = true;

  // Multi-lobe stylized cartoon crown geometry
  const crownGeo = new THREE.DodecahedronGeometry(1.55, 1);
  crownGeo.translate(0, 2.75, 0);
  const crownMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.82,
    metalness: 0.0,
  });
  const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, treeCount);
  crownInst.castShadow = true;
  crownInst.receiveShadow = true;

  const dummy = new THREE.Object3D();
  const palette = [
    new THREE.Color(0x3ba832),
    new THREE.Color(0x4fc43e),
    new THREE.Color(0x2d8a2d),
    new THREE.Color(0x6ad145),
  ];

  for (let i = 0; i < treeCount; i++) {
    const [tx, tz, sc] = treeCoords[i];
    dummy.position.set(tx, 0, tz);
    dummy.rotation.set(0, (i * 1.37) % (Math.PI * 2), 0);
    dummy.scale.set(sc, sc, sc);
    dummy.updateMatrix();
    trunkInst.setMatrixAt(i, dummy.matrix);
    crownInst.setMatrixAt(i, dummy.matrix);
    crownInst.setColorAt(i, palette[i % palette.length]);
  }
  trunkInst.computeBoundingSphere();
  crownInst.computeBoundingSphere();
  if (crownInst.instanceColor) crownInst.instanceColor.needsUpdate = true;
  group.add(trunkInst);
  group.add(crownInst);

  // 7. Street Lamps along internal roads (illuminated at night!)
  const lampPositions: [number, number][] = [
    [-16, -78],
    [-19, -66],
    [-28, -51],
    [-16, -50],
    [-3, -38],
    [10, -40],
    [24, -30],
    [32, -16],
    [-36, -24],
    [-33, -7],
    [-22, 1],
    [-8, 5],
    [1, 14],
    [16, 17],
    [27, 29],
    [26, 44],
    [-40, 14],
    [-52, 42],
    [-55, 68],
    [-38, 72],
    [-21, 72],
    [-8, 72],
  ];

  const poleGeo = new THREE.CylinderGeometry(0.08, 0.12, 3.6, 8);
  poleGeo.translate(0, 1.8, 0);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.4 });
  const poleInst = new THREE.InstancedMesh(poleGeo, poleMat, lampPositions.length);

  const bulbGeo = new THREE.SphereGeometry(0.28, 10, 10);
  bulbGeo.translate(0, 3.7, 0);
  const lampBulbMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: new THREE.Color(0xfbbf24),
    emissiveIntensity: 0.0,
    roughness: 0.2,
  });
  const bulbInst = new THREE.InstancedMesh(bulbGeo, lampBulbMat, lampPositions.length);

  const streetLights: THREE.PointLight[] = [];
  for (let i = 0; i < lampPositions.length; i++) {
    const [lx, lz] = lampPositions[i];
    dummy.position.set(lx, 0, lz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    poleInst.setMatrixAt(i, dummy.matrix);
    bulbInst.setMatrixAt(i, dummy.matrix);

    // Add real PointLights on every second lamp for crisp night road pools without GPU overload
    if (i % 2 === 0) {
      const pl = new THREE.PointLight(0xffcf70, 0, 26, 1.6);
      pl.position.set(lx, 4.2, lz);
      group.add(pl);
      streetLights.push(pl);
    }
  }
  poleInst.computeBoundingSphere();
  bulbInst.computeBoundingSphere();
  group.add(poleInst);
  group.add(bulbInst);

  // 8. Stylized Orbiting Earth-Observation Satellite (inspired by Image 2 & GISTDA THEOS)
  const satelliteGroup = new THREE.Group();
  satelliteGroup.position.set(0, 48, -30);
  const satBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.9, 1.0, 2.2, 8),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.7, roughness: 0.25 }),
  );
  satBody.rotation.z = Math.PI / 2;
  satelliteGroup.add(satBody);

  const satPanelMat = new THREE.MeshStandardMaterial({
    map: textures.solarPanel,
    metalness: 0.65,
    roughness: 0.22,
  });
  const satWingL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.6, 4.8), satPanelMat);
  satWingL.position.set(0, 0, -3.5);
  satelliteGroup.add(satWingL);
  const satWingR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.6, 4.8), satPanelMat);
  satWingR.position.set(0, 0, 3.5);
  satelliteGroup.add(satWingR);
  const satDish = new THREE.Mesh(
    new THREE.ConeGeometry(0.65, 0.7, 14, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, side: THREE.DoubleSide }),
  );
  satDish.position.set(0, -1.2, 0);
  satelliteGroup.add(satDish);
  group.add(satelliteGroup);

  // 9. Night Sky Stars (fade in at night)
  const starCount = 450;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.42;
    const r = 210 + Math.random() * 40;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi) + 15;
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 1.4,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  const starPoints = new THREE.Points(starGeo, starMat);
  group.add(starPoints);

  return {
    group,
    roadGroup,
    boundaryGroup,
    zoneGroups,
    lampBulbMat,
    streetLights,
    satelliteGroup,
    starPoints,
  };
}
