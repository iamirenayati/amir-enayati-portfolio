import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface ScrollCoreProxy {
  progress: number;
}

interface IntelligenceCoreCanvasProps {
  scrollProxyRef: React.MutableRefObject<ScrollCoreProxy>;
  onContextLost: () => void;
}

/**
 * Generates a studio softbox reflection environment texture using PMREMGenerator.
 * Adapts cleanly between bright sunlit warm alabaster gallery (light) and warm obsidian (dark).
 */
function createStudioEnvironment(
  renderer: THREE.WebGLRenderer,
  isDark: boolean
): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const studioScene = new THREE.Scene();
  studioScene.background = new THREE.Color(isDark ? '#262624' : '#f5f4ee');

  const boxGeo = new THREE.PlaneGeometry(1, 1);

  const keyLightPanel = new THREE.Mesh(
    boxGeo,
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(isDark ? '#fff8f0' : '#ffffff').multiplyScalar(isDark ? 2.2 : 2.6),
      side: THREE.DoubleSide,
    })
  );
  keyLightPanel.position.set(5, 6, 4);
  keyLightPanel.scale.set(6.5, 4.5, 1);
  keyLightPanel.lookAt(0, 0, 0);
  studioScene.add(keyLightPanel);

  const fillPanel = new THREE.Mesh(
    boxGeo,
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(isDark ? '#e9e6dc' : '#fff7ed').multiplyScalar(1.5),
      side: THREE.DoubleSide,
    })
  );
  fillPanel.position.set(-6, 2, 5);
  fillPanel.scale.set(5.5, 3.5, 1);
  fillPanel.lookAt(0, 0, 0);
  studioScene.add(fillPanel);

  const terracottaRimStrip = new THREE.Mesh(
    boxGeo,
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(isDark ? '#d97757' : '#c96442').multiplyScalar(isDark ? 2.8 : 2.5),
      side: THREE.DoubleSide,
    })
  );
  terracottaRimStrip.position.set(-4, -3, -5);
  terracottaRimStrip.scale.set(7.5, 2.5, 1);
  terracottaRimStrip.lookAt(0, 0, 0);
  studioScene.add(terracottaRimStrip);

  const irisBounceStrip = new THREE.Mesh(
    boxGeo,
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#9c87f5').multiplyScalar(isDark ? 1.8 : 1.4),
      side: THREE.DoubleSide,
    })
  );
  irisBounceStrip.position.set(3.5, -5, -4);
  irisBounceStrip.scale.set(4.5, 1.8, 1);
  irisBounceStrip.lookAt(0, 0, 0);
  studioScene.add(irisBounceStrip);

  const envRT = pmrem.fromScene(studioScene, 0.04);

  boxGeo.dispose();
  studioScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh && obj.material instanceof THREE.Material) {
      obj.material.dispose();
    }
  });
  pmrem.dispose();

  return envRT.texture;
}

/**
 * "The Intelligence Core" — Procedural Three.js sculpture representing
 * the convergence of Research, Reasoning, and Creation.
 */
export default function IntelligenceCoreCanvas({
  scrollProxyRef,
  onContextLost,
}: IntelligenceCoreCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onContextLost();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const initialDark = document.documentElement.classList.contains('dark');
    const scene = new THREE.Scene();
    let envTexture = createStudioEnvironment(renderer, initialDark);
    scene.environment = envTexture;

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(0, 0, 7.35);

    const ambient = new THREE.AmbientLight('#faf9f5', initialDark ? 0.35 : 0.7);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fffaf2', 1.8);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const terracottaRim = new THREE.PointLight('#c96442', 7, 12);
    terracottaRim.position.set(-2.8, -1.6, 2.2);
    scene.add(terracottaRim);

    const irisHighlight = new THREE.PointLight('#9c87f5', 3.5, 12);
    irisHighlight.position.set(2.8, 2.4, 2.6);
    scene.add(irisHighlight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Sculpted dark obsidian-bronze ceramic nucleus in Light Mode (high contrast on #FAF9F5)
    // and warm espresso-bronze in Dark Mode, with mirror-smooth studio reflections.
    const nucleusGeo = new THREE.SphereGeometry(0.98, 64, 64);
    const posAttr = nucleusGeo.attributes.position;
    const basePositions = new Float32Array(posAttr.array.length);
    basePositions.set(posAttr.array as Float32Array);

    const nucleusMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(initialDark ? '#2a2421' : '#1e1b18'),
      metalness: initialDark ? 0.9 : 0.86,
      roughness: initialDark ? 0.14 : 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 1.0,
      envMapIntensity: initialDark ? 2.1 : 2.2,
      emissive: new THREE.Color(initialDark ? '#7c2d12' : '#4a1d11'),
      emissiveIntensity: initialDark ? 0.22 : 0.16,
    });
    const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat);
    rootGroup.add(nucleusMesh);

    // 2. Analytical geodesic wireframe cage
    const cageSourceGeo = new THREE.IcosahedronGeometry(1.4, 1);
    const cageEdgesGeo = new THREE.EdgesGeometry(cageSourceGeo);
    cageSourceGeo.dispose();
    const cageMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(initialDark ? '#d97757' : '#535146'),
      transparent: true,
      opacity: initialDark ? 0.3 : 0.34,
    });
    const cageLines = new THREE.LineSegments(cageEdgesGeo, cageMat);
    rootGroup.add(cageLines);

    // 3. Three vivid metallic gyroscopic orbital rings (Terracotta, Espresso Ink, Iris)
    const ringMatTerracotta = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialDark ? '#d97757' : '#c96442'),
      metalness: 0.72,
      roughness: 0.22,
      envMapIntensity: 1.6,
    });
    const ringMatInk = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialDark ? '#c3c0b6' : '#141413'),
      metalness: 0.78,
      roughness: 0.24,
      envMapIntensity: 1.6,
    });
    const ringMatIris = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialDark ? '#9c87f5' : '#7c65e6'),
      metalness: 0.7,
      roughness: 0.24,
      envMapIntensity: 1.6,
    });

    const ringSpecs = [
      { radius: 1.54, tube: 0.02, tiltX: 0.95, tiltY: 0.35, tiltZ: 0.2, mat: ringMatTerracotta },
      { radius: 1.78, tube: 0.016, tiltX: -0.65, tiltY: 1.05, tiltZ: -0.45, mat: ringMatInk },
      { radius: 2.0, tube: 0.014, tiltX: 0.32, tiltY: -0.78, tiltZ: 1.1, mat: ringMatIris },
    ];

    const rings: THREE.Mesh[] = [];
    const ringGeos: THREE.BufferGeometry[] = [];
    for (const spec of ringSpecs) {
      const geo = new THREE.TorusGeometry(spec.radius, spec.tube, 24, 128);
      ringGeos.push(geo);
      const mesh = new THREE.Mesh(geo, spec.mat);
      mesh.rotation.set(spec.tiltX, spec.tiltY, spec.tiltZ);
      rootGroup.add(mesh);
      rings.push(mesh);
    }

    // 4. Vivid terracotta orbiting satellite node
    const nodeGeo = new THREE.OctahedronGeometry(0.095, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#c96442'),
      emissive: new THREE.Color('#c96442'),
      emissiveIntensity: 0.65,
      metalness: 0.55,
      roughness: 0.2,
    });
    const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
    nodeMesh.position.set(2.0, 0, 0);
    rings[2]?.add(nodeMesh);

    // Sync 3D lighting & materials if user toggles Light/Dark theme
    const applyTheme = (isDark: boolean) => {
      const nextEnv = createStudioEnvironment(renderer, isDark);
      scene.environment = nextEnv;
      envTexture.dispose();
      envTexture = nextEnv;

      ambient.intensity = isDark ? 0.35 : 0.7;
      nucleusMat.color.set(isDark ? '#2a2421' : '#1e1b18');
      nucleusMat.metalness = isDark ? 0.9 : 0.86;
      nucleusMat.emissive.set(isDark ? '#7c2d12' : '#4a1d11');
      nucleusMat.emissiveIntensity = isDark ? 0.22 : 0.16;

      cageMat.color.set(isDark ? '#d97757' : '#535146');
      cageMat.opacity = isDark ? 0.3 : 0.34;

      ringMatTerracotta.color.set(isDark ? '#d97757' : '#c96442');
      ringMatInk.color.set(isDark ? '#c3c0b6' : '#141413');
      ringMatIris.color.set(isDark ? '#9c87f5' : '#7c65e6');

      renderer.render(scene, camera);
    };

    const classObserver = new MutationObserver(() => {
      applyTheme(document.documentElement.classList.contains('dark'));
    });
    classObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const handleResize = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    handleResize();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerTarget.x = Math.max(-1, Math.min(1, nx));
      pointerTarget.y = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onContextLost();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame);
      if (!isVisible || document.hidden) return;

      const elapsed = (now - startTime) * 0.001;
      const scrollProgress = scrollProxyRef.current.progress;

      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = basePositions[i];
        const by = basePositions[i + 1];
        const bz = basePositions[i + 2];
        const wave =
          Math.sin(bx * 2.4 + elapsed * 1.15) *
          Math.cos(by * 2.2 - elapsed * 0.95) *
          Math.sin(bz * 2.1 + elapsed * 0.85);
        const scale = 1 + wave * 0.05;
        arr[i] = bx * scale;
        arr[i + 1] = by * scale;
        arr[i + 2] = bz * scale;
      }
      posAttr.needsUpdate = true;
      nucleusGeo.computeVertexNormals();

      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.045;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.045;

      rootGroup.rotation.y =
        elapsed * 0.18 + pointerCurrent.x * 0.42 + scrollProgress * 1.35;
      rootGroup.rotation.x =
        pointerCurrent.y * 0.28 + scrollProgress * 0.35;

      camera.position.z = 7.35 - scrollProgress * 0.65;

      if (rings[0]) rings[0].rotation.z += 0.0032;
      if (rings[1]) rings[1].rotation.x -= 0.0024;
      if (rings[2]) rings[2].rotation.y += 0.0028;
      cageLines.rotation.y = -elapsed * 0.09;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      classObserver.disconnect();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      nucleusGeo.dispose();
      nucleusMat.dispose();
      cageEdgesGeo.dispose();
      cageMat.dispose();
      ringGeos.forEach((g) => g.dispose());
      ringMatTerracotta.dispose();
      ringMatInk.dispose();
      ringMatIris.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onContextLost, scrollProxyRef]);

  return <div ref={containerRef} className="h-full w-full" />;
}
