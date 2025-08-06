'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function CubesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    cubes: THREE.Mesh[];
    particleSystem: THREE.Points;
    velocities: Array<{ x: number; y: number; z: number }>;
    hoveredCube: THREE.Mesh | null;
    isPaused: boolean;
    animationId: number | null;
  } | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    
    // Setup renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.setPixelRatio(window.devicePixelRatio || 1);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x171717, 15, 30);

    const camera = new THREE.PerspectiveCamera(
      75,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 15;

    // Particle background
    const particleCount = 1000;
    const particles = new THREE.BufferGeometry();
    const posArr = new Float32Array(particleCount * 3);
    const velocities: Array<{ x: number; y: number; z: number }> = [];
    
    for (let i = 0; i < particleCount; i++) {
      posArr[i * 3] = (Math.random() - 0.5) * 30;
      posArr[i * 3 + 1] = (Math.random() - 0.5) * 30;
      posArr[i * 3 + 2] = (Math.random() - 0.5) * 30;
      velocities.push({
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.02,
        z: (Math.random() - 0.5) * 0.02,
      });
    }
    
    particles.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x88ccff,
      size: 0.06,
      transparent: true,
      opacity: 0.4,
    });
    const particleSystem = new THREE.Points(particles, particleMaterial);
    scene.add(particleSystem);

    // Grid of Cubes - monochrome
    const cubes: THREE.Mesh[] = [];
    const gridSize = 5;
    const spacing = 2;
    
    for (let x = 0; x < gridSize; x++) {
      for (let y = 0; y < gridSize; y++) {
        for (let z = 0; z < gridSize; z++) {
          const geo = new THREE.BoxGeometry(1, 1, 1);
          // Calculate lightness for subtle difference
          const l = 0.2 + 0.6 * ((x + y + z) / (gridSize * 3 - 3)); // between 0.2 and 0.8
          const gray = new THREE.Color().setHSL(0, 0, l);
          const mat = new THREE.MeshPhongMaterial({
            color: gray,
            shininess: 90,
            transparent: true,
            opacity: 0.82,
          });
          const cube = new THREE.Mesh(geo, mat);
          cube.position.x = (x - gridSize / 2) * spacing;
          cube.position.y = (y - gridSize / 2) * spacing;
          cube.position.z = (z - gridSize / 2) * spacing;
          
          // Add userData for animation
          cube.userData = {
            initialScale: 1,
            targetScale: 1,
            initialColor: mat.color.clone(),
            isSelected: false,
            initialX: cube.position.x,
            initialY: cube.position.y,
            initialZ: cube.position.z,
            rotationSpeed: 0.012,
            pulsePhase: Math.random() * Math.PI * 2,
          };
          
          scene.add(cube);
          cubes.push(cube);
        }
      }
    }

    // Lighting
    const light1 = new THREE.DirectionalLight(0xffffff, 0.95);
    light1.position.set(1, 1, 1);
    scene.add(light1);
    
    const light2 = new THREE.DirectionalLight(0xffffff, 0.35);
    light2.position.set(-1, -1, -1);
    scene.add(light2);
    
    scene.add(new THREE.AmbientLight(0x404040, 0.9));

    // Raycaster for mouse interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let hoveredCube: THREE.Mesh | null = null;
    let isPaused = false;

    // Store scene reference
    sceneRef.current = {
      scene,
      camera,
      renderer,
      cubes,
      particleSystem,
      velocities,
      hoveredCube,
      isPaused,
      animationId: null,
    };

    // Helper function to get pointer position
    function getPointer(event: MouseEvent) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
        y: -((event.clientY - rect.top) / rect.height) * 2 + 1,
      };
    }

    // Mouse event handlers
    const handleMouseMove = (event: MouseEvent) => {
      const p = getPointer(event);
      mouse.x = p.x;
      mouse.y = p.y;
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(cubes);

      if (hoveredCube && (!intersects.length || intersects[0].object !== hoveredCube)) {
        if (!hoveredCube.userData.isSelected) {
          (hoveredCube.material as THREE.MeshPhongMaterial).opacity = 0.82;
          (hoveredCube.material as THREE.MeshPhongMaterial).emissive.setHex(0x000000);
        }
        hoveredCube = null;
      }
      
      if (intersects.length) {
        const cube = intersects[0].object as THREE.Mesh;
        if (cube !== hoveredCube) {
          hoveredCube = cube;
          if (!cube.userData.isSelected) {
            (cube.material as THREE.MeshPhongMaterial).opacity = 1;
            (cube.material as THREE.MeshPhongMaterial).emissive.setHex(0x232323);
          }
        }
      }
    };

    const handleClick = () => {
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(cubes);
      if (intersects.length > 0) {
        const cube = intersects[0].object as THREE.Mesh;
        cube.userData.isSelected = !cube.userData.isSelected;
        if (cube.userData.isSelected) {
          cube.userData.targetScale = 1.47;
          cube.userData.rotationSpeed = 0.07;
          (cube.material as THREE.MeshPhongMaterial).color.setHSL(0, 0, 0.95);
          (cube.material as THREE.MeshPhongMaterial).opacity = 1;
        } else {
          cube.userData.targetScale = 1;
          cube.userData.rotationSpeed = 0.012;
          (cube.material as THREE.MeshPhongMaterial).color.copy(cube.userData.initialColor);
          (cube.material as THREE.MeshPhongMaterial).opacity = 0.82;
        }
      }
    };

    const handleWheel = (event: WheelEvent) => {
      camera.position.z = Math.max(
        5,
        Math.min(30, camera.position.z + event.deltaY * 0.001)
      );
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        isPaused = !isPaused;
        if (!isPaused && sceneRef.current) {
          sceneRef.current.isPaused = false;
          animate();
        }
      }
    };

    // Resize handler
    const handleResize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    // Animation loop
    function animate() {
      if (!sceneRef.current || sceneRef.current.isPaused) return;
      
      sceneRef.current.animationId = requestAnimationFrame(animate);

      const t = Date.now() * 0.001;
      
      // Particle movement
      const positions = particleSystem.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] += velocities[i].x;
        positions[i * 3 + 1] += velocities[i].y;
        positions[i * 3 + 2] += velocities[i].z;
        if (Math.abs(positions[i * 3]) > 15)
          positions[i * 3] = -positions[i * 3];
        if (Math.abs(positions[i * 3 + 1]) > 15)
          positions[i * 3 + 1] = -positions[i * 3 + 1];
        if (Math.abs(positions[i * 3 + 2]) > 15)
          positions[i * 3 + 2] = -positions[i * 3 + 2];
      }
      particleSystem.geometry.attributes.position.needsUpdate = true;

      // Cube animations
      cubes.forEach((cube, i) => {
        const offset = i * 0.1;
        cube.position.x = cube.userData.initialX + Math.sin(t + offset) * 0.52;
        cube.position.y = cube.userData.initialY + Math.cos(t + offset) * 0.52;
        const pulse = Math.sin(t * 2 + cube.userData.pulsePhase) * 0.09;
        const targetScale = cube.userData.targetScale + pulse;
        cube.scale.lerp(
          new THREE.Vector3(targetScale, targetScale, targetScale),
          0.13
        );
        cube.rotation.x += cube.userData.rotationSpeed;
        cube.rotation.y += cube.userData.rotationSpeed;
      });

      // Camera animation
      camera.position.x = Math.sin(t * 0.5) * 15;
      camera.position.z = Math.cos(t * 0.5) * 15;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    }

    // Add event listeners
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('click', handleClick);
    canvas.addEventListener('wheel', handleWheel);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    // Start animation
    handleResize();
    animate();

    // Cleanup function
    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('click', handleClick);
      canvas.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      
      if (sceneRef.current?.animationId) {
        cancelAnimationFrame(sceneRef.current.animationId);
      }
      
      // Cleanup Three.js resources
      cubes.forEach(cube => {
        cube.geometry.dispose();
        (cube.material as THREE.Material).dispose();
      });
      particleSystem.geometry.dispose();
      (particleSystem.material as THREE.Material).dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[540px] md:h-[640px] rounded-xl"
      style={{ outline: 'none' }}
    />
  );
}
