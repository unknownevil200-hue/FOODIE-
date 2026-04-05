/**
 * MapTracker Component
 * Real-time location tracking with react-leaflet
 * Shows delivery agent location and user location
 */

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './MapTracker.css';

// Fix Leaflet's default icon issue in React
delete L.Icon.Default.prototype._getIconUrl;

const userIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const agentIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-orange.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const MapTracker = ({ userLocation, status = 'Out for Delivery' }) => {
  const DEFAULT_USER_LAT = 28.6139;
  const DEFAULT_USER_LNG = 77.209;
  const DEFAULT_RESTAURANT_LAT = 28.5355;
  const DEFAULT_RESTAURANT_LNG = 77.391;

  const userLat = userLocation?.lat || DEFAULT_USER_LAT;
  const userLng = userLocation?.lng || DEFAULT_USER_LNG;

  const [agentPos, setAgentPos] = useState([DEFAULT_RESTAURANT_LAT, DEFAULT_RESTAURANT_LNG]);
  const userPos = [userLat, userLng];

  useEffect(() => {
    let interval;
    if (status === 'Out for Delivery') {
      let step = 0;
      const totalSteps = 100;
      interval = setInterval(() => {
        step++;
        const lat = DEFAULT_RESTAURANT_LAT + (userLat - DEFAULT_RESTAURANT_LAT) * (step / totalSteps);
        const lng = DEFAULT_RESTAURANT_LNG + (userLng - DEFAULT_RESTAURANT_LNG) * (step / totalSteps);
        setAgentPos([lat, lng]);

        if (step >= totalSteps) clearInterval(interval);
      }, 500); // Faster simulation (around 50 seconds to complete)
    } else if (status === 'Delivered') {
      setAgentPos(userPos);
    }
    return () => clearInterval(interval);
  }, [status, userLat, userLng, userPos]);

  return (
    <div className="map-tracker">
      <div className="map-header">
        <h3>📍 Real-Time Delivery Tracking</h3>
      </div>
      
      <div className="map-container" style={{ height: '300px', width: '100%', borderRadius: '10px', overflow: 'hidden' }}>
        <MapContainer center={userPos} zoom={12} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={userPos} icon={userIcon}>
            <Popup>Your Location</Popup>
          </Marker>
          <Marker position={agentPos} icon={agentIcon}>
            <Popup>Delivery Agent</Popup>
          </Marker>
          {status === 'Out for Delivery' && (
            <Polyline positions={[userPos, agentPos]} color="#FF6B35" weight={4} dashArray="10, 10" />
          )}
        </MapContainer>
      </div>

      <div className="map-footer">
        <div className="status-info">
          <div className="info-item">
            <span className="label">📍 Status:</span>
            <span className="value">{status}</span>
          </div>
          <div className="info-item">
            <span className="label">📞 Agent:</span>
            <span className="value">+91-9876543210</span>
          </div>
        </div>

        <div className="map-legend">
          <div className="legend-item">
            <div className="legend-color user" style={{ backgroundColor: '#2b82cb' }}></div>
            <span>Your Location</span>
          </div>
          <div className="legend-item">
            <div className="legend-color agent" style={{ backgroundColor: '#cb8427' }}></div>
            <span>Delivery Agent</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapTracker;
