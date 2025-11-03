import React, { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import CubeGrid from './CubeGrid';

// Компонент маленькой карты около куба
const MiniMap = ({ controlsRef, size = 5 }) => {
  return (
    <div style={{
      position: 'absolute',
      top: '20px',
      right: '20px',
      width: '200px',
      height: '200px',
      border: '2px solid #4cc9f0',
      borderRadius: '8px',
      overflow: 'hidden',
      zIndex: 10,
      backgroundColor: '#0f3460'
    }}>
      <Canvas
        camera={{ position: [8, 8, 8], fov: 50 }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />

        <CubeGrid size={2} spacing={0.05} />

        <OrbitControls
          ref={controlsRef}
          enableZoom={false}
          enablePan={false}
          enableRotate={true}
          maxPolarAngle={Math.PI}
          minPolarAngle={0}
        />
      </Canvas>
    </div>
  );
};

export default MiniMap;
