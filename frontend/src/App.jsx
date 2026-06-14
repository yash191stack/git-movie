import React from 'react';
import { Canvas } from '@react-three/fiber';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', backgroundColor: '#0d1117' }}>
      <Canvas>
        {/* Halka sa ambient light */}
        <ambientLight intensity={0.5} />
        
        {/* Hamara 3D Wireframe Gola */}
        <mesh>
          <sphereGeometry args={[1.5, 32, 32]} />
          <meshStandardMaterial color="#58a6ff" wireframe />
        </mesh>
      </Canvas>
    </div>
  );
}

export default App;