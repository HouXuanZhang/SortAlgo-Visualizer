import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Color } from 'three';

interface Bar3DProps {
  value: number;
  maxVal: number;
  index: number;
  total: number;
  color: string;
}

const Bar3D: React.FC<Bar3DProps> = ({ value, maxVal, index, total, color }) => {
  const meshRef = useRef<Mesh>(null);
  
  // Calculate layout
  const width = total > 20 ? 0.4 : 0.8;
  const gap = 0.2;
  const spacing = width + gap;
  const totalWidth = total * spacing;
  const startX = -totalWidth / 2 + spacing / 2;
  const x = startX + index * spacing;
  
  // Normalized height (max height 10 units)
  const height = (value / maxVal) * 10;
  
  // Animation Logic using useFrame for smooth transitions
  useFrame((state, delta) => {
    if (meshRef.current) {
      // Lerp Position
      meshRef.current.position.x += (x - meshRef.current.position.x) * 10 * delta;
      
      // Lerp Height (Scale Y and Position Y)
      // Current scale
      const currentScaleY = meshRef.current.scale.y;
      const targetScaleY = height;
      const newScaleY = currentScaleY + (targetScaleY - currentScaleY) * 10 * delta;
      meshRef.current.scale.y = Math.max(0.1, newScaleY);
      meshRef.current.position.y = newScaleY / 2;

      // Lerp Color
      const currentColor = (meshRef.current.material as any).color;
      const targetColor = new Color(color);
      currentColor.lerp(targetColor, 10 * delta);
    }
  });

  return (
    <mesh ref={meshRef} position={[x, height / 2, 0]} scale={[width, height, width]}>
      <boxGeometry />
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.6} />
    </mesh>
  );
};

export default Bar3D;