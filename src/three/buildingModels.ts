import * as THREE from 'three';
import { BUILDINGS } from '../data/skpData';
import { BuildingInfo } from '../types/map';
import { ProceduralTextureSet } from './textures';

export interface BuiltBuildingsResult {
  group: THREE.Group;
  buildingGroups: Map<number, THREE.Group>;
  clickableMeshes: THREE.Object3D[];
  nightEmissiveMaterials: THREE.MeshStandardMaterial[];
  selectionRings: Map<number, THREE.Mesh>;
}

function tagBuildingGroup(root: THREE.Object3D, buildingId: number, clickableList: THREE.Object3D[]) {
  root.traverse((child) => {
    child.userData.buildingId = buildingId;
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      clickableList.push(child);
    }
  });
}

function makeWindowMat(
  textures: ProceduralTextureSet,
  tintHex: number,
  repeatX = 2,
  repeatY = 1,
): THREE.MeshStandardMaterial {
  const map = textures.windowFacadeColor.clone();
  map.repeat.set(repeatX, repeatY);
  map.needsUpdate = true;

  const emMap = textures.windowFacadeEmissive.clone();
  emMap.repeat.set(repeatX, repeatY);
  emMap.needsUpdate = true;

  return new THREE.MeshStandardMaterial({
    color: tintHex,
    map,
    emissive: new THREE.Color(0xffdfa0),
    emissiveMap: emMap,
    emissiveIntensity: 0.0,
    roughness: 0.32,
    metalness: 0.15,
  });
}

function makeSolarMat(textures: ProceduralTextureSet, rx = 2, ry = 1): THREE.MeshStandardMaterial {
  const map = textures.solarPanel.clone();
  map.repeat.set(rx, ry);
  map.needsUpdate = true;
  return new THREE.MeshStandardMaterial({
    map,
    roughness: 0.22,
    metalness: 0.65,
  });
}

function addPlinthAndSelectionRing(
  bGroup: THREE.Group,
  width: number,
  depth: number,
  buildingId: number,
): THREE.Mesh {
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(width + 1.4, 0.32, depth + 1.4),
    new THREE.MeshStandardMaterial({ color: 0xdbe2ea, roughness: 0.78, metalness: 0.05 }),
  );
  plinth.position.y = 0.16;
  plinth.receiveShadow = true;
  plinth.castShadow = false;
  plinth.userData.buildingId = buildingId;
  bGroup.add(plinth);

  const radius = Math.max(width, depth) * 0.62;
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(radius - 0.55, radius, 48),
    new THREE.MeshBasicMaterial({
      color: 0xf97316,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.12;
  ring.renderOrder = 3;
  bGroup.add(ring);
  return ring;
}

export function buildAllSkpBuildings(textures: ProceduralTextureSet): BuiltBuildingsResult {
  const rootGroup = new THREE.Group();
  const buildingGroups = new Map<number, THREE.Group>();
  const clickableMeshes: THREE.Object3D[] = [];
  const nightEmissiveMaterials: THREE.MeshStandardMaterial[] = [];
  const selectionRings = new Map<number, THREE.Mesh>();

  const whiteWall = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.52, metalness: 0.06 });
  const creamWall = new THREE.MeshStandardMaterial({ color: 0xefe7d6, roughness: 0.6, metalness: 0.04 });
  const silverRoof = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.38, metalness: 0.45 });
  const slateRoof = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.48, metalness: 0.25 });
  const terracottaRoof = new THREE.MeshStandardMaterial({ color: 0xc26541, roughness: 0.62, metalness: 0.05 });
  const tealRoof = new THREE.MeshStandardMaterial({ color: 0x1e8896, roughness: 0.42, metalness: 0.25 });
  const glassTrim = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.15,
    metalness: 0.3,
    emissive: new THREE.Color(0x7dd3fc),
    emissiveIntensity: 0.0,
  });
  nightEmissiveMaterials.push(glassTrim);

  const addBuilding = (info: BuildingInfo, builder: (g: THREE.Group) => THREE.Mesh) => {
    const g = new THREE.Group();
    g.position.set(info.position[0], 0, info.position[1]);
    g.rotation.y = info.rotationY;
    g.userData.buildingId = info.id;

    const ring = builder(g);
    tagBuildingGroup(g, info.id, clickableMeshes);
    rootGroup.add(g);
    buildingGroups.set(info.id, g);
    selectionRings.set(info.id, ring);
  };

  // 1. Building 1: Visionarium (Dome + curved exhibition hall + solar arrays + barrel vault wing)
  addBuilding(BUILDINGS[0], (g) => {
    const ring = addPlinthAndSelectionRing(g, 19, 13, 1);

    // Circular drum & dome on NW side
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(3.7, 3.9, 3.6, 28), whiteWall);
    drum.position.set(-4.8, 1.9, -1.8);
    g.add(drum);

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(3.75, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.5),
      silverRoof,
    );
    dome.position.set(-4.8, 3.6, -1.8);
    g.add(dome);

    const domeBand = new THREE.Mesh(new THREE.TorusGeometry(3.82, 0.18, 10, 32), glassTrim);
    domeBand.rotation.x = Math.PI / 2;
    domeBand.position.set(-4.8, 3.55, -1.8);
    g.add(domeBand);

    // Central curved/angled exhibition hall
    const winMat = makeWindowMat(textures, 0xffffff, 3, 1);
    nightEmissiveMaterials.push(winMat);
    const mainHall = new THREE.Mesh(new THREE.BoxGeometry(11.5, 4.4, 7.6), winMat);
    mainHall.position.set(1.6, 2.35, 0.5);
    g.add(mainHall);

    const mainRoof = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.45, 8.2), silverRoof);
    mainRoof.position.set(1.6, 4.75, 0.5);
    g.add(mainRoof);

    // 2 angled dark-blue solar panel arrays on top
    const solarMat = makeSolarMat(textures, 3, 1);
    for (let i = 0; i < 2; i++) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.18, 2.3), solarMat);
      panel.position.set(1.6, 5.2, -1.3 + i * 3.1);
      panel.rotation.x = 0.22;
      g.add(panel);
    }

    // East silver barrel-vaulted wing
    const vault = new THREE.Mesh(
      new THREE.CylinderGeometry(2.6, 2.6, 5.6, 20, 1, false, 0, Math.PI),
      silverRoof,
    );
    vault.rotation.z = Math.PI / 2;
    vault.rotation.y = Math.PI / 2;
    vault.position.set(8.2, 2.2, -0.5);
    g.add(vault);

    const vaultBase = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.2, 5.2), whiteWall);
    vaultBase.position.set(8.2, 1.1, -0.5);
    g.add(vaultBase);

    return ring;
  });

  // 2. Building 2: THEOS Satellite Station (Rectangular ops building + 2 solar rows + south annex)
  addBuilding(BUILDINGS[1], (g) => {
    const ring = addPlinthAndSelectionRing(g, 20, 15, 2);
    const winMat = makeWindowMat(textures, 0xf8fafc, 4, 1);
    nightEmissiveMaterials.push(winMat);

    // Main operations block
    const mainBlock = new THREE.Mesh(new THREE.BoxGeometry(18.5, 4.6, 8.8), winMat);
    mainBlock.position.set(0, 2.45, -1.2);
    g.add(mainBlock);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(19.2, 0.4, 9.4), silverRoof);
    roof.position.set(0, 4.9, -1.2);
    g.add(roof);

    // Dual large solar arrays visible from orthophoto
    const solarMat = makeSolarMat(textures, 5, 1);
    for (let r = 0; r < 2; r++) {
      const array = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.2, 3.0), solarMat);
      array.position.set(0, 5.35, -3.1 + r * 3.8);
      array.rotation.x = 0.18;
      g.add(array);
    }

    // South annex wing
    const annex = new THREE.Mesh(new THREE.BoxGeometry(8.4, 3.4, 5.0), creamWall);
    annex.position.set(2.4, 1.85, 6.2);
    g.add(annex);

    const annexRoof = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.35, 5.4), slateRoof);
    annexRoof.position.set(2.4, 3.7, 6.2);
    g.add(annexRoof);

    // Rooftop satellite dish accent
    const dishBase = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.6, 1.1, 12), slateRoof);
    dishBase.position.set(-7.2, 5.5, 1.2);
    g.add(dishBase);
    const dish = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.42),
      whiteWall,
    );
    dish.position.set(-7.2, 6.2, 1.2);
    dish.rotation.x = -0.6;
    g.add(dish);

    return ring;
  });

  // 3. Building 3: SCGI / ศูนย์ภูมิสารสนเทศสิรินธร (Hollow courtyard O-shape + green atrium)
  addBuilding(BUILDINGS[2], (g) => {
    const ring = addPlinthAndSelectionRing(g, 26, 13, 3);
    const winMat = makeWindowMat(textures, 0xfaf5eb, 4, 2);
    nightEmissiveMaterials.push(winMat);

    const wallH = 5.4;
    // North & South long wings
    const wingN = new THREE.Mesh(new THREE.BoxGeometry(24.0, wallH, 3.8), winMat);
    wingN.position.set(0, wallH / 2 + 0.25, -4.4);
    g.add(wingN);

    const wingS = new THREE.Mesh(new THREE.BoxGeometry(24.0, wallH, 3.8), winMat);
    wingS.position.set(0, wallH / 2 + 0.25, 4.4);
    g.add(wingS);

    // West & East connecting wings
    const wingW = new THREE.Mesh(new THREE.BoxGeometry(4.2, wallH, 5.4), winMat);
    wingW.position.set(-9.9, wallH / 2 + 0.25, 0);
    g.add(wingW);

    const wingE = new THREE.Mesh(new THREE.BoxGeometry(4.2, wallH, 5.4), winMat);
    wingE.position.set(9.9, wallH / 2 + 0.25, 0);
    g.add(wingE);

    // Roof parapets around courtyard
    const roofN = new THREE.Mesh(new THREE.BoxGeometry(24.6, 0.45, 4.3), whiteWall);
    roofN.position.set(0, wallH + 0.4, -4.4);
    g.add(roofN);
    const roofS = new THREE.Mesh(new THREE.BoxGeometry(24.6, 0.45, 4.3), whiteWall);
    roofS.position.set(0, wallH + 0.4, 4.4);
    g.add(roofS);
    const roofW = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.45, 5.6), whiteWall);
    roofW.position.set(-9.9, wallH + 0.4, 0);
    g.add(roofW);
    const roofE = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.45, 5.6), whiteWall);
    roofE.position.set(9.9, wallH + 0.4, 0);
    g.add(roofE);

    // Green interior courtyard lawn & trees
    const courtGrass = new THREE.Mesh(
      new THREE.BoxGeometry(15.2, 0.28, 4.8),
      new THREE.MeshStandardMaterial({ color: 0x4eab42, roughness: 0.88 }),
    );
    courtGrass.position.set(0, 0.25, 0);
    g.add(courtGrass);

    // Entrance canopy on south facade
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.3, 2.2), glassTrim);
    canopy.position.set(0, 2.6, 7.2);
    g.add(canopy);

    return ring;
  });

  // 4. Building 4: Space Inspirium (SI) (Stepped modern hall + glass atrium + roof skylights)
  addBuilding(BUILDINGS[3], (g) => {
    const ring = addPlinthAndSelectionRing(g, 17, 17, 4);
    const winMat = makeWindowMat(textures, 0xe2e8f0, 3, 2);
    nightEmissiveMaterials.push(winMat);

    // Primary stepped gallery block
    const core = new THREE.Mesh(new THREE.BoxGeometry(13.5, 5.8, 13.0), winMat);
    core.position.set(-0.8, 3.1, -0.8);
    g.add(core);

    const upperRoof = new THREE.Mesh(new THREE.BoxGeometry(14.2, 0.5, 13.6), silverRoof);
    upperRoof.position.set(-0.8, 6.2, -0.8);
    g.add(upperRoof);

    // Rooftop skylight monitor & HVAC blocks visible in aerial photo
    const skylight = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.9, 3.6), glassTrim);
    skylight.position.set(-1.5, 6.8, -1.2);
    g.add(skylight);

    // Angled entrance wing on east/south-east
    const wing = new THREE.Mesh(new THREE.BoxGeometry(4.6, 4.2, 9.2), whiteWall);
    wing.position.set(7.4, 2.2, 2.2);
    g.add(wing);

    const wingRoof = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.4, 9.6), slateRoof);
    wingRoof.position.set(7.4, 4.45, 2.2);
    g.add(wingRoof);

    // Glowing entry lobby glass facing SW parking loop
    const entryLobby = new THREE.Mesh(new THREE.BoxGeometry(7.0, 3.4, 2.6), glassTrim);
    entryLobby.position.set(-2.0, 1.9, 6.5);
    g.add(entryLobby);

    return ring;
  });

  // 5. Building 5: Green Office (Eco pavilion + terraced planter + east gatehouse canopy)
  addBuilding(BUILDINGS[4], (g) => {
    const ring = addPlinthAndSelectionRing(g, 14, 10, 5);
    const winMat = makeWindowMat(textures, 0xf0fdf4, 3, 1);
    nightEmissiveMaterials.push(winMat);

    const base = new THREE.Mesh(new THREE.BoxGeometry(11.6, 3.6, 7.6), winMat);
    base.position.set(0, 1.95, 0);
    g.add(base);

    // Overhanging eco sun-shading roof
    const ecoRoof = new THREE.Mesh(new THREE.BoxGeometry(13.0, 0.45, 9.0), whiteWall);
    ecoRoof.position.set(0, 4.0, 0);
    g.add(ecoRoof);

    // Green roof garden patch
    const greenRoof = new THREE.Mesh(
      new THREE.BoxGeometry(9.4, 0.25, 5.4),
      new THREE.MeshStandardMaterial({ color: 0x45a843, roughness: 0.88 }),
    );
    greenRoof.position.set(0, 4.3, 0);
    g.add(greenRoof);

    // Covered gatehouse/walkway extension on east side toward central avenue
    const gateLink = new THREE.Mesh(new THREE.BoxGeometry(4.8, 2.4, 3.4), creamWall);
    gateLink.position.set(9.2, 1.3, 0.4);
    g.add(gateLink);
    const gateRoof = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.32, 4.0), slateRoof);
    gateRoof.position.set(9.2, 2.65, 0.4);
    g.add(gateRoof);

    return ring;
  });

  // 6. Building 6: Vertical View (Long horizontal white-gray wing south of green pond)
  addBuilding(BUILDINGS[5], (g) => {
    const ring = addPlinthAndSelectionRing(g, 16, 7, 6);
    const winMat = makeWindowMat(textures, 0xf8fafc, 4, 1);
    nightEmissiveMaterials.push(winMat);

    const body = new THREE.Mesh(new THREE.BoxGeometry(14.5, 3.8, 5.0), winMat);
    body.position.set(0, 2.05, 0);
    g.add(body);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.4, 5.6), whiteWall);
    roof.position.set(0, 4.1, 0);
    g.add(roof);

    // South side service projections
    const proj1 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.2, 2.6), whiteWall);
    proj1.position.set(-4.5, 1.75, 3.3);
    g.add(proj1);
    const proj2 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.2, 2.6), whiteWall);
    proj2.position.set(4.5, 1.75, 3.3);
    g.add(proj2);

    return ring;
  });

  // 7. Building 7: Vertex View (U-shaped courtyard complex + terracotta roof + circular center planter)
  addBuilding(BUILDINGS[6], (g) => {
    const ring = addPlinthAndSelectionRing(g, 15, 14, 7);
    const winMat = makeWindowMat(textures, 0xf8f3eb, 3, 1);
    nightEmissiveMaterials.push(winMat);

    // North main wing
    const wingN = new THREE.Mesh(new THREE.BoxGeometry(13.4, 4.2, 3.8), winMat);
    wingN.position.set(0, 2.25, -4.4);
    g.add(wingN);
    const roofN = new THREE.Mesh(new THREE.BoxGeometry(14.0, 0.55, 4.4), terracottaRoof);
    roofN.position.set(0, 4.6, -4.4);
    g.add(roofN);

    // West & East U-arms
    const armW = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.8, 8.6), winMat);
    armW.position.set(-5.0, 2.05, 1.4);
    g.add(armW);
    const roofW = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.45, 9.0), silverRoof);
    roofW.position.set(-5.0, 4.15, 1.4);
    g.add(roofW);

    const armE = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.8, 8.6), winMat);
    armE.position.set(5.0, 2.05, 1.4);
    g.add(armE);
    const roofE = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.45, 9.0), silverRoof);
    roofE.position.set(5.0, 4.15, 1.4);
    g.add(roofE);

    // Circular green planter in the courtyard center
    const planterRim = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.1, 0.4, 24), whiteWall);
    planterRim.position.set(0, 0.35, 1.8);
    g.add(planterRim);
    const planterGrass = new THREE.Mesh(
      new THREE.CylinderGeometry(1.65, 1.65, 0.45, 24),
      new THREE.MeshStandardMaterial({ color: 0x3fa340, roughness: 0.85 }),
    );
    planterGrass.position.set(0, 0.38, 1.8);
    g.add(planterGrass);

    return ring;
  });

  // 8. Building 8: Horizon (Turquoise/teal & slate roof building beside south gate)
  addBuilding(BUILDINGS[7], (g) => {
    const ring = addPlinthAndSelectionRing(g, 9.5, 12, 8);
    const winMat = makeWindowMat(textures, 0xf1f5f9, 2, 1);
    nightEmissiveMaterials.push(winMat);

    const main = new THREE.Mesh(new THREE.BoxGeometry(7.8, 4.0, 10.2), winMat);
    main.position.set(0, 2.15, 0);
    g.add(main);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.55, 10.8), tealRoof);
    roof.position.set(0, 4.4, 0);
    g.add(roof);

    const upperDeck = new THREE.Mesh(new THREE.BoxGeometry(5.0, 1.4, 5.2), whiteWall);
    upperDeck.position.set(0, 5.25, -1.2);
    g.add(upperDeck);

    const canopy = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.3, 4.2), glassTrim);
    canopy.position.set(4.5, 2.5, 1.2);
    g.add(canopy);

    return ring;
  });

  // 9. Building 9: Parking & Recreation (Twin terracotta/silver bay buildings at SW corner)
  addBuilding(BUILDINGS[8], (g) => {
    const ring = addPlinthAndSelectionRing(g, 13, 14, 9);

    for (let i = 0; i < 2; i++) {
      const zPos = i === 0 ? -3.4 : 3.4;
      const body = new THREE.Mesh(new THREE.BoxGeometry(10.8, 3.0, 4.6), creamWall);
      body.position.set(0, 1.65, zPos);
      g.add(body);

      const roof = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.5, 5.2), terracottaRoof);
      roof.position.set(0, 3.35, zPos);
      g.add(roof);
    }

    // Covered walkway between bays
    const link = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.4, 3.4), silverRoof);
    link.position.set(-2.4, 1.35, 0);
    g.add(link);

    return ring;
  });

  // 10. Building 10: Space Centarium (Iconic triangular / delta-wing white architecture)
  addBuilding(BUILDINGS[9], (g) => {
    const ring = addPlinthAndSelectionRing(g, 16, 26, 10);

    // Extruded triangular arrowhead footprint
    const triShape = new THREE.Shape();
    triShape.moveTo(-5.8, -12.5);
    triShape.lineTo(5.6, -4.5);
    triShape.lineTo(1.8, 12.8);
    triShape.lineTo(-4.8, 10.2);
    triShape.closePath();

    const bodyGeo = new THREE.ExtrudeGeometry(triShape, {
      depth: 5.2,
      bevelEnabled: true,
      bevelThickness: 0.25,
      bevelSize: 0.2,
      bevelSegments: 2,
    });
    bodyGeo.rotateX(Math.PI / 2);
    const body = new THREE.Mesh(bodyGeo, whiteWall);
    body.position.y = 5.45;
    g.add(body);

    // Recessed glass ribbon along west edge
    const glassWing = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.8, 19.5), glassTrim);
    glassWing.position.set(-4.3, 2.2, 0);
    glassWing.rotation.y = -0.05;
    g.add(glassWing);

    // Sloped white roof fin accent
    const finShape = new THREE.Shape();
    finShape.moveTo(-4.6, -11.2);
    finShape.lineTo(4.4, -4.0);
    finShape.lineTo(1.2, 10.8);
    finShape.closePath();
    const finGeo = new THREE.ExtrudeGeometry(finShape, {
      depth: 1.4,
      bevelEnabled: true,
      bevelThickness: 0.18,
      bevelSize: 0.15,
      bevelSegments: 2,
    });
    finGeo.rotateX(Math.PI / 2);
    const fin = new THREE.Mesh(finGeo, silverRoof);
    fin.position.y = 7.0;
    g.add(fin);

    return ring;
  });

  // 11. Building 11: NAIT (Massive satellite assembly & test hall + NW annex + L-shaped turquoise pool)
  addBuilding(BUILDINGS[10], (g) => {
    const ring = addPlinthAndSelectionRing(g, 26, 22, 11);
    const winMat = makeWindowMat(textures, 0xf1f5f9, 5, 2);
    nightEmissiveMaterials.push(winMat);

    // Massive High-Bay Cleanroom Hall
    const highBay = new THREE.Mesh(new THREE.BoxGeometry(21.0, 8.2, 14.5), winMat);
    highBay.position.set(1.2, 4.3, 2.0);
    g.add(highBay);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(22.0, 0.6, 15.4), silverRoof);
    roof.position.set(1.2, 8.7, 2.0);
    g.add(roof);

    // Standing-seam roof ribs
    for (let x = -8; x <= 10; x += 3) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.25, 15.2), whiteWall);
      rib.position.set(x, 9.08, 2.0);
      g.add(rib);
    }

    // Northwest angled annex wing
    const annex = new THREE.Mesh(new THREE.BoxGeometry(7.2, 5.0, 7.6), whiteWall);
    annex.position.set(-9.5, 2.65, -2.5);
    annex.rotation.y = 0.28;
    g.add(annex);

    const annexRoof = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.4, 8.0), silverRoof);
    annexRoof.position.set(-9.5, 5.3, -2.5);
    annexRoof.rotation.y = 0.28;
    g.add(annexRoof);

    // Signature Turquoise L-Shaped Reflecting/Cooling Pool on North side
    const poolMat = new THREE.MeshPhysicalMaterial({
      color: 0x22d3ee,
      roughness: 0.12,
      metalness: 0.1,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      emissive: new THREE.Color(0x0891b2),
      emissiveIntensity: 0.08,
    });
    const poolBorderMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.6 });

    const poolWallN = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.35, 4.6), poolBorderMat);
    poolWallN.position.set(2.0, 0.2, -7.8);
    g.add(poolWallN);
    const poolWaterN = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.38, 3.6), poolMat);
    poolWaterN.position.set(2.0, 0.23, -7.8);
    g.add(poolWaterN);

    const poolWallW = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.35, 6.2), poolBorderMat);
    poolWallW.position.set(-3.6, 0.2, -4.6);
    g.add(poolWallW);
    const poolWaterW = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.38, 5.4), poolMat);
    poolWaterW.position.set(-3.6, 0.23, -4.6);
    g.add(poolWaterW);

    return ring;
  });

  return {
    group: rootGroup,
    buildingGroups,
    clickableMeshes,
    nightEmissiveMaterials,
    selectionRings,
  };
}
