import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Cylinder } from '@react-three/drei';

const RobotModel = ({ data }) => {
  const groupRef = useRef();

  useFrame(() => {
    if (groupRef.current && data) {
      // Smooth interpolation could be added here, but direct assignment for MVP
      groupRef.current.position.x = data.x;
      groupRef.current.position.z = data.z;
      groupRef.current.rotation.y = data.rotation;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Robot Body */}
      <Box args={[1, 0.5, 1.5]} position={[0, 0.5, 0]}>
        <meshStandardMaterial color="#4f46e5" />
      </Box>

      {/* Robot Head/Sensor */}
      <Box args={[0.4, 0.4, 0.4]} position={[0, 1, 0.5]}>
        <meshStandardMaterial color="#e11d48" />
      </Box>

      {/* Wheels */}
      <Cylinder args={[0.3, 0.3, 0.2, 32]} rotation={[Math.PI / 2, 0, 0]} position={[0.6, 0.3, 0.5]}>
        <meshStandardMaterial color="#333" />
      </Cylinder>
      <Cylinder args={[0.3, 0.3, 0.2, 32]} rotation={[Math.PI / 2, 0, 0]} position={[-0.6, 0.3, 0.5]}>
        <meshStandardMaterial color="#333" />
      </Cylinder>
      <Cylinder args={[0.3, 0.3, 0.2, 32]} rotation={[Math.PI / 2, 0, 0]} position={[0.6, 0.3, -0.5]}>
        <meshStandardMaterial color="#333" />
      </Cylinder>
      <Cylinder args={[0.3, 0.3, 0.2, 32]} rotation={[Math.PI / 2, 0, 0]} position={[-0.6, 0.3, -0.5]}>
        <meshStandardMaterial color="#333" />
      </Cylinder>
    </group>
  );
};

export default RobotModel;
