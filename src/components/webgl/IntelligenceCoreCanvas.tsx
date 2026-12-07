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
 * Generates a studio softbox reflection environment texture using PMREMGenerator
 * so obsidian-chrome and brushed metallic surfaces gleam cleanly without external HDRIs.
 */
function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const studioScene = new THREE.Scene();
  studioScene.background = new THREE.Color('#050508');

  const boxGeo = new THREE.PlaneGeometry(1, 1);

  const keyLightPanel = new THREE.Mesh(
    boxGeo,
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(2.4), side: THREE.DoubleSide })
  );
  keyLightPanel.position.set(5, 6, 4);
  keyLightPanel.scale.set(6, 4, 1);
  keyLightPanel.lookAt(0, 0, 0);
  studioScene.add(keyLightPanel);

  const fillPanel = new THREE.Mesh(
    boxGeo,
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#dbeafe').multiplyScalar(1.3), side: THREE.DoubleSide })
  );
  fillPanel.position.set(-6, 2, 5);
  fillPanel.scale.set(5, 3, 1);
  fillPanel.lookAt(0, 0, 0);
  studioScene.add(fillPanel);

  const violetRimStrip = new THREE.Mesh(
    boxGeo,
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#8B5CF6').multiplyScalar(3.2), side: THREE.DoubleSide })
  );
  violetRimStrip.position.set(-4, -3, -5);
  violetRimStrip.scale.set(7, 2.2, 1);
  violetRimStrip.lookAt(0, 0, 0);
  studioScene.add(violetRimStrip);

  const rimTopStrip = new THREE.Mesh(
    boxGeo,
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#e9d5ff').multiplyScalar(1.8), side: THREE.DoubleSide })
  );
  rimTopStrip.position.set(3, -5, -4);
  rimTopStrip.scale.set(4, 1.5, 1);
  rimTopStrip.lookAt(0, 0, 0);
  studioScene.add(rimTopStrip);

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
 * "The Intelligence Core" — Original procedural Three.js sculpture representing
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
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTexture = createStudioEnvironment(renderer);
    scene.environment = envTexture;

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(0, 0, 7.35);

    // Subtle physical lighting augmenting PMREM studio reflections
    const ambient = new THREE.AmbientLight('#c4b5fd', 0.25);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#ffffff', 1.8);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const violetRim = new THREE.PointLight('#8B5CF6', 8, 12);
    violetRim.position.set(-2.8, -1.6, 2.2);
    scene.add(violetRim);

    const coolHighlight = new THREE.PointLight('#e2e8f0', 4, 12);
    coolHighlight.position.set(2.6, 2.2, 2.5);
    scene.add(coolHighlight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Mirror-smooth liquid-chrome sculpted nucleus (indexed sphere for smooth normals)
    const nucleusGeo = new THREE.SphereGeometry(0.98, 64, 64);
    const posAttr = nucleusGeo.attributes.position;
    const basePositions = new Float32Array(posAttr.array.length);
    basePositions.set(posAttr.array as Float32Array);

    const nucleusMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1a1a28'),
      metalness: 0.96,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0,
      envMapIntensity: 2.35,
      emissive: new THREE.Color('#2e1065'),
      emissiveIntensity: 0.22,
    });
    const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat);
    rootGroup.add(nucleusMesh);

    // 2. Inner geodesic wireframe shell (precision analytical lattice)
    const cageSourceGeo = new THREE.IcosahedronGeometry(1.4, 1);
    const cageEdgesGeo = new THREE.EdgesGeometry(cageSourceGeo);
    cageSourceGeo.dispose();
    const cageMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#a78bfa'),
      transparent: true,
      opacity: 0.24,
    });
    const cageLines = new THREE.LineSegments(cageEdgesGeo, cageMat);
    rootGroup.add(cageLines);

    // 3. Three brushed-chrome orbital gyroscopic rings (Research · Reasoning · Creation)
    const chromeRingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#f0f0f7'),
      metalness: 0.98,
      roughness: 0.12,
      envMapIntensity: 2.1,
    });

    const ringSpecs = [
      { radius: 1.54, tube: 0.017, tiltX: 0.95, tiltY: 0.35, tiltZ: 0.2 },
      { radius: 1.78, tube: 0.014, tiltX: -0.65, tiltY: 1.05, tiltZ: -0.45 },
      { radius: 2.0, tube: 0.012, tiltX: 0.32, tiltY: -0.78, tiltZ: 1.1 },
    ];

    const rings: THREE.Mesh[] = [];
    const ringGeos: THREE.BufferGeometry[] = [];
    for (const spec of ringSpecs) {
      const geo = new THREE.TorusGeometry(spec.radius, spec.tube, 24, 128);
      ringGeos.push(geo);
      const mesh = new THREE.Mesh(geo, chromeRingMat);
      mesh.rotation.set(spec.tiltX, spec.tiltY, spec.tiltZ);
      rootGroup.add(mesh);
      rings.push(mesh);
    }

    // 4. Single restrained violet satellite node orbiting outer ring
    const nodeGeo = new THREE.OctahedronGeometry(0.085, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#c4b5fd'),
      emissive: new THREE.Color('#8B5CF6'),
      emissiveIntensity: 1.5,
      metalness: 0.5,
      roughness: 0.2,
    });
    const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
    nodeMesh.position.set(2.0, 0, 0);
    rings[2]?.add(nodeMesh);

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

    // Damped pointer tracking without React state updates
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

    // Pause render loop when scrolled off-screen or tab hidden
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

      // Subtle harmonic breathing on the liquid-chrome nucleus vertices
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = basePositions[i];
        const by = basePositions[i + 1];
        const bz = basePositions[i + 2];
        const wave =
          Math.sin(bx * 2.4 + elapsed * 1.15) *
          Math.cos(by * 2.2 - elapsed * 0.95) *
          Math.sin(bz * 2.1 + elapsed * 0.85);
        const scale = 1 + wave * 0.055;
        arr[i] = bx * scale;
        arr[i + 1] = by * scale;
        arr[i + 2] = bz * scale;
      }
      posAttr.needsUpdate = true;
      nucleusGeo.computeVertexNormals();

      // Smooth pointer interpolation
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.045;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.045;

      // Combine subtle idle spin + pointer tilt + GSAP ScrollTrigger scroll proxy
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
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      nucleusGeo.dispose();
      nucleusMat.dispose();
      cageEdgesGeo.dispose();
      cageMat.dispose();
      ringGeos.forEach((g) => g.dispose());
      chromeRingMat.dispose();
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
