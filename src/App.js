import React, { useState } from 'react';
import Scene3D from './Scene';
import FormInput from './CodeInput';

const App = () => {
  const [gridMap, setGridMap] = useState({});

  const handleGridMapChange = (newGridMap) => {
    setGridMap(newGridMap);
  };

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      margin: 0,
      padding: 0,
      overflow: 'hidden'
    }}>
      <FormInput onGridMapChange={handleGridMapChange} />
      {/* Правая часть - 3D сцены */}
      <div style={{
        flex: 1,
        position: 'relative',
        backgroundColor: '#F6FEF9'
      }}>
        {/* Большая сцена */}
        <div style={{
          width: '100%',
          height: '100%'
        }}>
            <Scene3D gridMap={gridMap} />
        </div>
      </div>
    </div>
  );
};

export default App;
