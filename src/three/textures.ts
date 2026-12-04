import * as THREE from 'three';

export interface ProceduralTextureSet {
  terrainColor: THREE.CanvasTexture;
  asphaltRoad: THREE.CanvasTexture;
  solarPanel: THREE.CanvasTexture;
  windowFacadeColor: THREE.CanvasTexture;
  windowFacadeEmissive: THREE.CanvasTexture;
  waterRipple: THREE.CanvasTexture;
  dispose: () => void;
}

export function createProceduralTextures(maxAnisotropy: number): ProceduralTextureSet {
  // 1. Lush Ultrarealistic 3D Cartoon Grass & Campus Parkland Texture
  const terrainCanvas = document.createElement('canvas');
  terrainCanvas.width = 512;
  terrainCanvas.height = 512;
  const tctx = terrainCanvas.getContext('2d')!;
  tctx.fillStyle = '#68b84c';
  tctx.fillRect(0, 0, 512, 512);

  // Subtle mowed-lawn & organic soil variation patches
  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 4 + Math.random() * 22;
    const shade = Math.random();
    if (shade < 0.45) {
      tctx.fillStyle = 'rgba(134, 214, 78, 0.22)';
    } else if (shade < 0.85) {
      tctx.fillStyle = 'rgba(72, 152, 54, 0.22)';
    } else {
      tctx.fillStyle = 'rgba(182, 178, 118, 0.14)';
    }
    tctx.beginPath();
    tctx.arc(x, y, r, 0, Math.PI * 2);
    tctx.fill();
  }
  const terrainColor = new THREE.CanvasTexture(terrainCanvas);
  terrainColor.colorSpace = THREE.SRGBColorSpace;
  terrainColor.wrapS = THREE.RepeatWrapping;
  terrainColor.wrapT = THREE.RepeatWrapping;
  terrainColor.repeat.set(16, 16);
  terrainColor.anisotropy = maxAnisotropy;

  // 2. Clean Asphalt Road Texture with subtle aggregate & dashed center line
  const roadCanvas = document.createElement('canvas');
  roadCanvas.width = 256;
  roadCanvas.height = 256;
  const rctx = roadCanvas.getContext('2d')!;
  rctx.fillStyle = '#424957';
  rctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    rctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)';
    rctx.fillRect(x, y, 2, 2);
  }
  // Subtle road edge lines
  rctx.fillStyle = '#e2e8f0';
  rctx.fillRect(10, 0, 5, 256);
  rctx.fillRect(241, 0, 5, 256);
  // Center dashed line
  rctx.fillStyle = '#f8fafc';
  for (let y = 12; y < 256; y += 64) {
    rctx.fillRect(125, y, 6, 34);
  }
  const asphaltRoad = new THREE.CanvasTexture(roadCanvas);
  asphaltRoad.colorSpace = THREE.SRGBColorSpace;
  asphaltRoad.wrapS = THREE.RepeatWrapping;
  asphaltRoad.wrapT = THREE.RepeatWrapping;
  asphaltRoad.anisotropy = maxAnisotropy;

  // 3. Solar Panel Grid Texture (for Building 1, Building 2, and Carports)
  const solarCanvas = document.createElement('canvas');
  solarCanvas.width = 256;
  solarCanvas.height = 256;
  const sctx = solarCanvas.getContext('2d')!;
  const grad = sctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#132a52');
  grad.addColorStop(1, '#1e427d');
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, 256, 256);
  sctx.strokeStyle = 'rgba(186, 230, 253, 0.38)';
  sctx.lineWidth = 2;
  for (let x = 0; x <= 256; x += 32) {
    sctx.beginPath();
    sctx.moveTo(x, 0);
    sctx.lineTo(x, 256);
    sctx.stroke();
  }
  for (let y = 0; y <= 256; y += 64) {
    sctx.beginPath();
    sctx.moveTo(0, y);
    sctx.lineTo(256, y);
    sctx.stroke();
  }
  const solarPanel = new THREE.CanvasTexture(solarCanvas);
  solarPanel.colorSpace = THREE.SRGBColorSpace;
  solarPanel.wrapS = THREE.RepeatWrapping;
  solarPanel.wrapT = THREE.RepeatWrapping;
  solarPanel.anisotropy = maxAnisotropy;

  // 4. Modern Facade Window Grid (Day color + Night warm emissive map)
  const winColorCanvas = document.createElement('canvas');
  winColorCanvas.width = 256;
  winColorCanvas.height = 256;
  const wc = winColorCanvas.getContext('2d')!;

  const winEmissiveCanvas = document.createElement('canvas');
  winEmissiveCanvas.width = 256;
  winEmissiveCanvas.height = 256;
  const we = winEmissiveCanvas.getContext('2d')!;

  // Base wall color & dark emissive background
  wc.fillStyle = '#eef2f6';
  wc.fillRect(0, 0, 256, 256);
  we.fillStyle = '#000000';
  we.fillRect(0, 0, 256, 256);

  const cols = 8;
  const rows = 4;
  const cellW = 256 / cols;
  const cellH = 256 / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const wx = c * cellW + 5;
      const wy = r * cellH + 10;
      const ww = cellW - 10;
      const wh = cellH - 20;

      // Glass window pane in daytime
      const g = wc.createLinearGradient(wx, wy, wx + ww, wy + wh);
      g.addColorStop(0, '#38bdf8');
      g.addColorStop(1, '#1d4ed8');
      wc.fillStyle = g;
      wc.fillRect(wx, wy, ww, wh);
      wc.strokeStyle = '#94a3b8';
      wc.lineWidth = 2;
      wc.strokeRect(wx, wy, ww, wh);

      // Night window illumination (mix of warm amber & cool interior light, some dark)
      const litChance = (r * 7 + c * 13) % 10;
      if (litChance < 7) {
        we.fillStyle = litChance % 3 === 0 ? '#bae6fd' : '#fde68a';
        we.fillRect(wx + 1, wy + 1, ww - 2, wh - 2);
      }
    }
  }

  const windowFacadeColor = new THREE.CanvasTexture(winColorCanvas);
  windowFacadeColor.colorSpace = THREE.SRGBColorSpace;
  windowFacadeColor.wrapS = THREE.RepeatWrapping;
  windowFacadeColor.wrapT = THREE.RepeatWrapping;
  windowFacadeColor.anisotropy = maxAnisotropy;

  const windowFacadeEmissive = new THREE.CanvasTexture(winEmissiveCanvas);
  windowFacadeEmissive.colorSpace = THREE.SRGBColorSpace;
  windowFacadeEmissive.wrapS = THREE.RepeatWrapping;
  windowFacadeEmissive.wrapT = THREE.RepeatWrapping;
  windowFacadeEmissive.anisotropy = maxAnisotropy;

  // 5. Water Ripple Texture
  const waterCanvas = document.createElement('canvas');
  waterCanvas.width = 256;
  waterCanvas.height = 256;
  const wctx = waterCanvas.getContext('2d')!;
  wctx.fillStyle = '#ffffff';
  wctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 45; i++) {
    const cx = Math.random() * 256;
    const cy = Math.random() * 256;
    const r = 8 + Math.random() * 24;
    wctx.strokeStyle = 'rgba(200, 245, 255, 0.35)';
    wctx.lineWidth = 1.5;
    wctx.beginPath();
    wctx.arc(cx, cy, r, 0, Math.PI * 2);
    wctx.stroke();
  }
  const waterRipple = new THREE.CanvasTexture(waterCanvas);
  waterRipple.colorSpace = THREE.SRGBColorSpace;
  waterRipple.wrapS = THREE.RepeatWrapping;
  waterRipple.wrapT = THREE.RepeatWrapping;

  return {
    terrainColor,
    asphaltRoad,
    solarPanel,
    windowFacadeColor,
    windowFacadeEmissive,
    waterRipple,
    dispose: () => {
      terrainColor.dispose();
      asphaltRoad.dispose();
      solarPanel.dispose();
      windowFacadeColor.dispose();
      windowFacadeEmissive.dispose();
      waterRipple.dispose();
    },
  };
}
