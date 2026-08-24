/**
 * NEON MATRIX 3D HERO VISUAL
 * Rotating icosahedron wireframe + glowing core + orbit rings
 * Emerald/Indigo/Cyan — sci-fi minimal aesthetic
 */
(function () {
  'use strict';

  const canvas = document.getElementById('hero-visual-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));

  let camera;
  let group = new THREE.Group();
  scene.add(group);

  let mouseX = 0, mouseY = 0, t = 0, active = true;

  function setSize() {
    const w = canvas.clientWidth || 420;
    const h = canvas.clientHeight || 420;
    renderer.setSize(w, h, false);
    if (camera) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
  }

  function build() {
    camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 9;

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));

    const emLight = new THREE.PointLight(0x00e5a0, 4, 20); // Emerald
    emLight.position.set(4, 4, 5);
    scene.add(emLight);

    const indLight = new THREE.PointLight(0x5b5fff, 3, 18); // Indigo
    indLight.position.set(-5, -3, 4);
    scene.add(indLight);

    const cyanLight = new THREE.PointLight(0x00c2ff, 2, 15); // Cyan
    cyanLight.position.set(0, -5, 3);
    scene.add(cyanLight);

    // ── Core Icosahedron (wireframe shell) ────────────────────
    const icoGeo = new THREE.IcosahedronGeometry(1.8, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x00e5a0, wireframe: true,
      transparent: true, opacity: 0.5
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    group.add(icoMesh);

    // ── Inner solid icosahedron (dark glass) ──────────────────
    const innerGeo = new THREE.IcosahedronGeometry(1.65, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x020812, roughness: 0.1, metalness: 0.85,
      transparent: true, opacity: 0.9
    });
    group.add(new THREE.Mesh(innerGeo, innerMat));

    // ── Core glow sphere ─────────────────────────────────────
    const coreGeo = new THREE.SphereGeometry(0.5, 24, 24);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x00e5a0, emissive: 0x00e5a0, emissiveIntensity: 1.2,
      roughness: 0.1, metalness: 0.6
    });
    group.add(new THREE.Mesh(coreGeo, coreMat));

    // ── Orbit ring 1 — Emerald ────────────────────────────────
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.8, 0.016, 16, 80),
      new THREE.MeshBasicMaterial({ color: 0x00e5a0, transparent: true, opacity: 0.5 })
    );
    ring1.rotation.x = Math.PI / 2.5;
    ring1.name = 'ring1';
    group.add(ring1);

    // ── Orbit ring 2 — Indigo ─────────────────────────────────
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.2, 0.012, 16, 70),
      new THREE.MeshBasicMaterial({ color: 0x5b5fff, transparent: true, opacity: 0.45 })
    );
    ring2.rotation.x = Math.PI / 1.4;
    ring2.rotation.y = Math.PI / 3;
    ring2.name = 'ring2';
    group.add(ring2);

    // ── Orbiting accent dot ───────────────────────────────────
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0x00e5a0 })
    );
    dot.name = 'dot';
    group.add(dot);

    // ── Outer octahedron wireframe ────────────────────────────
    const outerGeo = new THREE.OctahedronGeometry(2.6, 0);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x5b5fff, wireframe: true,
      transparent: true, opacity: 0.12
    });
    group.add(new THREE.Mesh(outerGeo, outerMat));

    setSize();
  }

  function animate() {
    requestAnimationFrame(animate);
    if (!active) return;
    t += 0.01;

    // Rotate main group slowly
    group.children[0].rotation.y += 0.008; // wireframe ico
    group.children[0].rotation.x += 0.005;
    group.children[5].rotation.y -= 0.006; // outer octahedron

    // Orbit rings
    const r1 = group.getObjectByName('ring1');
    const r2 = group.getObjectByName('ring2');
    if (r1) r1.rotation.z += 0.006;
    if (r2) r2.rotation.z -= 0.008;

    // Orbiting dot
    const dot = group.getObjectByName('dot');
    if (dot) {
      dot.position.set(
        Math.cos(t * 0.9) * 2.8,
        Math.sin(t * 0.9) * 1.1,
        Math.sin(t * 0.9) * 1.6
      );
    }

    // Mouse parallax
    group.rotation.y += (mouseX * 0.6 - group.rotation.y) * 0.05;
    group.rotation.x += (-mouseY * 0.5 - group.rotation.x) * 0.05;

    renderer.render(scene, camera);
  }

  // Events
  let rt;
  window.addEventListener('resize', () => {
    clearTimeout(rt); rt = setTimeout(setSize, 150);
  }, { passive: true });

  canvas.addEventListener('mousemove', e => {
    const r = canvas.getBoundingClientRect();
    mouseX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    mouseY = ((e.clientY - r.top) / r.height - 0.5) * 2;
  }, { passive: true });
  canvas.addEventListener('mouseleave', () => { mouseX = 0; mouseY = 0; }, { passive: true });

  new IntersectionObserver(entries => {
    active = entries[0].isIntersecting;
  }, { threshold: 0.05 }).observe(canvas);

  build();
  animate();
})();
