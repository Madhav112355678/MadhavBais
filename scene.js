/**
 * ============================================================
 * Three.js hero scene
 * - Lightweight "geometric constellation" aesthetic
 * - Mouse parallax + gentle idle motion
 * - Respects prefers-reduced-motion
 * - Pauses when tab is hidden
 * ============================================================
 */

export async function initScene() {
  const canvas = document.getElementById('scene-canvas');
  const wrap = document.getElementById('scene-wrap');
  if (!canvas || !wrap) return;

  // Respect reduced motion: show a calm static frame
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Lazy-load Three.js from CDN (keeps the project zero-build-step friendly)
  let THREE;
  try {
    THREE = await import('https://unpkg.com/three@0.160.0/build/three.module.js');
  } catch (err) {
    console.warn('[scene] Failed to load Three.js:', err);
    return; // CSS gradient background remains as fallback
  }

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0); // transparent, let CSS bg show through

  const scene = new THREE.Scene();
  // Subtle fog for depth
  scene.fog = new THREE.FogExp2(0x0a0d10, 0.035);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 0, 7);

  // Root group for parallax
  const root = new THREE.Group();
  scene.add(root);

  /* -------------------- Lights -------------------- */
  const ambient = new THREE.AmbientLight(0xcfe8ff, 0.55);
  scene.add(ambient);

  const key = new THREE.DirectionalLight(0x9fffe8, 1.1);
  key.position.set(4, 5, 6);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0x7dd3fc, 0.6);
  fill.position.set(-5, -2, 4);
  scene.add(fill);

  const rim = new THREE.PointLight(0x6ee7cf, 1.4, 30);
  rim.position.set(-3, 2, 3);
  scene.add(rim);

  /* -------------------- Materials -------------------- */
  const matWire = new THREE.MeshBasicMaterial({
    color: 0x6ee7cf,
    wireframe: true,
    transparent: true,
    opacity: 0.28
  });
  const matWireSoft = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    wireframe: true,
    transparent: true,
    opacity: 0.16
  });
  const matSolid = new THREE.MeshStandardMaterial({
    color: 0x1a2630,
    metalness: 0.55,
    roughness: 0.25,
    transparent: true,
    opacity: 0.7,
    flatShading: true
  });
  const matAccent = new THREE.MeshStandardMaterial({
    color: 0x6ee7cf,
    metalness: 0.3,
    roughness: 0.35,
    emissive: 0x1a6b5a,
    emissiveIntensity: 0.6,
    transparent: true,
    opacity: 0.85,
    flatShading: true
  });

  /* -------------------- Main structure: icosahedron -------------------- */
  const mainGroup = new THREE.Group();
  mainGroup.position.set(1.6, 0.1, 0);
  root.add(mainGroup);

  // Outer wireframe icosahedron
  const icoGeo = new THREE.IcosahedronGeometry(1.55, 1);
  const icoWire = new THREE.Mesh(icoGeo, matWire);
  mainGroup.add(icoWire);

  // Inner solid core
  const coreGeo = new THREE.IcosahedronGeometry(0.85, 0);
  const core = new THREE.Mesh(coreGeo, matSolid);
  mainGroup.add(core);

  // Inner glow core
  const innerGeo = new THREE.OctahedronGeometry(0.42, 0);
  const inner = new THREE.Mesh(innerGeo, matAccent);
  mainGroup.add(inner);

  // Outer ring
  const torusGeo = new THREE.TorusGeometry(2.25, 0.012, 12, 120);
  const torusMat = new THREE.MeshBasicMaterial({ color: 0x6ee7cf, transparent: true, opacity: 0.35 });
  const ring = new THREE.Mesh(torusGeo, torusMat);
  ring.rotation.x = Math.PI / 2.2;
  ring.rotation.y = Math.PI / 8;
  mainGroup.add(ring);

  // Second ring
  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.6, 0.008, 12, 120),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.18 })
  );
  ring2.rotation.x = Math.PI / 1.7;
  ring2.rotation.y = -Math.PI / 5;
  mainGroup.add(ring2);

  /* -------------------- Floating satellites -------------------- */
  const floaters = [];
  const floaterGeoA = new THREE.OctahedronGeometry(0.16, 0);
  const floaterGeoB = new THREE.TetrahedronGeometry(0.14, 0);
  const floaterGeoC = new THREE.BoxGeometry(0.16, 0.16, 0.16);

  const floaterPositions = [
    { x: -1.2, y: 1.4, z: 0.8, s: 1.0, g: 'a' },
    { x: 3.6, y: 1.2, z: -0.6, s: 0.9, g: 'b' },
    { x: 3.2, y: -1.5, z: 0.4, s: 1.1, g: 'c' },
    { x: -0.6, y: -1.6, z: 0.2, s: 0.8, g: 'b' },
    { x: 0.4, y: 2.0, z: -1.0, s: 0.7, g: 'a' },
    { x: 2.8, y: -0.2, z: 1.4, s: 0.6, g: 'c' },
    { x: -1.8, y: -0.2, z: -0.8, s: 0.75, g: 'a' }
  ];

  floaterPositions.forEach((p, i) => {
    const geo = p.g === 'a' ? floaterGeoA : p.g === 'b' ? floaterGeoB : floaterGeoC;
    const mat = i % 2 === 0 ? matWire.clone() : matWireSoft.clone();
    mat.opacity = i % 2 === 0 ? 0.45 : 0.3;
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(p.x, p.y, p.z);
    mesh.scale.setScalar(p.s);
    mesh.userData = {
      baseY: p.y,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.4,
      rotSpeed: 0.003 + Math.random() * 0.004
    };
    root.add(mesh);
    floaters.push(mesh);
  });

  /* -------------------- Particle field -------------------- */
  const particleCount = 220;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const colorA = new THREE.Color(0x6ee7cf);
  const colorB = new THREE.Color(0x7dd3fc);
  const colorC = new THREE.Color(0xaebdc8);

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    // Spread in a wide volume, biased toward the right side where the 3D object sits
    positions[i3] = (Math.random() - 0.35) * 14;
    positions[i3 + 1] = (Math.random() - 0.5) * 10;
    positions[i3 + 2] = (Math.random() - 0.5) * 8 - 1;

    const mix = Math.random();
    const c = mix < 0.4 ? colorA : mix < 0.7 ? colorB : colorC;
    colors[i3] = c.r;
    colors[i3 + 1] = c.g;
    colors[i3 + 2] = c.b;
  }

  const pointsGeo = new THREE.BufferGeometry();
  pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pointsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const pointsMat = new THREE.PointsMaterial({
    size: 0.028,
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    sizeAttenuation: true
  });
  const points = new THREE.Points(pointsGeo, pointsMat);
  root.add(points);

  /* -------------------- Connection lines (constellation) -------------------- */
  // A few subtle lines near the main object
  const linePoints = [
    new THREE.Vector3(-1.2, 1.4, 0.8), new THREE.Vector3(0.4, 2.0, -1.0),
    new THREE.Vector3(0.4, 2.0, -1.0), new THREE.Vector3(1.6, 1.65, 0),
    new THREE.Vector3(3.6, 1.2, -0.6), new THREE.Vector3(2.8, -0.2, 1.4),
    new THREE.Vector3(3.2, -1.5, 0.4), new THREE.Vector3(2.8, -0.2, 1.4),
    new THREE.Vector3(-0.6, -1.6, 0.2), new THREE.Vector3(-1.8, -0.2, -0.8),
    new THREE.Vector3(-1.8, -0.2, -0.8), new THREE.Vector3(-1.2, 1.4, 0.8)
  ];
  const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
  const lineMat = new THREE.LineBasicMaterial({ color: 0x6ee7cf, transparent: true, opacity: 0.12 });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  root.add(lines);

  /* -------------------- Sizing -------------------- */
  function size() {
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    if (w === 0 || h === 0) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    // Reposition the main object based on aspect ratio
    if (w < 700) {
      mainGroup.position.set(0.9, 0.6, -0.5);
      mainGroup.scale.setScalar(0.72);
      camera.position.set(0, 0, 8.5);
    } else if (w < 1000) {
      mainGroup.position.set(1.2, 0.2, 0);
      mainGroup.scale.setScalar(0.88);
      camera.position.set(0, 0, 7.5);
    } else {
      mainGroup.position.set(1.8, 0.1, 0);
      mainGroup.scale.setScalar(1);
      camera.position.set(0, 0, 7);
    }
  }

  window.addEventListener('resize', size, { passive: true });
  size();

  /* -------------------- Mouse / pointer parallax -------------------- */
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  function onPointerMove(e) {
    const rect = wrap.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    pointer.tx = (x - 0.5) * 2;
    pointer.ty = (y - 0.5) * 2;
  }
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  /* -------------------- Animation -------------------- */
  let raf = 0;
  let running = false;
  let t = 0;

  function frame() {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    t += 0.008;

    // Ease pointer
    pointer.x += (pointer.tx - pointer.x) * 0.03;
    pointer.y += (pointer.ty - pointer.y) * 0.03;

    // Main object rotation
    icoWire.rotation.x = t * 0.22 + pointer.y * 0.25;
    icoWire.rotation.y = t * 0.32 + pointer.x * 0.35;
    core.rotation.x = -t * 0.18 + pointer.y * 0.15;
    core.rotation.y = t * 0.25 + pointer.x * 0.2;
    inner.rotation.x = t * 0.5;
    inner.rotation.y = -t * 0.6;

    // Rings
    ring.rotation.z = t * 0.12;
    ring.rotation.x = Math.PI / 2.2 + Math.sin(t * 0.4) * 0.08 + pointer.y * 0.1;
    ring2.rotation.z = -t * 0.08;
    ring2.rotation.y = -Math.PI / 5 + Math.cos(t * 0.3) * 0.06 + pointer.x * 0.08;

    // Floaters bob + rotate
    floaters.forEach((m) => {
      const d = m.userData;
      m.position.y = d.baseY + Math.sin(t * d.speed + d.phase) * 0.18;
      m.rotation.x += d.rotSpeed;
      m.rotation.y += d.rotSpeed * 1.3;
    });

    // Subtle particle drift
    points.rotation.y = t * 0.015 + pointer.x * 0.04;
    points.rotation.x = pointer.y * 0.02;

    // Camera/root parallax
    root.rotation.y = pointer.x * 0.06;
    root.rotation.x = pointer.y * 0.04;
    root.position.y = Math.sin(t * 0.6) * 0.05;

    renderer.render(scene, camera);
  }

  function start() {
    if (running) return;
    running = true;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  // Pause when tab hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (!reduceMotion) start();
  });

  // If reduced motion, render a single static frame
  if (reduceMotion) {
    // Set a pleasant static angle
    icoWire.rotation.x = 0.5;
    icoWire.rotation.y = 0.8;
    core.rotation.x = -0.3;
    core.rotation.y = 0.5;
    ring.rotation.x = Math.PI / 2.2;
    ring2.rotation.y = -Math.PI / 5;
    renderer.render(scene, camera);

    // Re-render on resize only
    window.addEventListener('resize', () => {
      size();
      renderer.render(scene, camera);
    }, { passive: true });
  } else {
    start();
  }

  // Expose a tiny hook for debugging (optional)
  window.__portfolioScene = { scene, camera, renderer, start, stop };
}
