import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBoxGeometry } from 'three-stdlib';
import { extend } from '@react-three/fiber';

extend({ RoundedBoxGeometry });

const RoundedCube = ({ position, color = "#F6F7ED", delay = 0 }) => {
  const meshRef = useRef();
  
  useFrame(({ clock }) => {
    if (meshRef.current) {
      const time = clock.getElapsedTime();
      
      if (time > delay) {
        const progress = Math.min((time - delay) * 2, 1); // Ускорил анимацию
        meshRef.current.scale.setScalar(progress);
        
        if (progress < 0.3) {
          const pulse = 1 + Math.sin(time * 10) * 0.1;
          meshRef.current.scale.setScalar(progress * pulse);
        }
      } else {
        meshRef.current.scale.setScalar(0);
      }
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <roundedBoxGeometry args={[1, 1, 1, 4, 0.275]} />
      <meshStandardMaterial
        color={color}
        metalness={0}
        roughness={0}
      />
    </mesh>
  );
};

export default RoundedCube;