import React, {useRef, useMemo} from 'react';
import { useFrame } from '@react-three/fiber'
import CubeMesh from './CubeMesh'

const Color = (color) => {
    const code = {
        "green": "#38B000",
        "red": "#C44536",
        "blue": "#3A86FF",
        "white": "#F8F9FA",
        "black": "#212529",
    }

    return code[color] || "#F6F7ED";
}

const Grid = ({ size = 10, gridMap = {} }) => {
    const map = () => {
        return Array.from({ length: size }, (_, x) =>
            Array.from({ length: size }, (_, y) =>
                Array.from({ length: size }, (_, z) => {
                    return gridMap[`${x}.${y}.${z}`] || "none";
                })
            )
        );
    }

    const gridData = map();
    const cubes = [];

    for (let x = 0; x < size; x++) {
        for (let y = 0; y < size; y++) {
            for (let z = 0; z < size; z++) {
                const cellValue = gridData[x][y][z];
                if (cellValue !== "none") {
                    cubes.push(
                        <CubeMesh
                            key={`${x}-${y}-${z}`}
                            position={[x - size / 2 + 0.5, y - size / 2 + 0.5, z - size / 2 + 0.5]}
                            color={Color(cellValue)}
                        />
                    );
                }
            }
        }
    }

    return <>{cubes}</>;
}

export default Grid;