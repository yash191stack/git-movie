import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function AnimatedSphere() {
  const sphereRef = useRef();

  // Subtle rotation over time to keep the background dynamic
  useFrame(() => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x += 0.005;
      sphereRef.current.rotation.y += 0.005;
    }
  });

  return (
    <mesh ref={sphereRef}>
      <sphereGeometry args={[2, 32, 32]} />
      <meshStandardMaterial color="#00f0ff" wireframe />
    </mesh>
  );
}

function App() {
  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', backgroundColor: '#0a0a0c' }}>
      
      {/* 3D background layer */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}>
        <Canvas camera={{ position: [0, 0, 4] }}>
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />
          <AnimatedSphere />
        </Canvas>
      </div>

      {/* Terminal UI overlay */}
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        zIndex: 2, 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        textAlign: 'center',
        background: 'linear-gradient(180deg, rgba(10,10,12,0.4) 0%, rgba(10,10,12,0.8) 100%)',
        padding: '20px'
      }}>
        
        <p style={{ color: '#58a6ff', marginBottom: '10px', fontSize: '1.1rem', letterSpacing: '2px' }}>
          $ yash@git-movie --init
        </p>

        <h1 className="neon-text" style={{ fontSize: '3.5rem', fontWeight: 'bold', color: '#00f0ff', marginBottom: '20px' }}>
          GIT-MOVIE
        </h1>

        <p style={{ maxWidth: '600px', fontSize: '1.1rem', color: '#8b949e', marginBottom: '40px', lineHeight: '1.6' }}>
          Explore the ultimate cinematic engine. Commit your preferences, branch out into new genres, and visualize data like a senior developer.
        </p>

        <button className="neon-btn">
          INITIALIZE DASHBOARD &rarr;
        </button>

      </div>

    </div>
  );
}

export default App;