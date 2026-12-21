import { useEffect, useRef } from 'react';
import * as THREE from 'three';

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

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x08090a, 0.055);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 10.5);

    // Master rig positioned slightly right so hero typography stays clean & legible
    const rig = new THREE.Group();
    rig.position.set(width >= 1024 ? 2.6 : 0.4, 0.3, 0);
    scene.add(rig);

    // 1. Precision geodesic wireframe sphere
    const geoSphere = new THREE.IcosahedronGeometry(2.35, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x3e8e7e,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wireSphere = new THREE.Mesh(geoSphere, wireMat);
    rig.add(wireSphere);

    // 2. Inner crisp vertex nodes
    const nodeMat = new THREE.PointsMaterial({
      color: 0xa9cdb8,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
    });
    const nodePoints = new THREE.Points(geoSphere, nodeMat);
    rig.add(nodePoints);

    // 3. Dual architectural orbital rings
    const ringGeo1 = new THREE.TorusGeometry(3.25, 0.008, 8, 128);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xe4eeea,
      transparent: true,
      opacity: 0.18,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.12;
    rig.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.95, 0.006, 8, 144);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x3e8e7e,
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    rig.add(ring2);

    // 4. Floating 3D telemetry dust field across the viewport
    const dustCount = 460;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 26;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xa9cdb8,
      size: 0.035,
      transparent: true,
      opacity: 0.45,
    });
    const dustField = new THREE.Points(dustGeo, dustMat);
    scene.add(dustField);

    // 5. Lower perspective signal terrain mesh
    const terrainGeo = new THREE.PlaneGeometry(34, 18, 42, 24);
    terrainGeo.rotateX(-Math.PI / 2.25);
    const terrainBaseZ = new Float32Array(terrainGeo.attributes.position.count);
    for (let i = 0; i < terrainGeo.attributes.position.count; i++) {
      terrainBaseZ[i] = terrainGeo.attributes.position.getY(i);
    }
    const terrainMat = new THREE.MeshBasicMaterial({
      color: 0x1e4d45,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const terrain = new THREE.Mesh(terrainGeo, terrainMat);
    terrain.position.set(0, -4.3, -4);
    scene.add(terrain);

    // Pointer + Scroll state for smooth damped interpolation
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;
    let targetScroll = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      targetScroll = window.scrollY / maxScroll;
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      rig.position.x = w >= 1024 ? 2.6 : 0.4;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', onResize);
    updateScroll();

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;
      scrollProgress += (targetScroll - scrollProgress) * 0.06;

      // Subtle architectural rotation + scroll coupling
      wireSphere.rotation.y = t * 0.09 + scrollProgress * Math.PI * 1.4;
      wireSphere.rotation.x = Math.sin(t * 0.15) * 0.12 + scrollProgress * 0.4;
      nodePoints.rotation.copy(wireSphere.rotation);

      ring1.rotation.z = t * 0.08 + scrollProgress * 1.2;
      ring2.rotation.y = -t * 0.06 - scrollProgress * 0.9;

      // Shift rig smoothly across sections so it complements content on scroll
      const desktopShift = window.innerWidth >= 1024 ? 2.6 : 0.4;
      rig.position.x = desktopShift - scrollProgress * 3.8 + pointer.x * 0.35;
      rig.position.y = 0.3 - scrollProgress * 1.1 - pointer.y * 0.25;
      rig.position.z = -scrollProgress * 2.2;

      camera.position.x = pointer.x * 0.45;
      camera.position.y = 0.3 - pointer.y * 0.3;
      camera.lookAt(0, 0, -1);

      dustField.rotation.y = t * 0.015 + pointer.x * 0.04;
      dustField.position.y = scrollProgress * 2.5;

      // Subtle wave telemetry on lower horizon grid
      const posAttr = terrainGeo.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const vz = posAttr.getZ(i);
        const wave =
          Math.sin(vx * 0.32 + t * 0.65) * 0.22 +
          Math.cos(vz * 0.4 + t * 0.45) * 0.18;
        posAttr.setY(i, terrainBaseZ[i] + wave);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', onResize);

      geoSphere.dispose();
      wireMat.dispose();
      nodeMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      terrainGeo.dispose();
      terrainMat.dispose();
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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
