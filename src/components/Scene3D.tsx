import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Architectural 3D WebGL scene scoped cleanly inside the Vermilion Hero.
 * Renders a crisp white/warm-ember wireframe geodesic core, orbital rings,
 * and floating telemetry particles that respond smoothly to mouse parallax.
 */
export function Scene3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const getSize = () => ({
      w: container.clientWidth || window.innerWidth,
      h: container.clientHeight || 720,
    });

    const { w: initW, h: initH } = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(initW, initH);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, initW / initH, 0.1, 100);
    camera.position.set(0, 0, 9.5);

    const rig = new THREE.Group();
    scene.add(rig);

    // 1. Subtle white architectural wireframe icosahedron
    const geoSphere = new THREE.IcosahedronGeometry(2.8, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const wireSphere = new THREE.Mesh(geoSphere, wireMat);
    rig.add(wireSphere);

    // 2. Dual crisp orbital rings
    const ringGeo1 = new THREE.TorusGeometry(3.8, 0.01, 8, 128);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.14;
    rig.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(4.5, 0.008, 8, 144);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xffd6c2,
      transparent: true,
      opacity: 0.18,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.25;
    ring2.rotation.z = Math.PI * 0.2;
    rig.add(ring2);

    // 3. Subtle floating depth particles
    const dustCount = 240;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 20;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.04,
      transparent: true,
      opacity: 0.4,
    });
    const dustField = new THREE.Points(dustGeo, dustMat);
    scene.add(dustField);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      const { w, h } = getSize();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      wireSphere.rotation.y = t * 0.08 + pointer.x * 0.25;
      wireSphere.rotation.x = Math.sin(t * 0.14) * 0.1 + pointer.y * 0.18;
      ring1.rotation.z = t * 0.07;
      ring2.rotation.y = -t * 0.05;

      camera.position.x = pointer.x * 0.55;
      camera.position.y = -pointer.y * 0.35;
      camera.lookAt(0, 0, 0);

      dustField.rotation.y = t * 0.015;
      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geoSphere.dispose();
      wireMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}
