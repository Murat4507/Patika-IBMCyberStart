import React from 'react';
import '../App.css';

const Dashboard = ({ data }) => {
  if (!data) return <div className="dashboard-container">Waiting for signal...</div>;

  return (
    <div className="dashboard-container">
      <h3>Robot Telemetry</h3>

      <div className="dashboard-item">
        <span className="label">Status:</span>
        <span className={`value ${data.status === 'OPERATIONAL' ? 'status-ok' : 'status-warn'}`}>
          {data.status}
        </span>
      </div>

      <div className="dashboard-item">
        <span className="label">Battery:</span>
        <span className="value">{data.battery.toFixed(1)}%</span>
      </div>

      <div className="dashboard-item">
        <span className="label">Temperature:</span>
        <span className="value">{data.temperature.toFixed(1)}°C</span>
      </div>

      <div className="dashboard-item">
        <span className="label">Position (X, Z):</span>
        <span className="value">
          {data.x.toFixed(2)}, {data.z.toFixed(2)}
        </span>
      </div>

      <div className="dashboard-item">
        <span className="label">Rotation:</span>
        <span className="value">{(data.rotation * (180/Math.PI)).toFixed(0)}°</span>
      </div>
    </div>
  );
};

export default Dashboard;
