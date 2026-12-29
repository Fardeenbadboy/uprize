/* =====================================================================
   UPRIZE (uprize.in) — Minimal Sculptural Three.js Animations
   Clean, uncluttered, museum-grade obsidian + champagne-gold motion.
   ===================================================================== */
(function () {
  if (typeof THREE === 'undefined') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const GOLD = 0xd6b67d;
  const GOLD_SOFT = 0xf0d9a8;
  const DARK = 0x16161b;
  const WHITE = 0xf4f3ef;

  try {
    const c = document.createElement('canvas');
    if (!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')))) return;
  } catch { return; }

  /* -------------------------------------------------------------------
     1. HERO: Single Serene Floating Brand Core + Precision Gold Ring
     ------------------------------------------------------------------- */
  const heroMount = document.getElementById('hero3d');
  if (heroMount) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, heroMount.clientWidth / Math.max(heroMount.clientHeight, 1), 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(heroMount.clientWidth, heroMount.clientHeight);
    heroMount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const key = new THREE.DirectionalLight(GOLD_SOFT, 2.2);
    key.position.set(5, 5, 6);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x9fb8ff, 0.55);
    fill.position.set(-5, -3, -3);
    scene.add(fill);

    const group = new THREE.Group();
    scene.add(group);

    const matDark = new THREE.MeshStandardMaterial({ color: DARK, metalness: 0.78, roughness: 0.24 });
    const matGold = new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0.9, roughness: 0.18 });
    const matEdge = new THREE.MeshBasicMaterial({ color: GOLD, wireframe: true, transparent: true, opacity: 0.16 });

    // Sculpted faceted center core
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 0), matDark);
    const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.32, 0), matEdge);
    // One crisp champagne-gold ring
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.022, 16, 100), matGold);
    ring.rotation.set(Math.PI * 0.38, 0.28, 0);
    // Single glowing satellite pearl
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 20), new THREE.MeshStandardMaterial({ color: WHITE, metalness: 0.3, roughness: 0.15 }));
    pearl.position.set(1.88, 0, 0);
    ring.add(pearl);

    group.add(core, shell, ring);

    function resize() {
      const w = heroMount.clientWidth;
      const h = Math.max(heroMount.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener('resize', resize);

    let mx = 0, my = 0;
    window.addEventListener('pointermove', e => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    const clock = new THREE.Clock();
    (function tick() {
      requestAnimationFrame(tick);
      const t = reduced ? 0 : clock.getElapsedTime();
      core.rotation.y = t * 0.22;
      core.rotation.x = Math.sin(t * 0.3) * 0.14;
      shell.rotation.y = -t * 0.14;
      ring.rotation.z = t * 0.2;
      group.position.y = Math.sin(t * 0.7) * 0.09;
      group.rotation.y += (mx * 0.26 - group.rotation.y) * 0.04;
      group.rotation.x += (my * 0.16 - group.rotation.x) * 0.04;
      renderer.render(scene, camera);
    })();
  }

  /* -------------------------------------------------------------------
     2. STUDIO: Interactive 3D Marketing Tools (Ads / Reels / Brand / Web)
     ------------------------------------------------------------------- */
  const stage = document.getElementById('tools3dStage');
  if (!stage) return;

  const scene2 = new THREE.Scene();
  const cam2 = new THREE.PerspectiveCamera(38, stage.clientWidth / Math.max(stage.clientHeight, 1), 0.1, 100);
  cam2.position.set(0, 0.25, 6.4);

  const ren2 = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  ren2.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  ren2.setSize(stage.clientWidth, stage.clientHeight);
  stage.appendChild(ren2.domElement);

  scene2.add(new THREE.AmbientLight(0xffffff, 0.55));
  const kl = new THREE.DirectionalLight(GOLD_SOFT, 2.2);
  kl.position.set(5, 6, 5);
  scene2.add(kl);
  const rl = new THREE.DirectionalLight(0x9fb8ff, 0.6);
  rl.position.set(-4, -2, -4);
  scene2.add(rl);

  const matGold = new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0.88, roughness: 0.2 });
  const matDark = new THREE.MeshStandardMaterial({ color: 0x1b1b22, metalness: 0.74, roughness: 0.26 });
  const matGlass = new THREE.MeshStandardMaterial({ color: WHITE, metalness: 0.15, roughness: 0.08, transparent: true, opacity: 0.32 });
  const matWire = new THREE.MeshBasicMaterial({ color: GOLD, wireframe: true, transparent: true, opacity: 0.26 });

  const master = new THREE.Group();
  scene2.add(master);

  // Ads & Growth — clean rising 3D bar chart + gold arc
  const gAnalytics = new THREE.Group();
  const bars = [];
  [0.7, 1.15, 1.65, 2.25].forEach((h, i) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.46, h, 0.46), i === 3 ? matGold : matDark);
    m.position.set((i - 1.5) * 0.72, -1.05 + h / 2, 0);
    m.userData = { h, ph: i * 0.7 };
    gAnalytics.add(m);
    bars.push(m);
  });
  const arc = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.1, -0.25, 0.42),
      new THREE.Vector3(-0.36, 0.22, 0.42),
      new THREE.Vector3(0.36, 0.72, 0.42),
      new THREE.Vector3(1.1, 1.38, 0.42)
    ]), 36, 0.032, 12, false),
    matGold
  );
  gAnalytics.add(arc);
  master.add(gAnalytics);

  // Photo & Reels — sleek 3D lens aperture
  const gCamera = new THREE.Group();
  const outer = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.095, 20, 72), matGold);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.38, 0.65, 48, 1, true), matDark);
  body.rotation.x = Math.PI / 2;
  body.position.z = -0.3;
  const lensGlass = new THREE.Mesh(new THREE.SphereGeometry(0.92, 32, 24), matGlass);
  lensGlass.scale.z = 0.34;
  const blades = new THREE.Group();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.03), matGold);
    b.position.set(Math.cos(a) * 0.74, Math.sin(a) * 0.74, 0.22);
    b.rotation.z = a + 0.65;
    blades.add(b);
  }
  gCamera.add(outer, body, lensGlass, blades);
  master.add(gCamera);

  // Brand & 3D — minimal sculptural cube + ring
  const gBrand = new THREE.Group();
  const inner = new THREE.Mesh(new THREE.OctahedronGeometry(1.05, 0), matDark);
  const cage = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.85, 1.85), matWire);
  const orbit = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.032, 16, 80), matGold);
  orbit.rotation.x = Math.PI * 0.36;
  gBrand.add(inner, cage, orbit);
  master.add(gBrand);

  // Web & Reach — calm wireframe globe + gold ring
  const gGlobe = new THREE.Group();
  const gCore = new THREE.Mesh(new THREE.SphereGeometry(1.34, 24, 18), matDark);
  const gMesh = new THREE.Mesh(new THREE.SphereGeometry(1.38, 18, 12), matWire);
  const gOrb = new THREE.Mesh(new THREE.TorusGeometry(1.86, 0.024, 12, 80), matGold);
  gOrb.rotation.set(Math.PI * 0.34, 0.28, 0);
  gGlobe.add(gCore, gMesh, gOrb);
  master.add(gGlobe);

  const models = { analytics: gAnalytics, camera: gCamera, brand: gBrand, globe: gGlobe };
  let active = 'analytics';

  function setTool(id) {
    if (!models[id]) return;
    active = id;
    Object.keys(models).forEach(k => {
      models[k].visible = k === id;
      models[k].scale.setScalar(k === id ? 0.85 : 0.001);
    });
  }
  setTool('analytics');
  window.UPRIZE_SET_3D_TOOL = setTool;

  let dragging = false, rY = 0.28, rX = 0.12, px = 0, py = 0;
  stage.addEventListener('pointerdown', e => { dragging = true; px = e.clientX; py = e.clientY; });
  window.addEventListener('pointerup', () => { dragging = false; });
  window.addEventListener('pointermove', e => {
    if (!dragging) return;
    rY += (e.clientX - px) * 0.01;
    rX = Math.max(-0.5, Math.min(0.5, rX + (e.clientY - py) * 0.008));
    px = e.clientX; py = e.clientY;
  }, { passive: true });

  window.addEventListener('resize', () => {
    const w = stage.clientWidth;
    const h = Math.max(stage.clientHeight, 1);
    cam2.aspect = w / h;
    cam2.updateProjectionMatrix();
    ren2.setSize(w, h);
  });

  const c2 = new THREE.Clock();
  (function tick2() {
    requestAnimationFrame(tick2);
    const t = reduced ? 0 : c2.getElapsedTime();
    const m = models[active];
    if (m) {
      const s = stage.clientWidth < 460 ? 0.84 : 1;
      m.scale.x += (s - m.scale.x) * 0.1;
      m.scale.y += (s - m.scale.y) * 0.1;
      m.scale.z += (s - m.scale.z) * 0.1;
    }
    if (active === 'analytics') {
      bars.forEach(b => {
        const pulse = 1 + Math.sin(t * 1.8 + b.userData.ph) * 0.07;
        b.scale.y = pulse;
        b.position.y = -1.05 + (b.userData.h * pulse) / 2;
      });
    } else if (active === 'camera') {
      blades.rotation.z = t * 0.45;
    } else if (active === 'brand') {
      cage.rotation.y = t * 0.25;
      inner.rotation.y = -t * 0.35;
      orbit.rotation.z = t * 0.28;
    } else if (active === 'globe') {
      gMesh.rotation.y = t * 0.18;
      gOrb.rotation.z = t * 0.22;
    }
    const targetY = dragging ? rY : rY + Math.sin(t * 0.4) * 0.3;
    master.rotation.y += (targetY - master.rotation.y) * 0.06;
    master.rotation.x += (rX - master.rotation.x) * 0.06;
    ren2.render(scene2, cam2);
  })();
})();
