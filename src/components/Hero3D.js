import React, { useEffect, useRef } from "https://esm.sh/react@18.3.1";
import * as THREE from "https://esm.sh/three@0.165.0";
import htm from "https://esm.sh/htm@3.1.1";

const html = htm.bind(React.createElement);

const createHelixPoints = (turns = 3, radius = 1.2, height = 3) => {
  const points = [];
  const total = 140;
  for (let i = 0; i < total; i += 1) {
    const t = (i / total) * Math.PI * 2 * turns;
    const y = (i / total - 0.5) * height;
    points.push(new THREE.Vector3(Math.cos(t) * radius, y, Math.sin(t) * radius));
  }
  return points;
};

export default function Hero3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog("#0b111a", 5, 16);

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0.5, 8);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio || 1);

    const group = new THREE.Group();

    const curve = new THREE.CatmullRomCurve3(createHelixPoints());
    const geometry = new THREE.TubeGeometry(curve, 240, 0.08, 10, false);
    const material = new THREE.MeshStandardMaterial({
      color: "#58c4c7",
      roughness: 0.25,
      metalness: 0.5,
    });
    const helix = new THREE.Mesh(geometry, material);
    group.add(helix);

    const nodesGeometry = new THREE.SphereGeometry(0.12, 24, 24);
    const nodesMaterial = new THREE.MeshStandardMaterial({
      color: "#f4f6f8",
      roughness: 0.2,
      metalness: 0.4,
    });
    const nodes = createHelixPoints(3, 1.35, 3.1).map((point, index) => {
      if (index % 10 !== 0) return null;
      const node = new THREE.Mesh(nodesGeometry, nodesMaterial);
      node.position.copy(point);
      return node;
    });
    nodes.filter(Boolean).forEach((node) => group.add(node));

    const ambient = new THREE.AmbientLight("#8cbfc8", 0.4);
    const keyLight = new THREE.DirectionalLight("#c4f2ff", 0.9);
    keyLight.position.set(3, 4, 5);
    const fillLight = new THREE.DirectionalLight("#3a7fa1", 0.6);
    fillLight.position.set(-4, -2, 3);

    scene.add(group, ambient, keyLight, fillLight);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const { width, height } = parent.getBoundingClientRect();
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId;
    const animate = () => {
      group.rotation.y += 0.004;
      group.rotation.x = Math.sin(Date.now() * 0.0004) * 0.1;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      geometry.dispose();
      nodesGeometry.dispose();
      material.dispose();
      nodesMaterial.dispose();
    };
  }, []);

  return html`<canvas ref=${canvasRef} className="hero-canvas" aria-hidden="true" />`;
}
