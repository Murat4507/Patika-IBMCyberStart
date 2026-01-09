const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow all origins for simplicity in this demo
    methods: ["GET", "POST"]
  }
});

// Robot state
let robotState = {
  x: 0,
  y: 0, // Vertical position (usually 0)
  z: 0,
  rotation: 0,
  battery: 100,
  temperature: 30,
  status: 'IDLE'
};

// Simulation parameters
const RADIUS = 5;
const SPEED = 0.02;
let angle = 0;

// Simulation loop
setInterval(() => {
  // Move in a circle
  angle += SPEED;
  robotState.x = Math.cos(angle) * RADIUS;
  robotState.z = Math.sin(angle) * RADIUS;
  robotState.rotation = -angle; // Face the direction of movement roughly

  // Simulate battery drain
  robotState.battery = Math.max(0, robotState.battery - 0.05);
  if (robotState.battery === 0) robotState.status = 'CHARGING NEEDED';
  else robotState.status = 'OPERATIONAL';

  // Simulate temperature fluctuation
  robotState.temperature = 30 + Math.sin(Date.now() / 1000) * 5 + (Math.random() - 0.5);

  // Emit data
  io.emit('telemetry', robotState);
}, 50); // 20 updates per second

io.on('connection', (socket) => {
  console.log('A client connected');

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
