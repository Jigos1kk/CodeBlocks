import React, { useMemo } from 'react';
import { Text, Billboard } from '@react-three/drei';

const CustomAxes = ({
  size = 10,
  xColor = '#ff0000',
  yColor = '#00ff00',
  zColor = '#0000ff',
  showLabels = true,
  lineWidth = 10
}) => {
  const axisLabels = useMemo(() => {
    const labels = [];

    // Labels for X axis
    for (let i = 1; i <= size; i++) {
      labels.push(
        <Billboard key={`x-label-${i}`} position={[i, -0.2, -0.2]}>
          <Text
            fontSize={0.3}
            color={xColor}
            anchorX="center"
            anchorY="middle"
          >
            {i}
          </Text>
        </Billboard>
      );
    }

    // Labels for Y axis
    for (let i = 1; i <= size; i++) {
      labels.push(
        <Billboard key={`y-label-${i}`} position={[-0.2, i, -0.2]}>
          <Text
            fontSize={0.3}
            color={yColor}
            anchorX="center"
            anchorY="middle"
          >
            {i}
          </Text>
        </Billboard>
      );
    }

    // Labels for Z axis
    for (let i = 1; i <= size; i++) {
      labels.push(
        <Billboard key={`z-label-${i}`} position={[-0.2, -0.2, i]}>
          <Text
            fontSize={0.3}
            color={zColor}
            anchorX="center"
            anchorY="middle"
          >
            {i}
          </Text>
        </Billboard>
      );
    }

    return labels;
  }, [size, xColor, yColor, zColor]);

  return (
    <group position={[-size/2, -size/2, -size/2]}>
      {/* Ось X - красная */}
      <mesh position={[(size + 2)/2, 0, 0]} rotation={[0, 0, -Math.PI/2]}>
        <cylinderGeometry args={[0.05, 0.05, (size + 2), 8]} />
        <meshBasicMaterial color={xColor} />
      </mesh>

      {/* Стрелка оси X */}
      <mesh position={[(size + 2), 0, 0]} rotation={[0, 0, -Math.PI/2]}>
        <coneGeometry args={[0.1, 0.2, 8]} />
        <meshBasicMaterial color={xColor} />
      </mesh>

      {/* Ось Y - зеленая */}
      <mesh position={[0, (size + 2)/2, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, (size + 2), 8]} />
        <meshBasicMaterial color={yColor} />
      </mesh>

      {/* Стрелка оси Y */}
      <mesh position={[0, (size + 2), 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[0.1, 0.2, 8]} />
        <meshBasicMaterial color={yColor} />
      </mesh>

      {/* Ось Z - синяя */}
      <mesh position={[0, 0, (size + 2)/2]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, (size + 2), 8]} />
        <meshBasicMaterial color={zColor} />
      </mesh>

      {/* Стрелка оси Z */}
      <mesh position={[0, 0, (size + 2)]} rotation={[Math.PI/2, 0, 0]}>
        <coneGeometry args={[0.1, 0.2, 8]} />
        <meshBasicMaterial color={zColor} />
      </mesh>

      {/* Подписи осей */}
      {showLabels && (
        <>
          <Billboard position={[(size + 2) + 0.7, 0, 0]}>
            <Text
              fontSize={0.7}
              color={xColor}
              anchorX="center"
              anchorY="middle"
            >
              X
            </Text>
          </Billboard>
          <Billboard position={[0, (size + 2) + 0.7, 0]}>
            <Text
              fontSize={0.7}
              color={yColor}
              anchorX="center"
              anchorY="middle"
            >
              Y
            </Text>
          </Billboard>
          <Billboard position={[0, 0, (size + 2) + 0.7]}>
            <Text
              fontSize={0.7}
              color={zColor}
              anchorX="center"
              anchorY="middle"
            >
              Z
            </Text>
          </Billboard>
          {/* Метки каждую единицу */}
          {axisLabels}
        </>
      )}
    </group>
  );
};

const CustomGrid = ({ size = 10, divisions = 10 }) => {
  const gridSize = size;
  const step = gridSize / divisions;

  const gridLines = useMemo(() => {
    const lines = [];

    for (let i = 0; i <= divisions; i++) {
      const pos = (i - divisions / 2) * step;

      lines.push(
        <line key={`xz-z-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([pos, 0, -gridSize/2, pos, 0, gridSize/2])}
              itemSize={3}
            />
          </bufferGeometry>
        </line>
      );

      lines.push(
        <line key={`xz-x-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([-gridSize/2, 0, pos, gridSize/2, 0, pos])}
              itemSize={3}
            />
          </bufferGeometry>
        </line>
      );
    }

    return lines;
  }, [size, divisions]);

  return (
    <group position={[0, -size/2, 0]}>
      {gridLines}
    </group>
  );
};

export { CustomAxes, CustomGrid };
