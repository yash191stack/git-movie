import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';

function CyberMesh() {
  const meshRef = useRef();
  useFrame(({ clock }) => {
    meshRef.current.rotation.x = clock.getElapsedTime() * 0.2;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.3;
  });
  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[1, 0.3, 128, 32]} />
      <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.5} />
    </mesh>
  );
}

export default function App() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    if (!query) return;
    const API_KEY = '0a197519f8fcbe4762d969ac1986d05e';
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#020408', position: 'relative', overflow: 'hidden', fontFamily: 'monospace' }}>
      
      {/* Canvas Layer */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <Canvas>
          <ambientLight intensity={0.5} />
          <CyberMesh />
        </Canvas>
      </div>

      {/* Main UI Container */}
      <div style={{ position: 'relative', zIndex: 10, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <AnimatePresence mode="wait">
          {!isInitialized ? (
            <motion.div key="boot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center' }}>
              <h1 style={{ color: '#fff', fontSize: '60px', marginBottom: '20px' }}>GIT-MOVIE</h1>
              <button 
                onClick={() => setIsInitialized(true)}
                style={{ background: 'transparent', border: '1px solid #10b981', color: '#10b981', padding: '15px 40px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}
              >
                INITIALIZE_SYSTEM
              </button>
            </motion.div>
          ) : (
            <motion.div key="browser" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ width: '90vw', height: '85vh', border: '1px solid #10b981', padding: '20px', background: 'rgba(5, 10, 8, 0.95)', overflowY: 'auto' }}>
              <h2 style={{ color: '#10b981', margin: '0 0 20px 0' }}>// DATA_BROWSER_MODE</h2>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="SEARCH..." style={{ background: '#050a08', border: '1px solid #10b981', color: '#fff', padding: '10px', flex: 1 }} />
                <button onClick={handleSearch} style={{ background: '#10b981', border: 'none', padding: '10px 20px', cursor: 'pointer', fontWeight: 'bold' }}>EXECUTE</button>
                <button onClick={() => setIsInitialized(false)} style={{ border: '1px solid #10b981', background: 'transparent', color: '#10b981', padding: '10px 20px', cursor: 'pointer' }}>BACK</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '20px' }}>
                {results.map(movie => (
                  <div key={movie.id} style={{ border: '1px solid #10b981', padding: '10px', background: 'rgba(16, 185, 129, 0.05)' }}>
                    {movie.poster_path && <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} style={{ width: '100%' }} />}
                    <h4 style={{ color: '#fff', fontSize: '12px', margin: '10px 0 0 0' }}>{movie.title}</h4>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}