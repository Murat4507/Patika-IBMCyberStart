import React, { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Environment } from '@react-three/drei';
import { io } from 'socket.io-client';
import Dashboard from './components/Dashboard';
import RobotModel from './components/RobotModel';
import './App.css';

const socket = io('http://localhost:3001');

function App() {
  const [robotData, setRobotData] = useState(null);

  useEffect(() => {
    socket.on('connect', () => {
      console.log('Connected to backend');
    });

    socket.on('telemetry', (data) => {
      setRobotData(data);
    });

    return () => {
      socket.off('connect');
      socket.off('telemetry');
    };
  }, []);

  return (
    <>
      <Dashboard data={robotData} />

      <Canvas camera={{ position: [0, 10, 10], fov: 50 }} shadows>
        <color attach="background" args={['#1a1a1a']} />

        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} castShadow />

        <Grid infiniteGrid fadeDistance={50} sectionColor="#4f46e5" cellColor="#6366f1" />

        <RobotModel data={robotData} />

        <OrbitControls />
        <Environment preset="city" />
      </Canvas>
    </>
  );
}

export default App;
