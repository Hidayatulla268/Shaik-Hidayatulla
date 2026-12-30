/**
 * CINEMATIC 3D HERO SCULPTURE
 * Obsidian faceted icosahedron + glowing brick-red core + dual crimson/copper orbital rings
 */
(function () {
  'use strict';

  const canvas = document.getElementById('hero-visual-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  let camera;
  const group = new THREE.Group();
  scene.add(group);

  let mouseX = 0, mouseY = 0, t = 0, active = true;

  function setSize() {
    const w = canvas.clientWidth || 420;
    const h = canvas.clientHeight || 440;
    renderer.setSize(w, h, false);
    if (camera) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
  }

  function build() {
    camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 9.2;

    // Dramatic cinema rim lighting
    scene.add(new THREE.AmbientLight(0x2a1414, 0.9));

    const keyLight = new THREE.PointLight(0xd9483b, 5.2, 22);
    keyLight.position.set(4.5, 3.8, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xd29a72, 3.2, 20);
    rimLight.position.set(-5.2, -2.5, 4.5);
    scene.add(rimLight);

    const underLight = new THREE.PointLight(0x8f1d1d, 4, 16);
    underLight.position.set(0, -5.5, 2.5);
    scene.add(underLight);

    // Outer brick-red wireframe shell
    const icoWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.88, 1),
      new THREE.MeshBasicMaterial({
        color: 0xc83e37, wireframe: true, transparent: true, opacity: 0.46
      })
    );
    icoWire.name = 'icoWire';
    group.add(icoWire);

    // Inner obsidian monolith
    const innerGeo = new THREE.IcosahedronGeometry(1.62, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x0c0606, roughness: 0.22, metalness: 0.92,
      emissive: 0x240707, emissiveIntensity: 0.45,
      transparent: true, opacity: 0.95
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    innerMesh.name = 'innerMesh';
    group.add(innerMesh);

    // Pulsing molten brick-red core
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xe05a4f, emissive: 0xb32626, emissiveIntensity: 1.5,
      roughness: 0.15, metalness: 0.5
    });
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.46, 28, 28), coreMat);
    core.name = 'core';
    group.add(core);

    // Orbit ring 1 — Brick Red
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.75, 0.018, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0xc83e37, transparent: true, opacity: 0.62 })
    );
    ring1.rotation.x = Math.PI / 2.4;
    ring1.name = 'ring1';
    group.add(ring1);

    // Orbit ring 2 — Warm Copper
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.3, 0.012, 16, 90),
      new THREE.MeshBasicMaterial({ color: 0xd29a72, transparent: true, opacity: 0.45 })
    );
    ring2.rotation.x = Math.PI / 1.45;
    ring2.rotation.y = Math.PI / 3.2;
    ring2.name = 'ring2';
    group.add(ring2);

    // Outer architectural octahedron
    const outerOct = new THREE.Mesh(
      new THREE.OctahedronGeometry(2.95, 0),
      new THREE.MeshBasicMaterial({
        color: 0x9e2a2b, wireframe: true, transparent: true, opacity: 0.16
      })
    );
    outerOct.name = 'outerOct';
    group.add(outerOct);

    // Orbiting ember satellite dots
    const dot1 = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xf6f1ed })
    );
    dot1.name = 'dot1';
    group.add(dot1);

    const dot2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xe05a4f })
    );
    dot2.name = 'dot2';
    group.add(dot2);

    setSize();
  }

  function animate() {
    requestAnimationFrame(animate);
    if (!active) return;
    t += 0.0085;

    const icoWire = group.getObjectByName('icoWire');
    const innerMesh = group.getObjectByName('innerMesh');
    const core = group.getObjectByName('core');
    const outerOct = group.getObjectByName('outerOct');
    const r1 = group.getObjectByName('ring1');
    const r2 = group.getObjectByName('ring2');
    const dot1 = group.getObjectByName('dot1');
    const dot2 = group.getObjectByName('dot2');

    if (icoWire) { icoWire.rotation.y += 0.005; icoWire.rotation.x += 0.003; }
    if (innerMesh) { innerMesh.rotation.y += 0.005; innerMesh.rotation.x += 0.003; }
    if (outerOct) { outerOct.rotation.y -= 0.0035; outerOct.rotation.z += 0.002; }
    if (core) {
      const pulse = 1 + Math.sin(t * 2.2) * 0.08;
      core.scale.set(pulse, pulse, pulse);
    }
    if (r1) r1.rotation.z += 0.0045;
    if (r2) r2.rotation.z -= 0.006;

    if (dot1) {
      dot1.position.set(
        Math.cos(t * 0.85) * 2.75,
        Math.sin(t * 0.85) * 1.15,
        Math.sin(t * 0.85) * 1.55
      );
    }
    if (dot2) {
      dot2.position.set(
        Math.sin(t * 1.15 + 1.4) * 2.3,
        Math.cos(t * 1.15 + 1.4) * 1.4,
        Math.cos(t * 1.15) * 1.2
      );
    }

    // Smooth cinema camera parallax
    group.rotation.y += (mouseX * 0.52 - group.rotation.y) * 0.045;
    group.rotation.x += (-mouseY * 0.42 - group.rotation.x) * 0.045;

    renderer.render(scene, camera);
  }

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
