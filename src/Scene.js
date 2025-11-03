import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei'
import Grid from './Grid';
import { CustomAxes, CustomGrid } from './CustomAxesAndGrid';

function CameraLight() {
  const lightRef = useRef();

  useFrame((state) => {
    lightRef.current.position.copy(state.camera.position);
  });

  return (
    <directionalLight
      ref={lightRef}
      intensity={1}
      castShadow
      shadow-mapSize-width={2048}
      shadow-mapSize-height={2048}
    />
  );
}

const Scene3D = ({ controlsRef, size = 10, gridMap = {} }) => {
  return (
    <Canvas
      camera={{ position: [50, 50, 50], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.5} />
      <CameraLight />

      {/* Кастомная сетка */}
      <CustomGrid size={10} divisions={10} />

      {/* Кастомные оси */}
      <CustomAxes
        size={10}
        xColor="#ff4444"
        yColor="#44ff44"
        zColor="#4444ff"
        showLabels={true}
      />

      {/* 3D сетка с кубиками */}
      <Grid size={10} gridMap={gridMap}/>

      <OrbitControls
        ref={controlsRef}
        enableZoom={true}
        enablePan={false}
        minDistance={25}
        maxDistance={35}
        maxPolarAngle={Math.PI}
        minPolarAngle={0}
      />
    </Canvas>
  );
};

export default Scene3D;
