/**
 * ============================================================================
 * AETHER STRIKE // 3D Cyber-Arena FPS Engine (dist/game.js)
 * Extracted Three.js + Web Audio API simulation module for dist/ deployments
 * ============================================================================
 */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. PROCEDURAL WEB AUDIO SYNTHESIZER (No external audio files required)
  // --------------------------------------------------------------------------
  class SoundEngine {
    constructor() {
      this.ctx = null;
    }

    init() {
      try {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) {
            this.ctx = new AudioCtx();
          }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
      } catch (err) {
        console.warn('Web Audio initialization skipped:', err);
      }
    }

    playRifleShot() {
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(85, now + 0.09);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
      } catch (err) {
        console.warn('Audio playback error:', err);
      }
    }

    playMagnumShot() {
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.22);
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.24);
      } catch (err) {
        console.warn('Audio playback error:', err);
      }
    }

    playKatanaSlash() {
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(780, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.18);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
      } catch (err) {
        console.warn('Audio playback error:', err);
      }
    }

    playBombLaunch() {
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(65, now + 0.25);
        gain.gain.setValueAtTime(0.32, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.27);
      } catch (err) {
        console.warn('Audio playback error:', err);
      }
    }

    playExplosion() {
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const bufferSize = Math.floor(this.ctx.sampleRate * 0.65);
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.18));
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(420, now);
        filter.frequency.exponentialRampToValueAtTime(55, now + 0.6);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.65, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start(now);
      } catch (err) {
        console.warn('Audio playback error:', err);
      }
    }

    playHitmarker(isKill = false) {
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(isKill ? 1350 : 950, now);
        osc.frequency.exponentialRampToValueAtTime(isKill ? 1850 : 1150, now + 0.06);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
      } catch (err) {
        console.warn('Audio playback error:', err);
      }
    }

    playReload() {
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.setValueAtTime(480, now + 0.12);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.26);
      } catch (err) {
        console.warn('Audio playback error:', err);
      }
    }

    playPickup() {
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(1040, now + 0.15);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.17);
      } catch (err) {
        console.warn('Audio playback error:', err);
      }
    }
  }

  const sound = new SoundEngine();

  // --------------------------------------------------------------------------
  // 2. GAME CONFIGURATION & WEAPON ARSENAL SPECS
  // --------------------------------------------------------------------------
  const ARENA_HALF_SIZE = 44;
  const PLAYER_HEIGHT = 1.85;
  const GRAVITY = 26.0;

  const WEAPON_CONFIGS = {
    1: {
      id: 1,
      name: 'VX-9 PULSE CARBINE',
      slotType: 'PRIMARY',
      auto: true,
      fireRate: 0.105,
      damage: 24,
      magSize: 32,
      reloadTime: 1.25,
      spread: 0.014,
      recoilKick: 0.055,
      recoilPitch: 0.012,
      tracerColor: 0x38bdf8
    },
    2: {
      id: 2,
      name: 'MK-IV RAIL MAGNUM',
      slotType: 'SECONDARY',
      auto: false,
      fireRate: 0.34,
      damage: 68,
      magSize: 8,
      reloadTime: 1.1,
      spread: 0.003,
      recoilKick: 0.13,
      recoilPitch: 0.036,
      tracerColor: 0xfbbf24
    },
    3: {
      id: 3,
      name: 'AETHER PLASMA KATANA',
      slotType: 'MELEE',
      auto: false,
      fireRate: 0.42,
      damage: 135,
      range: 4.4,
      tracerColor: 0xe879f9
    },
    4: {
      id: 4,
      name: 'HE-PLASMA ORDNANCE',
      slotType: 'ARTILLERY',
      auto: false,
      fireRate: 0.65,
      damage: 210,
      blastRadius: 11.5,
      maxBombs: 4,
      regenTime: 5.5,
      tracerColor: 0xf43f5e
    }
  };

  // Expose core constants for testing or inspection if needed
  window.AETHER_CONFIG = {
    ARENA_HALF_SIZE,
    PLAYER_HEIGHT,
    GRAVITY,
    WEAPON_CONFIGS
  };

  if (typeof THREE === 'undefined') {
    console.warn('THREE is not loaded; skipping 3D scene initialization.');
    return;
  }

  // --------------------------------------------------------------------------
  // 3. THREE.JS SCENE, RENDERER & LIGHTING SETUP
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('game-canvas');
  if (!canvas) {
    console.warn('Missing #game-canvas element.');
    return;
  }

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050914);
  scene.fog = new THREE.FogExp2(0x060b19, 0.0135);

  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 220);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  function createCyberGridTexture(bgHex, lineHex, accentHex) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 512, 512);

    ctx.fillStyle = 'rgba(255,255,255,0.02)';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillRect(256, 256, 256, 256);

    ctx.strokeStyle = lineHex;
    ctx.lineWidth = 2;
    for (let i = 0; i <= 512; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 508, 508);

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 8;
    return tex;
  }

  const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x0f172a, 0.65);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xe0f2fe, 1.15);
  dirLight.position.set(28, 48, 24);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.width = 2048;
  dirLight.shadow.mapSize.height = 2048;
  dirLight.shadow.camera.near = 5;
  dirLight.shadow.camera.far = 130;
  const shadowBound = 52;
  dirLight.shadow.camera.left = -shadowBound;
  dirLight.shadow.camera.right = shadowBound;
  dirLight.shadow.camera.top = shadowBound;
  dirLight.shadow.camera.bottom = -shadowBound;
  dirLight.shadow.bias = -0.0005;
  scene.add(dirLight);

  const cyanPointLight = new THREE.PointLight(0x06b6d4, 2.2, 45);
  cyanPointLight.position.set(-22, 8, -22);
  scene.add(cyanPointLight);

  const magentaPointLight = new THREE.PointLight(0xd946ef, 2.2, 45);
  magentaPointLight.position.set(22, 8, 22);
  scene.add(magentaPointLight);

  const amberCoreLight = new THREE.PointLight(0xf59e0b, 2.5, 35);
  amberCoreLight.position.set(0, 9, 0);
  scene.add(amberCoreLight);

  // --------------------------------------------------------------------------
  // 4. CYBER-ARENA ARCHITECTURE & COLLISION BOXES
  // --------------------------------------------------------------------------
  const colliders = [];
  const arenaGroup = new THREE.Group();
  scene.add(arenaGroup);

  function addSolidBox(w, h, d, x, y, z, mat, addNeonTrim = false, trimColor = 0x22d3ee) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    arenaGroup.add(mesh);

    if (addNeonTrim) {
      const trimGeo = new THREE.BoxGeometry(w + 0.08, 0.14, d + 0.08);
      const trimMat = new THREE.MeshStandardMaterial({
        color: trimColor,
        emissive: trimColor,
        emissiveIntensity: 1.8,
        roughness: 0.2
      });
      const trim = new THREE.Mesh(trimGeo, trimMat);
      trim.position.set(x, y + h / 2 - 0.12, z);
      arenaGroup.add(trim);
    }

    colliders.push({
      minX: x - w / 2,
      maxX: x + w / 2,
      minY: y - h / 2,
      maxY: y + h / 2,
      minZ: z - d / 2,
      maxZ: z + d / 2
    });
    return mesh;
  }

  function buildArena() {
    const floorTex = createCyberGridTexture('#090f1d', '#162440', '#0ea5e9');
    floorTex.repeat.set(18, 18);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.35,
      metalness: 0.55
    });

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(ARENA_HALF_SIZE * 2, ARENA_HALF_SIZE * 2), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    arenaGroup.add(floor);

    const wallTex = createCyberGridTexture('#0b1326', '#1e293b', '#38bdf8');
    wallTex.repeat.set(12, 3);
    const wallMat = new THREE.MeshStandardMaterial({
      map: wallTex,
      roughness: 0.4,
      metalness: 0.65
    });

    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.3,
      metalness: 0.8
    });

    const platformTex = createCyberGridTexture('#111b33', '#1e3a5f', '#f59e0b');
    platformTex.repeat.set(4, 4);
    const platformMat = new THREE.MeshStandardMaterial({
      map: platformTex,
      roughness: 0.35,
      metalness: 0.6
    });

    const wallH = 14;
    const wallT = 2;
    const s = ARENA_HALF_SIZE;
    addSolidBox(s * 2 + wallT * 2, wallH, wallT, 0, wallH / 2, -s - wallT / 2, wallMat, true, 0x06b6d4);
    addSolidBox(s * 2 + wallT * 2, wallH, wallT, 0, wallH / 2, s + wallT / 2, wallMat, true, 0xd946ef);
    addSolidBox(wallT, wallH, s * 2, -s - wallT / 2, wallH / 2, 0, wallMat, true, 0x06b6d4);
    addSolidBox(wallT, wallH, s * 2, s + wallT / 2, wallH / 2, 0, wallMat, true, 0xd946ef);

    addSolidBox(8, 2.2, 8, 0, 1.1, 0, platformMat, true, 0xf59e0b);
    addSolidBox(4, 1.1, 2.5, 0, 0.55, 5.25, pillarMat, true, 0xf59e0b);
    addSolidBox(4, 1.1, 2.5, 0, 0.55, -5.25, pillarMat, true, 0xf59e0b);
    addSolidBox(2.5, 1.1, 4, 5.25, 0.55, 0, pillarMat, true, 0xf59e0b);
    addSolidBox(2.5, 1.1, 4, -5.25, 0.55, 0, pillarMat, true, 0xf59e0b);

    const coreGeo = new THREE.OctahedronGeometry(1.4, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 2.2,
      wireframe: false,
      roughness: 0.1
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(0, 5.8, 0);
    coreMesh.name = 'arenaCore';
    arenaGroup.add(coreMesh);

    const ringGeo = new THREE.TorusGeometry(2.3, 0.08, 12, 48);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(0, 5.8, 0);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.name = 'arenaRing';
    arenaGroup.add(ringMesh);

    const pillarPositions = [
      [-15, -15, 0x22d3ee],
      [15, -15, 0x22d3ee],
      [-15, 15, 0xe879f9],
      [15, 15, 0xe879f9],
      [-28, 0, 0x38bdf8],
      [28, 0, 0x38bdf8],
      [0, -28, 0xf43f5e],
      [0, 28, 0x22d3ee]
    ];
    pillarPositions.forEach(([px, pz, col]) => {
      addSolidBox(3.2, 6.5, 3.2, px, 3.25, pz, pillarMat, true, col);
    });

    addSolidBox(6, 1.35, 1.4, -9, 0.675, 11, pillarMat, true, 0x22d3ee);
    addSolidBox(6, 1.35, 1.4, 9, 0.675, 11, pillarMat, true, 0x22d3ee);
    addSolidBox(6, 1.35, 1.4, -9, 0.675, -11, pillarMat, true, 0xe879f9);
    addSolidBox(6, 1.35, 1.4, 9, 0.675, -11, pillarMat, true, 0xe879f9);

    const skyGeo = new THREE.SphereGeometry(140, 24, 16);
    const skyMat = new THREE.MeshBasicMaterial({
      color: 0x040711,
      side: THREE.BackSide
    });
    scene.add(new THREE.Mesh(skyGeo, skyMat));

    for (let i = 0; i < 3; i++) {
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(28 + i * 16, 0.18, 8, 64),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x0ea5e9 : 0xc026d3, transparent: true, opacity: 0.35 })
      );
      halo.rotation.x = Math.PI / 2;
      halo.position.y = 26 + i * 8;
      arenaGroup.add(halo);
    }
  }

  buildArena();

  // --------------------------------------------------------------------------
  // 5. 3D FIRST-PERSON WEAPON VIEWMODELS (All 4 Weapon Slots)
  // --------------------------------------------------------------------------
  const weaponRig = new THREE.Group();
  camera.add(weaponRig);

  const viewmodels = {};
  const weaponAnimParts = {
    rifleBolt: null,
    rifleMag: null,
    rifleAmmoBar: null,
    magnumDrum: null,
    magnumHammer: null,
    katanaEdge: null,
    katanaNodes: [],
    bombCoreRing: null,
    bombSpoon: null,
    wristLed: null
  };
  let muzzleFlashMesh = null;
  let muzzleLight = null;

  function createWeaponViewmodels() {
    const gunMetalDark = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.88 });
    const gunMetalMid = new THREE.MeshStandardMaterial({ color: 0x263244, roughness: 0.28, metalness: 0.9 });
    const gunMetalLight = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.22, metalness: 0.94 });
    const polymerGrip = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.78, metalness: 0.15 });
    const brassGoldMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.25, metalness: 0.92 });

    const cyanGlowMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 2.3 });
    const amberGlowMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 2.5 });
    const fuchsiaGlowMat = new THREE.MeshStandardMaterial({ color: 0xf0abfc, emissive: 0xd946ef, emissiveIntensity: 2.6 });
    const magentaCoreMat = new THREE.MeshStandardMaterial({ color: 0xc026d3, emissive: 0xa21caf, emissiveIntensity: 1.8 });
    const roseGlowMat = new THREE.MeshStandardMaterial({ color: 0xfda4af, emissive: 0xf43f5e, emissiveIntensity: 2.5 });
    const redLaserGlowMat = new THREE.MeshStandardMaterial({ color: 0xff2a55, emissive: 0xff0033, emissiveIntensity: 3.0 });

    const flashGeo = new THREE.ConeGeometry(0.13, 0.44, 8);
    flashGeo.rotateX(-Math.PI / 2);
    const flashMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.92 });
    muzzleFlashMesh = new THREE.Mesh(flashGeo, flashMat);
    muzzleFlashMesh.visible = false;

    muzzleLight = new THREE.PointLight(0x38bdf8, 0, 12);

    // SLOT 1: VX-9 PULSE CARBINE
    const rifle = new THREE.Group();
    const rLower = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.11, 0.56), gunMetalDark);
    rLower.position.set(0, -0.01, 0.02);
    const rUpper = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.075, 0.62), gunMetalMid);
    rUpper.position.set(0, 0.068, -0.01);

    const rStockBuffer = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.03, 0.22, 12), gunMetalDark);
    rStockBuffer.rotation.x = Math.PI / 2;
    rStockBuffer.position.set(0, 0.04, 0.36);
    const rStockBody = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.13, 0.22), polymerGrip);
    rStockBody.position.set(0, 0.01, 0.42);

    const rGrip = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.2, 0.092), polymerGrip);
    rGrip.position.set(0, -0.13, 0.14);
    rGrip.rotation.x = -0.26;
    const rTriggerGuard = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.11), gunMetalDark);
    rTriggerGuard.position.set(0, -0.075, 0.04);

    const magGroup = new THREE.Group();
    const rMagShell = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.24, 0.105), gunMetalDark);
    const rMagCore = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.19, 0.055), cyanGlowMat);
    rMagCore.position.set(0, -0.01, 0);
    magGroup.add(rMagShell, rMagCore);
    magGroup.position.set(0, -0.15, -0.1);
    magGroup.rotation.x = 0.2;
    weaponAnimParts.rifleMag = magGroup;

    for (let i = 0; i < 14; i++) {
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.014, 0.022), gunMetalLight);
      tooth.position.set(0, 0.112, -0.28 + i * 0.042);
      rifle.add(tooth);
    }

    const holoHood = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.068, 0.12), gunMetalDark);
    holoHood.position.set(0, 0.15, 0.04);
    const holoGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(0.058, 0.046),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
    );
    holoGlass.position.set(0, 0.152, 0.04);
    const holoReticleRing = new THREE.Mesh(new THREE.RingGeometry(0.011, 0.014, 20), cyanGlowMat);
    holoReticleRing.position.set(0, 0.152, 0.039);
    const holoReticleDot = new THREE.Mesh(new THREE.CircleGeometry(0.003, 10), redLaserGlowMat);
    holoReticleDot.position.set(0, 0.152, 0.038);

    const ammoBarBg = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.012, 0.09), gunMetalDark);
    ammoBarBg.position.set(0, 0.112, 0.17);
    const ammoBarFill = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.014, 0.082), cyanGlowMat);
    ammoBarFill.position.set(0, 0.113, 0.17);
    weaponAnimParts.rifleAmmoBar = ammoBarFill;

    const boltCarrier = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.022, 0.065), gunMetalLight);
    boltCarrier.position.set(0.015, 0.075, -0.05);
    weaponAnimParts.rifleBolt = boltCarrier;

    const shroud = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.095, 0.34), gunMetalMid);
    shroud.position.set(0, 0.045, -0.44);
    for (let v = 0; v < 5; v++) {
      const ventL = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.016, 0.032), cyanGlowMat);
      ventL.position.set(0, 0.048, -0.32 - v * 0.055);
      rifle.add(ventL);
    }

    const foregrip = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.085, 0.11), polymerGrip);
    foregrip.position.set(0, -0.035, -0.44);
    foregrip.rotation.x = 0.48;

    const laserBox = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.048, 0.11), gunMetalDark);
    laserBox.position.set(-0.065, 0.055, -0.46);
    const laserEmitter = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.015, 10), redLaserGlowMat);
    laserEmitter.rotation.x = Math.PI / 2;
    laserEmitter.position.set(-0.065, 0.055, -0.52);

    const rBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.24, 14), gunMetalLight);
    rBarrel.rotation.x = Math.PI / 2;
    rBarrel.position.set(0, 0.048, -0.68);
    const muzzleBrake = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.052, 0.095), gunMetalDark);
    muzzleBrake.position.set(0, 0.048, -0.82);
    const muzzlePort1 = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.02, 0.022), cyanGlowMat);
    muzzlePort1.position.set(0, 0.048, -0.805);
    const muzzlePort2 = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.02, 0.022), cyanGlowMat);
    muzzlePort2.position.set(0, 0.048, -0.84);

    rifle.add(
      rLower, rUpper, rStockBuffer, rStockBody, rGrip, rTriggerGuard,
      magGroup, holoHood, holoGlass, holoReticleRing, holoReticleDot,
      ammoBarBg, ammoBarFill, boltCarrier, shroud, foregrip,
      laserBox, laserEmitter, rBarrel, muzzleBrake, muzzlePort1, muzzlePort2
    );
    rifle.position.set(0.32, -0.28, -0.52);
    viewmodels[1] = rifle;
    weaponRig.add(rifle);

    // SLOT 2: MK-IV RAIL MAGNUM
    const pistol = new THREE.Group();
    const pFrame = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.095, 0.38), gunMetalMid);
    pFrame.position.set(0, 0.035, -0.1);
    const pTopRib = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.025, 0.42), gunMetalLight);
    pTopRib.position.set(0, 0.092, -0.11);

    for (let c = 0; c < 4; c++) {
      const coil = new THREE.Mesh(new THREE.BoxGeometry(0.084, 0.042, 0.026), amberGlowMat);
      coil.position.set(0, 0.045, -0.17 - c * 0.055);
      pistol.add(coil);
    }

    const pUnderRail = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.042, 0.28), gunMetalDark);
    pUnderRail.position.set(0, -0.025, -0.16);
    const pLaserPod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.09, 12), gunMetalDark);
    pLaserPod.rotation.x = Math.PI / 2;
    pLaserPod.position.set(0, -0.045, -0.25);
    const pLaserLens = new THREE.Mesh(new THREE.CircleGeometry(0.012, 10), redLaserGlowMat);
    pLaserLens.position.set(0, -0.045, -0.296);

    const laserGeo = new THREE.CylinderGeometry(0.0035, 0.0035, 22, 6);
    laserGeo.rotateX(Math.PI / 2);
    const laserMat = new THREE.MeshBasicMaterial({ color: 0xff2a55, transparent: true, opacity: 0.42 });
    const laserBeam = new THREE.Mesh(laserGeo, laserMat);
    laserBeam.position.set(0, -0.045, -11.3);

    const drumGroup = new THREE.Group();
    const drumCore = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.054, 0.11, 16), gunMetalDark);
    drumCore.rotation.x = Math.PI / 2;
    drumGroup.add(drumCore);
    for (let k = 0; k < 6; k++) {
      const ang = (k / 6) * Math.PI * 2;
      const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.116, 8), amberGlowMat);
      cell.rotation.x = Math.PI / 2;
      cell.position.set(Math.cos(ang) * 0.032, Math.sin(ang) * 0.032, 0);
      drumGroup.add(cell);
    }
    drumGroup.position.set(0, 0.032, -0.02);
    weaponAnimParts.magnumDrum = drumGroup;

    const hammer = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.045, 0.035), gunMetalLight);
    hammer.position.set(0, 0.088, 0.11);
    hammer.rotation.x = -0.35;
    weaponAnimParts.magnumHammer = hammer;

    const rearSightL = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.024, 0.025), gunMetalDark);
    rearSightL.position.set(-0.02, 0.112, 0.08);
    const rearSightR = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.024, 0.025), gunMetalDark);
    rearSightR.position.set(0.02, 0.112, 0.08);
    const frontSight = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.026, 0.032), amberGlowMat);
    frontSight.position.set(0, 0.112, -0.3);

    const pGrip = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.21, 0.105), polymerGrip);
    pGrip.position.set(0, -0.11, 0.08);
    pGrip.rotation.x = -0.25;
    const pGripInlay = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.13, 0.055), brassGoldMat);
    pGripInlay.position.set(0, -0.11, 0.08);
    pGripInlay.rotation.x = -0.25;

    pistol.add(
      pFrame, pTopRib, pUnderRail, pLaserPod, pLaserLens, laserBeam,
      drumGroup, hammer, rearSightL, rearSightR, frontSight, pGrip, pGripInlay
    );
    pistol.position.set(0.3, -0.27, -0.48);
    pistol.visible = false;
    viewmodels[2] = pistol;
    weaponRig.add(pistol);

    // SLOT 3: AETHER PLASMA KATANA
    const katana = new THREE.Group();
    const hiltCore = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.3, 12), polymerGrip);
    const pommel = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.026, 0.04, 12), gunMetalLight);
    pommel.position.set(0, -0.16, 0);

    for (let w = 0; w < 7; w++) {
      const wrapRing = new THREE.Mesh(new THREE.TorusGeometry(0.027, 0.005, 6, 12), fuchsiaGlowMat);
      wrapRing.rotation.x = Math.PI / 2 + (w % 2 === 0 ? 0.28 : -0.28);
      wrapRing.position.set(0, -0.11 + w * 0.036, 0);
      katana.add(wrapRing);
    }

    const tsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.018, 20), gunMetalMid);
    tsuba.position.set(0, 0.155, 0);
    const tsubaRune = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.006, 8, 24), fuchsiaGlowMat);
    tsubaRune.rotation.x = Math.PI / 2;
    tsubaRune.position.set(0, 0.165, 0);

    const bladeSpine = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.94, 0.032), gunMetalLight);
    bladeSpine.position.set(0, 0.63, 0.012);

    weaponAnimParts.katanaNodes = [];
    for (let n = 0; n < 5; n++) {
      const node = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.028, 0.022), fuchsiaGlowMat);
      node.position.set(0, 0.26 + n * 0.17, 0.014);
      katana.add(node);
      weaponAnimParts.katanaNodes.push(node);
    }

    const bladeInnerPlasma = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.96, 0.026), magentaCoreMat);
    bladeInnerPlasma.position.set(0, 0.64, -0.012);

    const bladeOuterEdge = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.98, 0.016), fuchsiaGlowMat);
    bladeOuterEdge.position.set(0, 0.65, -0.028);
    weaponAnimParts.katanaEdge = bladeOuterEdge;

    const bladeTip = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.11, 4), fuchsiaGlowMat);
    bladeTip.position.set(0, 1.17, -0.012);

    katana.add(hiltCore, pommel, tsuba, tsubaRune, bladeSpine, bladeInnerPlasma, bladeOuterEdge, bladeTip);
    katana.position.set(0.38, -0.34, -0.45);
    katana.rotation.set(0.35, -0.25, 0.28);
    katana.visible = false;
    viewmodels[3] = katana;
    weaponRig.add(katana);

    // SLOT 4: HE-PLASMA ORDNANCE
    const ordnanceGroup = new THREE.Group();
    const grenade = new THREE.Group();
    const gCoreSphere = new THREE.Mesh(new THREE.SphereGeometry(0.088, 18, 18), roseGlowMat);
    const gTopCap = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.088, 0.055, 16), gunMetalDark);
    gTopCap.position.set(0, 0.072, 0);
    const gBotCap = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.068, 0.055, 16), gunMetalDark);
    gBotCap.position.set(0, -0.072, 0);

    for (let r = 0; r < 6; r++) {
      const ang = (r / 6) * Math.PI * 2;
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.14, 0.025), gunMetalLight);
      rib.position.set(Math.cos(ang) * 0.086, 0, Math.sin(ang) * 0.086);
      rib.rotation.y = -ang;
      grenade.add(rib);
    }

    const ledRing = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.008, 8, 24), roseGlowMat);
    ledRing.rotation.x = Math.PI / 2;
    ledRing.position.set(0, 0.048, 0);
    weaponAnimParts.bombCoreRing = ledRing;

    const spoon = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.13, 0.015), gunMetalLight);
    spoon.position.set(0.095, 0.02, 0);
    spoon.rotation.z = -0.22;
    weaponAnimParts.bombSpoon = spoon;

    const pinRing = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.004, 8, 16), brassGoldMat);
    pinRing.position.set(-0.05, 0.105, 0);

    grenade.add(gCoreSphere, gTopCap, gBotCap, ledRing, spoon, pinRing);
    grenade.position.set(0.32, -0.25, -0.44);

    const wristUnit = new THREE.Group();
    const wristCuff = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.11), gunMetalDark);
    const wristScreen = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.045, 0.068), roseGlowMat);
    wristScreen.position.set(0, 0.005, 0);
    weaponAnimParts.wristLed = wristScreen;
    wristUnit.add(wristCuff, wristScreen);
    wristUnit.position.set(-0.34, -0.34, -0.46);
    wristUnit.rotation.set(0.35, 0.4, -0.25);

    ordnanceGroup.add(grenade, wristUnit);
    ordnanceGroup.visible = false;
    viewmodels[4] = ordnanceGroup;
    weaponRig.add(ordnanceGroup);

    muzzleFlashMesh.position.set(0.32, -0.23, -1.35);
    muzzleLight.position.set(0.32, -0.2, -1.4);
    weaponRig.add(muzzleFlashMesh, muzzleLight);
  }

  createWeaponViewmodels();

  // --------------------------------------------------------------------------
  // 6. ENTITIES: ENEMIES, PROJECTILES, BOMBS, PARTICLES & PICKUPS
  // --------------------------------------------------------------------------
  const enemies = [];
  const enemyProjectiles = [];
  const activeBombs = [];
  const tracers = [];
  const particles = [];
  const pickups = [];

  const ENEMY_TYPES = {
    rusher: {
      name: 'CYBER-STALKER',
      hp: 75,
      speed: 5.2,
      damage: 14,
      score: 120,
      color: 0xf43f5e,
      scale: 0.92,
      ranged: false
    },
    trooper: {
      name: 'AEGIS ENFORCER',
      hp: 155,
      speed: 3.1,
      damage: 18,
      score: 220,
      color: 0xf59e0b,
      scale: 1.12,
      ranged: true,
      fireInterval: 2.35
    },
    drone: {
      name: 'VORTEX DRONE',
      hp: 95,
      speed: 3.9,
      damage: 12,
      score: 180,
      color: 0xa855f7,
      scale: 0.95,
      ranged: true,
      flying: true,
      fireInterval: 1.95
    }
  };

  const state = {
    status: 'start',
    playerName: 'OPERATIVE',
    health: 100,
    maxHealth: 100,
    armor: 100,
    maxArmor: 100,
    score: 0,
    kills: 0,
    wave: 1,
    waveInProgress: false,
    waveClearTimer: 0,
    buffs: {
      damageMult: 1.0,
      speedMult: 1.0,
      fireRateMult: 1.0,
      lifeSteal: 0,
      bonusMaxBombs: 0
    },
    currentUpgradeChoices: [],
    pos: new THREE.Vector3(0, PLAYER_HEIGHT, 24),
    vel: new THREE.Vector3(0, 0, 0),
    yaw: 0,
    pitch: 0,
    onGround: true,
    bobTimer: 0,
    screenShake: 0,
    keys: {},
    mouseDown: false,
    currentSlot: 1,
    fireCooldown: 0,
    reloading: false,
    reloadTimer: 0,
    ammo: {
      1: 32,
      2: 8,
      3: 1,
      4: 4
    },
    bombRegenTimer: 0,
    weaponRecoilZ: 0,
    weaponRecoilRot: 0,
    katanaSwingProgress: 0,
    crosshairSpread: 0
  };

  function createEnemyMesh(typeKey) {
    const cfg = ENEMY_TYPES[typeKey];
    const group = new THREE.Group();

    const armorMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.35,
      metalness: 0.8
    });
    const glowMat = new THREE.MeshStandardMaterial({
      color: cfg.color,
      emissive: cfg.color,
      emissiveIntensity: 2.0
    });

    if (typeKey === 'drone') {
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.65, 16, 16), armorMat);
      core.castShadow = true;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), glowMat);
      eye.position.set(0, 0, 0.52);
      const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.35), armorMat);
      wingL.position.set(-0.85, 0.1, 0);
      const wingR = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.35), armorMat);
      wingR.position.set(0.85, 0.1, 0);
      const thruster = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 8, 24), glowMat);
      thruster.rotation.x = Math.PI / 2;
      thruster.position.y = -0.45;
      group.add(core, eye, wingL, wingR, thruster);
    } else {
      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.15, 0.55), armorMat);
      torso.position.y = 1.25;
      torso.castShadow = true;

      const chestCore = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 0.6), glowMat);
      chestCore.position.y = 1.32;

      const head = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.48, 0.52), armorMat);
      head.position.y = 2.12;
      head.castShadow = true;

      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.56), glowMat);
      visor.position.y = 2.14;

      const legL = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.72, 0.32), armorMat);
      legL.position.set(-0.26, 0.36, 0);
      const legR = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.72, 0.32), armorMat);
      legR.position.set(0.26, 0.36, 0);

      const armL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.85, 0.26), armorMat);
      armL.position.set(-0.66, 1.25, 0.15);
      armL.rotation.x = -0.5;
      const armR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.85, 0.26), armorMat);
      armR.position.set(0.66, 1.25, 0.15);
      armR.rotation.x = -0.5;

      group.add(torso, chestCore, head, visor, legL, legR, armL, armR);
    }

    const hbBg = new THREE.Mesh(
      new THREE.PlaneGeometry(1.3, 0.14),
      new THREE.MeshBasicMaterial({ color: 0x0f172a, side: THREE.DoubleSide })
    );
    hbBg.position.y = typeKey === 'drone' ? 1.15 : 2.68;

    const hbFill = new THREE.Mesh(
      new THREE.PlaneGeometry(1.24, 0.09),
      new THREE.MeshBasicMaterial({ color: cfg.color, side: THREE.DoubleSide })
    );
    hbFill.position.set(0, hbBg.position.y, 0.01);
    group.add(hbBg, hbFill);

    group.scale.setScalar(cfg.scale);
    return { group, hbBg, hbFill, glowMat };
  }

  function spawnEnemy(typeKey) {
    const cfg = ENEMY_TYPES[typeKey];
    const { group, hbBg, hbFill, glowMat } = createEnemyMesh(typeKey);

    let spawnPos = new THREE.Vector3();
    for (let attempt = 0; attempt < 15; attempt++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 26 + Math.random() * 14;
      spawnPos.set(Math.cos(angle) * dist, cfg.flying ? 3.2 : 0, Math.sin(angle) * dist);
      if (spawnPos.distanceTo(state.pos) > 16) break;
    }

    group.position.copy(spawnPos);
    scene.add(group);

    const waveScale = 1 + (state.wave - 1) * 0.12;
    enemies.push({
      type: typeKey,
      name: cfg.name,
      mesh: group,
      hbBg,
      hbFill,
      glowMat,
      hp: Math.round(cfg.hp * waveScale),
      maxHp: Math.round(cfg.hp * waveScale),
      speed: cfg.speed * (1 + (state.wave - 1) * 0.03),
      damage: cfg.damage,
      score: cfg.score,
      ranged: !!cfg.ranged,
      flying: !!cfg.flying,
      fireCooldown: 1.0 + Math.random() * 1.5,
      attackCooldown: 0,
      hitFlash: 0,
      bobPhase: Math.random() * Math.PI * 2
    });
  }

  function startWave(waveNum) {
    state.wave = waveNum;
    state.waveInProgress = true;

    const totalEnemies = 5 + waveNum * 3;
    for (let i = 0; i < totalEnemies; i++) {
      const roll = Math.random();
      let type = 'rusher';
      if (waveNum >= 2 && roll > 0.65) type = 'drone';
      if (waveNum >= 2 && roll > 0.35 && roll <= 0.65) type = 'trooper';
      spawnEnemy(type);
    }

    const banner = document.getElementById('wave-banner');
    if (banner) {
      document.getElementById('wave-banner-sub').textContent = `HOSTILES DETECTED: ${totalEnemies}`;
      document.getElementById('wave-banner-title').textContent = `WAVE ${waveNum} INITIATED`;
      banner.classList.remove('opacity-0');
      setTimeout(() => banner.classList.add('opacity-0'), 2800);
    }

    updateHUD();
  }

  function spawnPickup(pos) {
    if (Math.random() > 0.45) return;
    const types = ['health', 'armor', 'bomb'];
    const type = types[Math.floor(Math.random() * types.length)];
    const colorMap = { health: 0x10b981, armor: 0x06b6d4, bomb: 0xf43f5e };

    const mesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.MeshStandardMaterial({
        color: colorMap[type],
        emissive: colorMap[type],
        emissiveIntensity: 1.8
      })
    );
    mesh.position.set(pos.x, 0.9, pos.z);
    scene.add(mesh);
    pickups.push({ type, mesh, life: 25 });
  }

  function spawnParticles(pos, colorHex, count = 16, speed = 8, size = 0.16) {
    const geo = new THREE.BoxGeometry(size, size, size);
    const mat = new THREE.MeshBasicMaterial({ color: colorHex });
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const spd = (0.3 + Math.random() * 0.7) * speed;
      const vel = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * spd,
        Math.abs(Math.cos(phi)) * spd + 2,
        Math.sin(phi) * Math.sin(theta) * spd
      );
      scene.add(mesh);
      particles.push({ mesh, vel, life: 0.45 + Math.random() * 0.35, maxLife: 0.8 });
    }
  }

  function spawnTracer(startPos, endPos, colorHex, thickness = 0.035) {
    const dist = startPos.distanceTo(endPos);
    const geo = new THREE.CylinderGeometry(thickness, thickness, dist, 6);
    geo.rotateX(Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.9 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(startPos).lerp(endPos, 0.5);
    mesh.lookAt(endPos);
    scene.add(mesh);
    tracers.push({ mesh, life: 0.09 });
  }

  // --------------------------------------------------------------------------
  // 7. WEAPON FIRING, MELEE SLASH, AND ARTILLERY BOMB PHYSICS
  // --------------------------------------------------------------------------
  const raycaster = new THREE.Raycaster();

  function getMuzzleWorldPos() {
    const vec = new THREE.Vector3(0.28, -0.2, -1.1);
    vec.applyMatrix4(camera.matrixWorld);
    return vec;
  }

  function triggerHitmarker(isKill = false) {
    sound.playHitmarker(isKill);
    const hm = document.getElementById('hitmarker');
    if (!hm) return;
    hm.classList.toggle('hm-kill', isKill);
    hm.style.opacity = '1';
    hm.style.transform = 'translate(-50%, -50%) rotate(45deg) scale(1.25)';
    setTimeout(() => {
      hm.style.opacity = '0';
      hm.style.transform = 'translate(-50%, -50%) rotate(45deg) scale(1)';
    }, 130);
  }

  function addKillFeed(enemyName, weaponName) {
    const feed = document.getElementById('kill-feed');
    if (!feed) return;
    const item = document.createElement('div');
    item.className = 'glass-panel rounded-lg px-3 py-1.5 text-xs font-semibold flex items-center gap-2 border-rose-500/40 animate-fade-in';
    item.innerHTML = `
      <span class="text-cyan-300 font-orbitron">YOU</span>
      <span class="text-slate-400">[${weaponName}]</span>
      <span class="text-rose-400 font-bold">${enemyName}</span>
    `;
    feed.prepend(item);
    if (feed.children.length > 4) feed.lastChild.remove();
    setTimeout(() => item.remove(), 3500);
  }

  function damageEnemy(enemy, amount, weaponLabel) {
    enemy.hp -= amount;
    enemy.hitFlash = 0.12;
    enemy.glowMat.emissive.setHex(0xffffff);

    const hpRatio = Math.max(0, enemy.hp / enemy.maxHp);
    enemy.hbFill.scale.x = Math.max(0.001, hpRatio);

    if (enemy.hp <= 0) {
      const idx = enemies.indexOf(enemy);
      if (idx !== -1) enemies.splice(idx, 1);

      const deathPos = enemy.mesh.position.clone().add(new THREE.Vector3(0, 1.2, 0));
      spawnParticles(deathPos, ENEMY_TYPES[enemy.type].color, 26, 11, 0.22);
      spawnPickup(enemy.mesh.position);
      scene.remove(enemy.mesh);

      if (state.buffs.lifeSteal > 0) {
        state.health = Math.min(state.maxHealth, state.health + state.buffs.lifeSteal);
      }

      state.kills++;
      const waveBonus = Math.round(enemy.score * (1 + (state.wave - 1) * 0.15));
      state.score += waveBonus;
      triggerHitmarker(true);
      addKillFeed(enemy.name, `${weaponLabel} +${waveBonus}`);
      updateHUD();
    } else {
      triggerHitmarker(false);
    }
  }

  function fireHitscanWeapon(cfg) {
    const spreadX = (Math.random() - 0.5) * cfg.spread;
    const spreadY = (Math.random() - 0.5) * cfg.spread;

    const dir = new THREE.Vector3(spreadX, spreadY, -1).normalize();
    dir.applyQuaternion(camera.quaternion);

    raycaster.set(camera.position, dir);
    raycaster.far = 140;

    const enemyMeshes = enemies.map(e => e.mesh);
    const hits = raycaster.intersectObjects(enemyMeshes, true);

    let endPoint = camera.position.clone().addScaledVector(dir, 95);

    if (hits.length > 0) {
      const firstHit = hits[0];
      endPoint = firstHit.point;

      let hitObj = firstHit.object;
      while (hitObj.parent && !enemyMeshes.includes(hitObj)) {
        hitObj = hitObj.parent;
      }
      const targetEnemy = enemies.find(e => e.mesh === hitObj);
      if (targetEnemy) {
        const localY = firstHit.point.y - targetEnemy.mesh.position.y;
        const isHeadshot = !targetEnemy.flying && localY > 1.85;
        const baseDmg = isHeadshot ? cfg.damage * 1.65 : cfg.damage;
        const finalDmg = Math.round(baseDmg * state.buffs.damageMult);
        damageEnemy(targetEnemy, finalDmg, isHeadshot ? `${cfg.name} CRIT` : cfg.name);
        spawnParticles(firstHit.point, isHeadshot ? 0xfbbf24 : cfg.tracerColor, 10, 6, 0.12);
      }
    } else {
      spawnParticles(endPoint, cfg.tracerColor, 5, 4, 0.08);
    }

    spawnTracer(getMuzzleWorldPos(), endPoint, cfg.tracerColor, cfg.id === 2 ? 0.055 : 0.03);
    muzzleFlashMesh.visible = true;
    muzzleFlashMesh.material.color.setHex(cfg.tracerColor);
    muzzleLight.color.setHex(cfg.tracerColor);
    muzzleLight.intensity = 3.5;
    setTimeout(() => {
      if (muzzleFlashMesh) muzzleFlashMesh.visible = false;
      if (muzzleLight) muzzleLight.intensity = 0;
    }, 45);
  }

  function performMeleeSlash() {
    const cfg = WEAPON_CONFIGS[3];
    sound.playKatanaSlash();
    state.katanaSwingProgress = 1.0;

    const slashPos = camera.position.clone().addScaledVector(
      new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion),
      2.1
    );
    spawnParticles(slashPos, 0xe879f9, 14, 7, 0.14);

    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    let hitAny = false;

    [...enemies].forEach(enemy => {
      const toEnemy = enemy.mesh.position.clone().add(new THREE.Vector3(0, 1.1, 0)).sub(camera.position);
      const dist = toEnemy.length();
      if (dist <= cfg.range) {
        toEnemy.normalize();
        const angleDot = forward.dot(toEnemy);
        if (angleDot > 0.45) {
          damageEnemy(enemy, Math.round(cfg.damage * state.buffs.damageMult), 'PLASMA KATANA');
          spawnParticles(enemy.mesh.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xf0abfc, 16, 8, 0.15);
          hitAny = true;
        }
      }
    });

    if (hitAny) {
      state.screenShake = Math.max(state.screenShake, 0.18);
    }
  }

  function launchArtilleryBomb() {
    if (state.ammo[4] <= 0) return;
    state.ammo[4]--;
    sound.playBombLaunch();
    updateHUD();

    const bombGroup = new THREE.Group();
    const sphere = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.28, 1),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.9 })
    );
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.31, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xf43f5e, wireframe: true })
    );
    const light = new THREE.PointLight(0xf43f5e, 2.5, 9);
    bombGroup.add(sphere, core, light);

    const spawnPos = getMuzzleWorldPos();
    bombGroup.position.copy(spawnPos);
    scene.add(bombGroup);

    const throwDir = new THREE.Vector3(0, 0.18, -1).normalize().applyQuaternion(camera.quaternion);
    const vel = throwDir.multiplyScalar(25).addScaledVector(state.vel, 0.35);

    activeBombs.push({
      mesh: bombGroup,
      vel,
      fuse: 2.1,
      bounces: 0
    });
  }

  function detonateBomb(bomb) {
    const cfg = WEAPON_CONFIGS[4];
    const pos = bomb.mesh.position.clone();
    scene.remove(bomb.mesh);

    sound.playExplosion();
    state.screenShake = Math.max(state.screenShake, 0.65);

    spawnParticles(pos, 0xf43f5e, 42, 18, 0.32);
    spawnParticles(pos, 0xfbbf24, 32, 14, 0.26);
    spawnParticles(pos, 0x38bdf8, 20, 22, 0.18);

    const shockGeo = new THREE.SphereGeometry(1, 20, 20);
    const shockMat = new THREE.MeshBasicMaterial({
      color: 0xfb7185,
      transparent: true,
      opacity: 0.75,
      wireframe: true
    });
    const shockMesh = new THREE.Mesh(shockGeo, shockMat);
    shockMesh.position.copy(pos);
    scene.add(shockMesh);

    let shockScale = 1;
    const expandInterval = setInterval(() => {
      shockScale += 1.6;
      shockMesh.scale.setScalar(shockScale);
      shockMat.opacity -= 0.11;
      if (shockMat.opacity <= 0) {
        clearInterval(expandInterval);
        scene.remove(shockMesh);
      }
    }, 25);

    [...enemies].forEach(enemy => {
      const enemyCenter = enemy.mesh.position.clone().add(new THREE.Vector3(0, 1.0, 0));
      const dist = pos.distanceTo(enemyCenter);
      if (dist <= cfg.blastRadius) {
        const falloff = 1 - (dist / cfg.blastRadius) * 0.55;
        const dmg = Math.round(cfg.damage * falloff * state.buffs.damageMult);
        damageEnemy(enemy, dmg, 'HE-PLASMA BOMB');
      }
    });
  }

  function tryFireWeapon() {
    if (state.status !== 'playing' || state.reloading || state.fireCooldown > 0) return;

    const slot = state.currentSlot;
    const cfg = WEAPON_CONFIGS[slot];

    if (slot === 1 || slot === 2) {
      if (state.ammo[slot] <= 0) {
        startReload();
        return;
      }
      state.ammo[slot]--;
      state.fireCooldown = cfg.fireRate / state.buffs.fireRateMult;
      state.weaponRecoilZ = cfg.recoilKick;
      state.weaponRecoilRot = cfg.recoilKick * 1.4;
      state.pitch = Math.min(Math.PI / 2 - 0.05, state.pitch + cfg.recoilPitch);
      state.crosshairSpread = Math.min(22, state.crosshairSpread + (slot === 2 ? 14 : 6));

      if (slot === 1 && weaponAnimParts.rifleBolt) {
        weaponAnimParts.rifleBolt.position.z = 0.04;
      }
      if (slot === 2) {
        if (weaponAnimParts.magnumDrum) {
          weaponAnimParts.magnumDrum.rotation.z += Math.PI / 3;
        }
        if (weaponAnimParts.magnumHammer) {
          weaponAnimParts.magnumHammer.rotation.x = 0.15;
        }
      }

      if (slot === 1) sound.playRifleShot();
      else sound.playMagnumShot();

      fireHitscanWeapon(cfg);
      updateHUD();

      if (state.ammo[slot] === 0) {
        startReload();
      }
    } else if (slot === 3) {
      state.fireCooldown = cfg.fireRate / state.buffs.fireRateMult;
      state.weaponRecoilZ = -0.25;
      performMeleeSlash();
    } else if (slot === 4) {
      if (state.ammo[4] > 0) {
        state.fireCooldown = cfg.fireRate;
        state.weaponRecoilZ = 0.22;
        launchArtilleryBomb();
      }
    }
  }

  function startReload() {
    const slot = state.currentSlot;
    const cfg = WEAPON_CONFIGS[slot];
    if ((slot !== 1 && slot !== 2) || state.reloading || state.ammo[slot] === cfg.magSize) return;

    state.reloading = true;
    state.reloadTimer = cfg.reloadTime;
    sound.playReload();
    updateHUD();
  }

  function switchWeapon(slot) {
    if (!WEAPON_CONFIGS[slot] || state.currentSlot === slot) return;
    state.currentSlot = slot;
    state.reloading = false;
    state.reloadTimer = 0;
    state.fireCooldown = 0.12;

    Object.keys(viewmodels).forEach(k => {
      viewmodels[k].visible = Number(k) === slot;
    });

    for (let i = 1; i <= 4; i++) {
      const el = document.getElementById(`slot-${i}`);
      if (el) el.classList.toggle('active', i === slot);
    }
    updateHUD();
  }

  // --------------------------------------------------------------------------
  // 8. PLAYER DAMAGE, COLLISION & HUD UPDATES
  // --------------------------------------------------------------------------
  function damagePlayer(amount) {
    if (state.status !== 'playing') return;

    if (state.armor > 0) {
      const absorbed = Math.min(state.armor, Math.ceil(amount * 0.7));
      state.armor -= absorbed;
      amount -= absorbed;
    }
    state.health = Math.max(0, state.health - amount);
    state.screenShake = Math.max(state.screenShake, 0.35);

    const vig = document.getElementById('damage-vignette');
    if (vig) {
      vig.style.opacity = '1';
      setTimeout(() => { vig.style.opacity = '0'; }, 180);
    }

    updateHUD();

    if (state.health <= 0) {
      triggerGameOver();
    }
  }

  function updateHUD() {
    const waveEl = document.getElementById('hud-wave');
    const enemiesEl = document.getElementById('hud-enemies');
    const scoreEl = document.getElementById('hud-score');
    if (waveEl) waveEl.textContent = state.wave;
    if (enemiesEl) enemiesEl.textContent = enemies.length;
    if (scoreEl) scoreEl.textContent = state.score.toLocaleString();

    const hpText = document.getElementById('hud-health-text');
    const hpBar = document.getElementById('hud-health-bar');
    if (hpText) hpText.textContent = Math.ceil(state.health);
    if (hpBar) hpBar.style.width = `${(state.health / state.maxHealth) * 100}%`;

    const arText = document.getElementById('hud-armor-text');
    const arBar = document.getElementById('hud-armor-bar');
    if (arText) arText.textContent = Math.ceil(state.armor);
    if (arBar) arBar.style.width = `${(state.armor / state.maxArmor) * 100}%`;

    const slot = state.currentSlot;
    const cfg = WEAPON_CONFIGS[slot];
    const weaponNameEl = document.getElementById('hud-weapon-name');
    if (weaponNameEl) weaponNameEl.textContent = cfg.name;

    const magEl = document.getElementById('hud-ammo-mag');
    const resEl = document.getElementById('hud-ammo-reserve');
    const hintEl = document.getElementById('hud-reload-hint');
    if (!magEl || !resEl || !hintEl) return;

    if (slot === 1 || slot === 2) {
      magEl.textContent = state.ammo[slot];
      resEl.textContent = '/ ∞';
      hintEl.textContent = state.reloading ? 'RELOADING...' : (state.ammo[slot] <= 5 ? 'LOW AMMO [R]' : 'SYSTEM READY');
      hintEl.className = `text-xs font-semibold h-4 mt-1 tracking-wider uppercase ${state.reloading ? 'text-amber-400 animate-pulse' : 'text-cyan-400'}`;
    } else if (slot === 3) {
      magEl.textContent = '∞';
      resEl.textContent = 'ENERGY';
      hintEl.textContent = 'CQC LETHAL SLASH';
      hintEl.className = 'text-xs font-semibold text-fuchsia-400 h-4 mt-1 tracking-wider uppercase';
    } else if (slot === 4) {
      const effectiveMaxBombs = cfg.maxBombs + state.buffs.bonusMaxBombs;
      magEl.textContent = state.ammo[4];
      resEl.textContent = `/ ${effectiveMaxBombs}`;
      hintEl.textContent = state.ammo[4] < effectiveMaxBombs
        ? `FABRICATING BOMB (${Math.ceil(cfg.regenTime - state.bombRegenTimer)}S)`
        : 'ORDNANCE MAXED';
      hintEl.className = 'text-xs font-semibold text-rose-400 h-4 mt-1 tracking-wider uppercase';
    }
  }

  function resolvePlayerCollisions(prevPos) {
    const radius = 0.55;
    const limit = ARENA_HALF_SIZE - radius;
    state.pos.x = Math.max(-limit, Math.min(limit, state.pos.x));
    state.pos.z = Math.max(-limit, Math.min(limit, state.pos.z));

    let groundY = 0;

    for (const box of colliders) {
      const withinX = state.pos.x + radius > box.minX && state.pos.x - radius < box.maxX;
      const withinZ = state.pos.z + radius > box.minZ && state.pos.z - radius < box.maxZ;

      if (withinX && withinZ) {
        const feetY = state.pos.y - PLAYER_HEIGHT;
        const prevFeetY = prevPos.y - PLAYER_HEIGHT;

        if (prevFeetY >= box.maxY - 0.65 && feetY <= box.maxY) {
          groundY = Math.max(groundY, box.maxY);
        } else if (feetY < box.maxY - 0.1 && state.pos.y > box.minY) {
          const overlapLeft = (state.pos.x + radius) - box.minX;
          const overlapRight = box.maxX - (state.pos.x - radius);
          const overlapFront = (state.pos.z + radius) - box.minZ;
          const overlapBack = box.maxZ - (state.pos.z - radius);

          const minOverlap = Math.min(overlapLeft, overlapRight, overlapFront, overlapBack);
          if (minOverlap === overlapLeft) state.pos.x = box.minX - radius;
          else if (minOverlap === overlapRight) state.pos.x = box.maxX + radius;
          else if (minOverlap === overlapFront) state.pos.z = box.minZ - radius;
          else if (minOverlap === overlapBack) state.pos.z = box.maxZ + radius;
        }
      }
    }

    if (state.pos.y - PLAYER_HEIGHT <= groundY) {
      state.pos.y = groundY + PLAYER_HEIGHT;
      state.vel.y = 0;
      state.onGround = true;
    } else {
      state.onGround = false;
    }
  }

  // --------------------------------------------------------------------------
  // 9. MAIN SIMULATION UPDATE LOOP & INTER-WAVE POWER-UPS
  // --------------------------------------------------------------------------
  const clock = new THREE.Clock();

  function updateSimulation(dt) {
    const core = arenaGroup.getObjectByName('arenaCore');
    const ring = arenaGroup.getObjectByName('arenaRing');
    if (core) {
      core.rotation.y += dt * 1.2;
      core.rotation.x += dt * 0.6;
    }
    if (ring) {
      ring.rotation.z += dt * 0.9;
      ring.rotation.x = Math.PI / 2 + Math.sin(clock.elapsedTime * 1.5) * 0.25;
    }

    if (state.status !== 'playing') return;

    if (state.fireCooldown > 0) state.fireCooldown -= dt;

    if (state.reloading) {
      state.reloadTimer -= dt;
      if (state.reloadTimer <= 0) {
        state.reloading = false;
        state.ammo[state.currentSlot] = WEAPON_CONFIGS[state.currentSlot].magSize;
        updateHUD();
      }
    }

    const bombCfg = WEAPON_CONFIGS[4];
    const effectiveMaxBombs = bombCfg.maxBombs + state.buffs.bonusMaxBombs;
    if (state.ammo[4] < effectiveMaxBombs) {
      state.bombRegenTimer += dt;
      if (state.bombRegenTimer >= bombCfg.regenTime) {
        state.bombRegenTimer = 0;
        state.ammo[4]++;
        if (state.currentSlot === 4) updateHUD();
      } else if (state.currentSlot === 4) {
        updateHUD();
      }
    }

    if (state.mouseDown && WEAPON_CONFIGS[state.currentSlot].auto) {
      tryFireWeapon();
    }

    const isSprinting = !!state.keys['ShiftLeft'] || !!state.keys['ShiftRight'];
    const meleeSpeedBonus = state.currentSlot === 3 ? 1.18 : 1.0;
    const moveSpeed = (isSprinting ? 14.5 : 9.8) * meleeSpeedBonus * state.buffs.speedMult;
    const forward = new THREE.Vector3(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
    const right = new THREE.Vector3(Math.cos(state.yaw), 0, -Math.sin(state.yaw));
    const moveDir = new THREE.Vector3(0, 0, 0);

    if (state.keys['KeyW'] || state.keys['ArrowUp']) moveDir.add(forward);
    if (state.keys['KeyS'] || state.keys['ArrowDown']) moveDir.sub(forward);
    if (state.keys['KeyD'] || state.keys['ArrowRight']) moveDir.add(right);
    if (state.keys['KeyA'] || state.keys['ArrowLeft']) moveDir.sub(right);

    if (moveDir.lengthSq() > 0) {
      moveDir.normalize();
      state.bobTimer += dt * (isSprinting ? 13 : 9);
      state.crosshairSpread = Math.min(18, state.crosshairSpread + dt * 28);
    } else {
      state.crosshairSpread = Math.max(0, state.crosshairSpread - dt * 45);
    }

    state.vel.x = THREE.MathUtils.lerp(state.vel.x, moveDir.x * moveSpeed, dt * 12);
    state.vel.z = THREE.MathUtils.lerp(state.vel.z, moveDir.z * moveSpeed, dt * 12);

    if (state.keys['Space'] && state.onGround) {
      state.vel.y = 10.2;
      state.onGround = false;
    }

    state.vel.y -= GRAVITY * dt;

    const prevPos = state.pos.clone();
    state.pos.addScaledVector(state.vel, dt);
    resolvePlayerCollisions(prevPos);

    camera.position.copy(state.pos);
    if (state.onGround && moveDir.lengthSq() > 0) {
      camera.position.y += Math.sin(state.bobTimer) * 0.065;
    }

    if (state.screenShake > 0) {
      camera.position.x += (Math.random() - 0.5) * state.screenShake;
      camera.position.y += (Math.random() - 0.5) * state.screenShake;
      state.screenShake = Math.max(0, state.screenShake - dt * 2.4);
    }

    camera.rotation.y = state.yaw;
    camera.rotation.x = state.pitch;

    state.weaponRecoilZ = THREE.MathUtils.lerp(state.weaponRecoilZ, 0, dt * 14);
    state.weaponRecoilRot = THREE.MathUtils.lerp(state.weaponRecoilRot, 0, dt * 14);

    weaponRig.position.z = state.weaponRecoilZ;
    weaponRig.rotation.x = state.weaponRecoilRot - (state.reloading ? 0.55 : 0);
    weaponRig.position.x = Math.cos(state.bobTimer * 0.5) * 0.012;
    weaponRig.position.y = Math.abs(Math.sin(state.bobTimer * 0.5)) * -0.012;

    if (weaponAnimParts.rifleBolt) {
      weaponAnimParts.rifleBolt.position.z = THREE.MathUtils.lerp(weaponAnimParts.rifleBolt.position.z, -0.05, dt * 22);
    }
    if (weaponAnimParts.rifleMag) {
      const targetMagY = (state.currentSlot === 1 && state.reloading) ? -0.34 : -0.15;
      weaponAnimParts.rifleMag.position.y = THREE.MathUtils.lerp(weaponAnimParts.rifleMag.position.y, targetMagY, dt * 12);
    }
    if (weaponAnimParts.rifleAmmoBar) {
      const ammoFrac = Math.max(0.02, state.ammo[1] / WEAPON_CONFIGS[1].magSize);
      weaponAnimParts.rifleAmmoBar.scale.x = ammoFrac;
    }

    if (weaponAnimParts.magnumHammer) {
      weaponAnimParts.magnumHammer.rotation.x = THREE.MathUtils.lerp(weaponAnimParts.magnumHammer.rotation.x, -0.35, dt * 12);
    }

    if (state.currentSlot === 3) {
      const katana = viewmodels[3];
      const pulse = 1.8 + Math.sin(clock.elapsedTime * 7) * 0.7;
      if (weaponAnimParts.katanaEdge) {
        weaponAnimParts.katanaEdge.material.emissiveIntensity = pulse;
      }
      if (state.katanaSwingProgress > 0) {
        state.katanaSwingProgress = Math.max(0, state.katanaSwingProgress - dt * 4.2);
        const swing = Math.sin(state.katanaSwingProgress * Math.PI);
        katana.rotation.set(0.35 + swing * 1.35, -0.25 + swing * 1.4, 0.28 - swing * 1.6);
        katana.position.set(0.38 - swing * 0.55, -0.34 + swing * 0.15, -0.45 - swing * 0.25);
      } else {
        katana.rotation.set(0.35, -0.25, 0.28);
        katana.position.set(0.38, -0.34, -0.45);
      }
    }

    if (state.currentSlot === 4) {
      const pulseRate = state.ammo[4] > 0 ? 8 : 2;
      const glowVal = 1.6 + Math.sin(clock.elapsedTime * pulseRate) * 0.9;
      if (weaponAnimParts.bombCoreRing) {
        weaponAnimParts.bombCoreRing.material.emissiveIntensity = glowVal;
      }
      if (weaponAnimParts.wristLed) {
        weaponAnimParts.wristLed.material.emissiveIntensity = glowVal;
      }
    }

    const spreadPx = Math.round(state.crosshairSpread);
    const chTop = document.getElementById('ch-top');
    const chBottom = document.getElementById('ch-bottom');
    const chLeft = document.getElementById('ch-left');
    const chRight = document.getElementById('ch-right');
    if (chTop) chTop.style.transform = `translateY(${-spreadPx}px)`;
    if (chBottom) chBottom.style.transform = `translateY(${spreadPx}px)`;
    if (chLeft) chLeft.style.transform = `translateX(${-spreadPx}px)`;
    if (chRight) chRight.style.transform = `translateX(${spreadPx}px)`;

    for (const enemy of enemies) {
      if (enemy.hitFlash > 0) {
        enemy.hitFlash -= dt;
        if (enemy.hitFlash <= 0) {
          enemy.glowMat.emissive.setHex(ENEMY_TYPES[enemy.type].color);
        }
      }

      const toPlayer = new THREE.Vector3(
        state.pos.x - enemy.mesh.position.x,
        0,
        state.pos.z - enemy.mesh.position.z
      );
      const dist = toPlayer.length();
      if (dist > 0.01) toPlayer.normalize();

      enemy.mesh.lookAt(state.pos.x, enemy.mesh.position.y, state.pos.z);
      enemy.hbBg.lookAt(camera.position);
      enemy.hbFill.lookAt(camera.position);

      if (enemy.flying) {
        enemy.bobPhase += dt * 3.5;
        enemy.mesh.position.y = 2.8 + Math.sin(enemy.bobPhase) * 0.35;
      }

      const preferredDist = enemy.ranged ? 14 : 1.9;
      if (dist > preferredDist) {
        enemy.mesh.position.x += toPlayer.x * enemy.speed * dt;
        enemy.mesh.position.z += toPlayer.z * enemy.speed * dt;
      }

      if (enemy.attackCooldown > 0) enemy.attackCooldown -= dt;
      if (dist < 2.3 && enemy.attackCooldown <= 0) {
        enemy.attackCooldown = 1.1;
        damagePlayer(enemy.damage);
      }

      if (enemy.ranged && dist < 38) {
        enemy.fireCooldown -= dt;
        if (enemy.fireCooldown <= 0) {
          enemy.fireCooldown = ENEMY_TYPES[enemy.type].fireInterval;
          const origin = enemy.mesh.position.clone().add(new THREE.Vector3(0, enemy.flying ? 0 : 1.5, 0));
          const target = state.pos.clone().add(new THREE.Vector3(0, -0.35, 0));
          const boltDir = target.sub(origin).normalize();

          const boltMesh = new THREE.Mesh(
            new THREE.SphereGeometry(0.18, 8, 8),
            new THREE.MeshBasicMaterial({ color: ENEMY_TYPES[enemy.type].color })
          );
          boltMesh.position.copy(origin);
          scene.add(boltMesh);
          enemyProjectiles.push({ mesh: boltMesh, vel: boltDir.multiplyScalar(22), damage: enemy.damage, life: 3.0 });
        }
      }
    }

    for (let i = enemyProjectiles.length - 1; i >= 0; i--) {
      const proj = enemyProjectiles[i];
      proj.life -= dt;
      proj.mesh.position.addScaledVector(proj.vel, dt);

      if (proj.mesh.position.distanceTo(state.pos) < 1.15) {
        damagePlayer(proj.damage);
        spawnParticles(proj.mesh.position, 0xf43f5e, 8, 5, 0.12);
        scene.remove(proj.mesh);
        enemyProjectiles.splice(i, 1);
        continue;
      }

      if (proj.life <= 0 || Math.abs(proj.mesh.position.x) > ARENA_HALF_SIZE || Math.abs(proj.mesh.position.z) > ARENA_HALF_SIZE) {
        scene.remove(proj.mesh);
        enemyProjectiles.splice(i, 1);
      }
    }

    for (let i = activeBombs.length - 1; i >= 0; i--) {
      const bomb = activeBombs[i];
      bomb.fuse -= dt;
      bomb.vel.y -= GRAVITY * 0.85 * dt;
      bomb.mesh.position.addScaledVector(bomb.vel, dt);
      bomb.mesh.rotation.x += dt * 8;
      bomb.mesh.rotation.z += dt * 6;

      if (bomb.mesh.position.y <= 0.3) {
        bomb.mesh.position.y = 0.3;
        bomb.vel.y = Math.abs(bomb.vel.y) * 0.48;
        bomb.vel.x *= 0.72;
        bomb.vel.z *= 0.72;
      }
      if (Math.abs(bomb.mesh.position.x) > ARENA_HALF_SIZE - 0.5) {
        bomb.vel.x *= -0.6;
        bomb.mesh.position.x = Math.sign(bomb.mesh.position.x) * (ARENA_HALF_SIZE - 0.5);
      }
      if (Math.abs(bomb.mesh.position.z) > ARENA_HALF_SIZE - 0.5) {
        bomb.vel.z *= -0.6;
        bomb.mesh.position.z = Math.sign(bomb.mesh.position.z) * (ARENA_HALF_SIZE - 0.5);
      }

      let directHit = false;
      for (const enemy of enemies) {
        const center = enemy.mesh.position.clone().add(new THREE.Vector3(0, 1.1, 0));
        if (bomb.mesh.position.distanceTo(center) < 1.65) {
          directHit = true;
          break;
        }
      }

      if (bomb.fuse <= 0 || directHit) {
        detonateBomb(bomb);
        activeBombs.splice(i, 1);
      }
    }

    for (let i = tracers.length - 1; i >= 0; i--) {
      tracers[i].life -= dt;
      if (tracers[i].life <= 0) {
        scene.remove(tracers[i].mesh);
        tracers.splice(i, 1);
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.vel.y -= GRAVITY * 0.6 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.scale.setScalar(Math.max(0.01, p.life / p.maxLife));
      if (p.life <= 0) {
        scene.remove(p.mesh);
        particles.splice(i, 1);
      }
    }

    for (let i = pickups.length - 1; i >= 0; i--) {
      const pk = pickups[i];
      pk.life -= dt;
      pk.mesh.rotation.y += dt * 2.5;
      pk.mesh.position.y = 0.9 + Math.sin(clock.elapsedTime * 4 + i) * 0.15;

      if (pk.mesh.position.distanceTo(state.pos) < 2.2) {
        sound.playPickup();
        const effectiveMaxBombs = WEAPON_CONFIGS[4].maxBombs + state.buffs.bonusMaxBombs;
        if (pk.type === 'health') state.health = Math.min(state.maxHealth, state.health + 30);
        if (pk.type === 'armor') state.armor = Math.min(state.maxArmor, state.armor + 40);
        if (pk.type === 'bomb') state.ammo[4] = Math.min(effectiveMaxBombs, state.ammo[4] + 2);
        updateHUD();
        scene.remove(pk.mesh);
        pickups.splice(i, 1);
        continue;
      }

      if (pk.life <= 0) {
        scene.remove(pk.mesh);
        pickups.splice(i, 1);
      }
    }

    if (state.waveInProgress && enemies.length === 0) {
      state.waveInProgress = false;
      state.waveClearTimer = 0.9;
      sound.playPickup();
    } else if (!state.waveInProgress && enemies.length === 0 && state.status === 'playing') {
      state.waveClearTimer -= dt;
      if (state.waveClearTimer <= 0) {
        openUpgradeScreen();
      }
    }
  }

  const UPGRADE_POOL = [
    {
      id: 'titan_vitality',
      tag: 'LIFE BUFF',
      tagColor: 'text-emerald-300 border-emerald-400/40 bg-emerald-500/20',
      borderHover: 'hover:border-emerald-400',
      title: 'TITAN VITALITY CORE',
      desc: '+35 Max Vitality & instantly restores +65 HP.',
      apply: () => {
        state.maxHealth += 35;
        state.health = Math.min(state.maxHealth, state.health + 65);
      }
    },
    {
      id: 'aegis_capacitor',
      tag: 'SHIELD BUFF',
      tagColor: 'text-cyan-300 border-cyan-400/40 bg-cyan-500/20',
      borderHover: 'hover:border-cyan-400',
      title: 'AEGIS OVER-CAPACITOR',
      desc: '+40 Max Shield & fully recharges Aegis Shield to 100%.',
      apply: () => {
        state.maxArmor += 40;
        state.armor = state.maxArmor;
      }
    },
    {
      id: 'nano_siphon',
      tag: 'LIFE STEAL',
      tagColor: 'text-rose-300 border-rose-400/40 bg-rose-500/20',
      borderHover: 'hover:border-rose-400',
      title: 'NANO-SIPHON MATRIX',
      desc: 'Heal +8 Vitality on every enemy elimination (+25 HP now).',
      apply: () => {
        state.buffs.lifeSteal += 8;
        state.health = Math.min(state.maxHealth, state.health + 25);
      }
    },
    {
      id: 'plasma_overcharge',
      tag: 'OFFENSE',
      tagColor: 'text-amber-300 border-amber-400/40 bg-amber-500/20',
      borderHover: 'hover:border-amber-400',
      title: 'PLASMA OVERCHARGE',
      desc: '+22% Damage across all Primary, Secondary, Melee & Bomb weapons.',
      apply: () => {
        state.buffs.damageMult = Number((state.buffs.damageMult + 0.22).toFixed(2));
      }
    },
    {
      id: 'rapid_cycler',
      tag: 'FIRE RATE',
      tagColor: 'text-sky-300 border-sky-400/40 bg-sky-500/20',
      borderHover: 'hover:border-sky-400',
      title: 'HYPER-CYCLER BOLT',
      desc: '+20% Fire Rate & Katana Swing Speed.',
      apply: () => {
        state.buffs.fireRateMult = Number((state.buffs.fireRateMult + 0.20).toFixed(2));
      }
    },
    {
      id: 'kinetic_servos',
      tag: 'MOBILITY',
      tagColor: 'text-fuchsia-300 border-fuchsia-400/40 bg-fuchsia-500/20',
      borderHover: 'hover:border-fuchsia-400',
      title: 'KINETIC THRUSTER SERVOS',
      desc: '+16% Movement & Sprint Speed + restores 30 Shield.',
      apply: () => {
        state.buffs.speedMult = Number((state.buffs.speedMult + 0.16).toFixed(2));
        state.armor = Math.min(state.maxArmor, state.armor + 30);
      }
    },
    {
      id: 'ordnance_rack',
      tag: 'ARTILLERY',
      tagColor: 'text-orange-300 border-orange-400/40 bg-orange-500/20',
      borderHover: 'hover:border-orange-400',
      title: 'HEAVY ORDNANCE RACK',
      desc: '+2 Max HE-Plasma Bombs & refills your entire bomb stock.',
      apply: () => {
        state.buffs.bonusMaxBombs += 2;
        state.ammo[4] = WEAPON_CONFIGS[4].maxBombs + state.buffs.bonusMaxBombs;
      }
    }
  ];

  function openUpgradeScreen() {
    state.status = 'upgrading';
    state.mouseDown = false;
    if (document.pointerLockElement === canvas) {
      document.exitPointerLock();
    }

    const clearedEl = document.getElementById('upg-cleared-wave');
    const nextEl = document.getElementById('upg-next-wave');
    if (clearedEl) clearedEl.textContent = state.wave;
    if (nextEl) nextEl.textContent = state.wave + 1;

    const shuffled = [...UPGRADE_POOL].sort(() => Math.random() - 0.5);
    state.currentUpgradeChoices = shuffled.slice(0, 3);

    const container = document.getElementById('upgrade-cards-container');
    if (!container) return;
    container.innerHTML = '';

    state.currentUpgradeChoices.forEach((upg, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `upgrade-card bg-slate-900/90 border border-slate-700 ${upg.borderHover} rounded-xl p-5 flex flex-col justify-between text-left cursor-pointer`;
      card.innerHTML = `
        <div>
          <div class="flex justify-between items-center mb-3">
            <span class="px-2.5 py-0.5 rounded text-[11px] font-orbitron font-bold border ${upg.tagColor}">${upg.tag}</span>
            <span class="font-orbitron text-xs text-slate-400 border border-slate-600 rounded px-2 py-0.5">[${idx + 1}]</span>
          </div>
          <div class="font-orbitron text-lg font-black text-white mb-2">${upg.title}</div>
          <p class="text-slate-300 text-sm leading-relaxed">${upg.desc}</p>
        </div>
        <div class="mt-5 pt-3 border-t border-slate-800 text-xs font-orbitron font-bold text-cyan-300 uppercase tracking-wider">
          EQUIP AUGMENTATION →
        </div>
      `;
      card.addEventListener('click', () => selectUpgrade(idx));
      container.appendChild(card);
    });

    const chWrapper = document.getElementById('crosshair-wrapper');
    const upgScreen = document.getElementById('upgrade-screen');
    if (chWrapper) chWrapper.classList.add('hidden');
    if (upgScreen) upgScreen.classList.remove('hidden');
  }

  function selectUpgrade(index) {
    if (state.status !== 'upgrading') return;
    const chosen = state.currentUpgradeChoices[index];
    if (!chosen) return;

    chosen.apply();
    state.score += state.wave * 250;
    sound.playPickup();
    updateHUD();

    const upgScreen = document.getElementById('upgrade-screen');
    if (upgScreen) upgScreen.classList.add('hidden');
    startWave(state.wave + 1);
    engagePointerLock();
  }

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    updateSimulation(dt);
    renderer.render(scene, camera);
  }

  // --------------------------------------------------------------------------
  // 10. POINTER LOCK, INPUT LISTENERS & GAME LIFECYCLE CONTROLS
  // --------------------------------------------------------------------------
  function clearArenaEntities() {
    while (enemies.length > 0) {
      const e = enemies.pop();
      scene.remove(e.mesh);
    }
    while (enemyProjectiles.length > 0) {
      const p = enemyProjectiles.pop();
      scene.remove(p.mesh);
    }
    while (activeBombs.length > 0) {
      const b = activeBombs.pop();
      scene.remove(b.mesh);
    }
    while (tracers.length > 0) {
      const t = tracers.pop();
      scene.remove(t.mesh);
    }
    while (particles.length > 0) {
      const pt = particles.pop();
      scene.remove(pt.mesh);
    }
    while (pickups.length > 0) {
      const pk = pickups.pop();
      scene.remove(pk.mesh);
    }
  }

  function resetGame() {
    clearArenaEntities();
    state.maxHealth = 100;
    state.health = 100;
    state.maxArmor = 100;
    state.armor = 100;
    state.score = 0;
    state.kills = 0;
    state.wave = 1;
    state.buffs = {
      damageMult: 1.0,
      speedMult: 1.0,
      fireRateMult: 1.0,
      lifeSteal: 0,
      bonusMaxBombs: 0
    };
    state.pos.set(0, PLAYER_HEIGHT, 24);
    state.vel.set(0, 0, 0);
    state.yaw = 0;
    state.pitch = 0;
    state.reloading = false;
    state.ammo = { 1: 32, 2: 8, 3: 1, 4: 4 };
    state.bombRegenTimer = 0;

    switchWeapon(1);
    startWave(1);
    updateHUD();
  }

  function engagePointerLock() {
    sound.init();
    if (canvas.requestPointerLock) {
      try {
        const promise = canvas.requestPointerLock();
        if (promise && typeof promise.catch === 'function') {
          promise.catch(() => {});
        }
      } catch (err) {
        console.warn('Pointer lock unavailable:', err);
      }
    }
  }

  async function submitFinalScore(playerName, score) {
    const statusEl = document.getElementById('score-submit-status');
    if (statusEl) {
      statusEl.textContent = 'TRANSMITTING SCORE TO LEADERBOARD...';
      statusEl.className = 'text-xs font-orbitron tracking-wider text-cyan-400 mb-5 h-4';
    }

    try {
      const response = await fetch('https://ai-club-arcade.vercel.app/api/scores', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          playerName: playerName,
          score: Number(score)
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      if (statusEl) {
        statusEl.textContent = 'SCORE RECORDED TO ARCADE DATABASE';
        statusEl.className = 'text-xs font-orbitron tracking-wider text-emerald-400 mb-5 h-4';
      }
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = 'SCORE TRANSMISSION FAILED';
        statusEl.className = 'text-xs font-orbitron tracking-wider text-rose-400 mb-5 h-4';
      }
    }
  }

  function triggerGameOver() {
    state.status = 'gameover';
    if (document.pointerLockElement === canvas && document.exitPointerLock) {
      document.exitPointerLock();
    }
    const nameInput = document.getElementById('player-name-input');
    const rawName = ((nameInput && nameInput.value) || '').trim();
    state.playerName = rawName || 'OPERATIVE';
    const finalNumericScore = Math.round(Number(state.score) || 0);

    const hudEl = document.getElementById('hud');
    const chEl = document.getElementById('crosshair-wrapper');
    const goNameEl = document.getElementById('go-player-name');
    const goWaveEl = document.getElementById('go-wave');
    const goKillsEl = document.getElementById('go-kills');
    const goScoreEl = document.getElementById('go-score');
    const goScreenEl = document.getElementById('gameover-screen');

    if (hudEl) hudEl.classList.add('hidden');
    if (chEl) chEl.classList.add('hidden');
    if (goNameEl) goNameEl.textContent = state.playerName;
    if (goWaveEl) goWaveEl.textContent = state.wave;
    if (goKillsEl) goKillsEl.textContent = state.kills;
    if (goScoreEl) goScoreEl.textContent = finalNumericScore.toLocaleString();
    if (goScreenEl) goScreenEl.classList.remove('hidden');

    submitFinalScore(state.playerName, finalNumericScore);
  }

  document.addEventListener('pointerlockchange', () => {
    const startScreen = document.getElementById('start-screen');
    const pauseScreen = document.getElementById('pause-screen');
    const goScreen = document.getElementById('gameover-screen');
    const upgScreen = document.getElementById('upgrade-screen');
    const hudEl = document.getElementById('hud');
    const chEl = document.getElementById('crosshair-wrapper');

    if (document.pointerLockElement === canvas) {
      state.status = 'playing';
      if (startScreen) startScreen.classList.add('hidden');
      if (pauseScreen) pauseScreen.classList.add('hidden');
      if (goScreen) goScreen.classList.add('hidden');
      if (upgScreen) upgScreen.classList.add('hidden');
      if (hudEl) hudEl.classList.remove('hidden');
      if (chEl) chEl.classList.remove('hidden');
    } else if (state.status === 'playing') {
      state.status = 'paused';
      state.mouseDown = false;
      if (pauseScreen) pauseScreen.classList.remove('hidden');
      if (chEl) chEl.classList.add('hidden');
    }
  });

  document.addEventListener('mousemove', (e) => {
    if (state.status !== 'playing') return;
    const sensitivity = 0.0021;
    state.yaw -= e.movementX * sensitivity;
    state.pitch -= e.movementY * sensitivity;
    state.pitch = Math.max(-Math.PI / 2 + 0.06, Math.min(Math.PI / 2 - 0.06, state.pitch));
  });

  document.addEventListener('mousedown', (e) => {
    if (state.status !== 'playing') return;
    if (e.button === 0) {
      state.mouseDown = true;
      tryFireWeapon();
    }
  });

  document.addEventListener('mouseup', (e) => {
    if (e.button === 0) state.mouseDown = false;
  });

  document.addEventListener('wheel', (e) => {
    if (state.status !== 'playing') return;
    const dir = e.deltaY > 0 ? 1 : -1;
    let next = state.currentSlot + dir;
    if (next > 4) next = 1;
    if (next < 1) next = 4;
    switchWeapon(next);
  });

  document.addEventListener('keydown', (e) => {
    state.keys[e.code] = true;

    if (state.status === 'upgrading') {
      if (e.code === 'Digit1') selectUpgrade(0);
      if (e.code === 'Digit2') selectUpgrade(1);
      if (e.code === 'Digit3') selectUpgrade(2);
      return;
    }

    if (state.status !== 'playing') return;

    if (e.code === 'Digit1') switchWeapon(1);
    if (e.code === 'Digit2') switchWeapon(2);
    if (e.code === 'Digit3') switchWeapon(3);
    if (e.code === 'Digit4') switchWeapon(4);
    if (e.code === 'KeyR') startReload();
    if (e.code === 'KeyG' && state.ammo[4] > 0 && state.fireCooldown <= 0) {
      state.fireCooldown = 0.5;
      launchArtilleryBomb();
    }
  });

  document.addEventListener('keyup', (e) => {
    state.keys[e.code] = false;
  });

  const btnDeploy = document.getElementById('btn-deploy');
  const btnResume = document.getElementById('btn-resume');
  const btnRestartPause = document.getElementById('btn-restart-pause');
  const btnReplay = document.getElementById('btn-replay');

  if (btnDeploy) {
    btnDeploy.addEventListener('click', () => {
      resetGame();
      engagePointerLock();
    });
  }
  if (btnResume) {
    btnResume.addEventListener('click', () => {
      engagePointerLock();
    });
  }
  if (btnRestartPause) {
    btnRestartPause.addEventListener('click', () => {
      resetGame();
      engagePointerLock();
    });
  }
  if (btnReplay) {
    btnReplay.addEventListener('click', () => {
      resetGame();
      engagePointerLock();
    });
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  window.addEventListener('load', () => {
    animate();
  });
})();