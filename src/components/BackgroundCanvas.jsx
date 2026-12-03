import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Renders the animated wireframe TorusKnot background with gentle pointer parallax.
 * Creates its own canvas element inside the container ref so React StrictMode
 * remounts never reuse a disposed WebGL context.
 */
export default function BackgroundCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    function getCanvasSize() {
      const width = container.clientWidth || (window.innerWidth > 991 ? window.innerWidth - 282 : window.innerWidth);
      const height = container.clientHeight || window.innerHeight;
      return { width, height };
    }

    const scene = new THREE.Scene();
    const { width, height } = getCanvasSize();

    const camera = new THREE.PerspectiveCamera(70, width / height, 0.1, 1000);
    camera.position.set(0, 0, 24);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const geometry = new THREE.TorusKnotGeometry(8.5, 2.2, 120, 16);
    const material = new THREE.MeshStandardMaterial({
      color: 0xc87d55,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
      roughness: 0.4,
      metalness: 0.1,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, 0, 0);
    scene.add(mesh);

    const ambientLight = new THREE.AmbientLight(0xf0ece1, 2.0);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.0);
    dirLight.position.set(20, 30, 20);
    scene.add(dirLight);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let parallaxX = 0;
    let parallaxY = 0;

    function handleMouseMove(e) {
      if (prefersReduced) return;
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.45;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.45;
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let frameId = null;
    function animate() {
      frameId = window.requestAnimationFrame(animate);
      const speedScale = prefersReduced ? 0.35 : 1;
      parallaxX += (targetMouseX - parallaxX) * 0.04;
      parallaxY += (targetMouseY - parallaxY) * 0.04;
      mesh.rotation.x += 0.0025 * speedScale;
      mesh.rotation.y += 0.0035 * speedScale;
      mesh.position.x = prefersReduced ? 0 : parallaxX * 2.5;
      mesh.position.y = prefersReduced ? 0 : -parallaxY * 2.5;
      renderer.render(scene, camera);
    }
    animate();

    function handleMotionChange(e) {
      prefersReduced = e.matches;
    }
    motionQuery.addEventListener('change', handleMotionChange);

    function handleResize() {
      const { width: newW, height: newH } = getCanvasSize();
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH, false);
    }
    window.addEventListener('resize', handleResize);

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      motionQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div id="canvas3d" ref={containerRef} aria-hidden="true" />;
}
