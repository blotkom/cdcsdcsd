import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface MorphingFieldProps {
  shapeIndex: number; // 0 = Sphere (Consultancy), 1 = Chip (Hardware), 2 = Torus (Education)
}

export const MorphingField = ({ shapeIndex }: MorphingFieldProps) => {
  const count = 3000;
  const mesh = useRef<THREE.InstancedMesh>(null);
  const { viewport } = useThree();

  // Mobile Optimization: Scale down if viewport is narrow
  const isMobile = viewport.width < 5;
  const scaleFactor = isMobile ? 0.55 : 1;

  // 1. Generate Target Positions for each Shape
  const targetPositions = useMemo(() => {
    const sphere = new Float32Array(count * 3);
    const chip = new Float32Array(count * 3);
    const torus = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // --- Shape 0: Neural Sphere (AI Consultancy) ---
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = 4 + (Math.random() * 0.5); 
      
      sphere[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      sphere[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      sphere[i * 3 + 2] = r * Math.cos(phi);

      // --- Shape 1: Silicon Grid (Hardware Design) ---
      const size = Math.sqrt(count);
      const spacing = 0.2;
      const row = Math.floor(i / size);
      const col = i % size;
      const layer = Math.random() > 0.9 ? 1 : 0;
      
      chip[i * 3] = (row - size / 2) * spacing * 1.5; // Wider
      chip[i * 3 + 1] = (Math.random() * 0.5) + (layer * 1.5); 
      chip[i * 3 + 2] = (col - size / 2) * spacing;

      // --- Shape 2: Connected Torus (Educational Services) ---
      // Represents a cycle of learning and community
      const u = Math.random() * Math.PI * 2;
      const v = Math.random() * Math.PI * 2;
      const tubeRadius = 1.5;
      const mainRadius = 3.5;

      torus[i * 3] = (mainRadius + tubeRadius * Math.cos(v)) * Math.cos(u);
      torus[i * 3 + 1] = (mainRadius + tubeRadius * Math.cos(v)) * Math.sin(u);
      torus[i * 3 + 2] = tubeRadius * Math.sin(v);
    }
    
    return [sphere, chip, torus];
  }, [count]);

  const currentPositions = useMemo(() => new Float32Array(count * 3), [count]);
  
  // Initialize
  useMemo(() => {
    for (let i = 0; i < count * 3; i++) {
      currentPositions[i] = targetPositions[0][i];
    }
  }, []);

  const dummy = new THREE.Object3D();
  
  // Brand Colors matching the services
  const palette = [
    new THREE.Color('#06b6d4'), // Cyan (Consultancy)
    new THREE.Color('#8b5cf6'), // Violet (Hardware)
    new THREE.Color('#10b981'), // Emerald/Green (Education)
  ];

  useFrame((state) => {
    if (!mesh.current) return;

    const time = state.clock.getElapsedTime();
    const target = targetPositions[shapeIndex];
    const targetColor = palette[shapeIndex];

    const speed = 0.04; // Morph speed

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const iy = i * 3 + 1;
      const iz = i * 3 + 2;

      // Interpolation
      currentPositions[ix] += (target[ix] - currentPositions[ix]) * speed;
      currentPositions[iy] += (target[iy] - currentPositions[iy]) * speed;
      currentPositions[iz] += (target[iz] - currentPositions[iz]) * speed;

      // Noise / Life
      let noiseX = 0, noiseY = 0, noiseZ = 0;
      
      if (shapeIndex === 0) { // Sphere pulse
        const pulse = Math.sin(time * 2 + i) * 0.02;
        noiseX = currentPositions[ix] * pulse;
        noiseY = currentPositions[iy] * pulse;
        noiseZ = currentPositions[iz] * pulse;
      } else if (shapeIndex === 1) { // Chip flow
        noiseY = Math.sin(time * 15 + i) * 0.01;
      } else { // Torus flow
        noiseX = Math.cos(time + i) * 0.02;
        noiseY = Math.sin(time + i) * 0.02;
      }

      // Apply positions with scaling for mobile
      dummy.position.set(
        (currentPositions[ix] + noiseX) * scaleFactor,
        (currentPositions[iy] + noiseY) * scaleFactor,
        (currentPositions[iz] + noiseZ) * scaleFactor
      );

      // Rotation
      dummy.rotation.set(time * 0.1, time * 0.1, 0);
      
      const particleScale = (isMobile ? 0.04 : 0.06);
      dummy.scale.set(particleScale, particleScale, particleScale);
      
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }

    // Group Rotation
    if (mesh.current) {
        mesh.current.rotation.y += 0.002;
        // Tilt hardware (index 1) more
        const targetRotX = shapeIndex === 1 ? 0.8 : shapeIndex === 2 ? 0.5 : 0;
        mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, targetRotX, 0.05);
    }

    // Color Transition
    // @ts-ignore
    mesh.current.material.color.lerp(targetColor, 0.05);
    // @ts-ignore
    mesh.current.material.emissive.lerp(targetColor, 0.05);

    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <pointLight position={[10, 10, 10]} intensity={1.5} />
      <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial 
            transparent 
            opacity={0.8} 
            roughness={0.1}
            metalness={0.9}
        />
      </instancedMesh>
    </>
  );
};