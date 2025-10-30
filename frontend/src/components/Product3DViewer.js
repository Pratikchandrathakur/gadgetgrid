import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const ProductModel = ({ productType }) => {
  const meshRef = useRef();
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
    }
  });

  // Different 3D models based on product type
  const renderModel = () => {
    switch (productType) {
      case 'laptop':
        return (
          <group ref={groupRef}>
            {/* Laptop base */}
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[3, 0.1, 2]} />
              <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
            </mesh>
            {/* Laptop screen */}
            <mesh position={[0, 1.2, -0.9]} rotation={[-0.2, 0, 0]}>
              <boxGeometry args={[2.8, 1.8, 0.1]} />
              <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
            </mesh>
            {/* Screen display */}
            <mesh position={[0, 1.2, -0.85]} rotation={[-0.2, 0, 0]}>
              <planeGeometry args={[2.6, 1.6]} />
              <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.5} />
            </mesh>
          </group>
        );
      
      case 'mobile':
        return (
          <group ref={groupRef}>
            <mesh>
              <boxGeometry args={[0.8, 1.6, 0.1]} />
              <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.1} />
            </mesh>
            {/* Screen */}
            <mesh position={[0, 0, 0.051]}>
              <planeGeometry args={[0.7, 1.5]} />
              <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.3} />
            </mesh>
          </group>
        );
      
      case 'tablet':
        return (
          <group ref={groupRef}>
            <mesh>
              <boxGeometry args={[1.5, 2, 0.1]} />
              <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.1} />
            </mesh>
            {/* Screen */}
            <mesh position={[0, 0, 0.051]}>
              <planeGeometry args={[1.4, 1.9]} />
              <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.3} />
            </mesh>
          </group>
        );
      
      case 'accessory':
        return (
          <group ref={groupRef}>
            {/* Headphones */}
            <mesh position={[0, 0.5, 0]}>
              <torusGeometry args={[0.6, 0.1, 16, 100]} />
              <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[-0.6, 0, 0]}>
              <sphereGeometry args={[0.3, 32, 32]} />
              <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
            </mesh>
            <mesh position={[0.6, 0, 0]}>
              <sphereGeometry args={[0.3, 32, 32]} />
              <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
            </mesh>
          </group>
        );
      
      default:
        return (
          <mesh ref={groupRef}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#06b6d4" metalness={0.8} roughness={0.2} />
          </mesh>
        );
    }
  };

  return renderModel();
};

const Product3DViewer = ({ category, autoRotate = true }) => {
  return (
    <div className="w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800" data-testid="3d-viewer">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        <ProductModel productType={category} />
        <OrbitControls 
          enableZoom={true} 
          enablePan={false}
          autoRotate={autoRotate}
          autoRotateSpeed={2}
          minDistance={3}
          maxDistance={8}
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

export default Product3DViewer;