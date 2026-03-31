/**
 * MapTracker Component
 * Real-time location tracking with Google Maps API
 * Shows delivery agent location and user location
 */

import React, { useEffect, useRef, useState } from 'react';
import './MapTracker.css';

const MapTracker = ({ orderId, userLocation, status = 'Out for Delivery' }) => {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [markers, setMarkers] = useState([]);
  const [agentLocation, setAgentLocation] = useState(null);

  // Default locations (if not provided, use mock data)
  const DEFAULT_USER_LAT = 28.6139;
  const DEFAULT_USER_LNG = 77.209;

  // Mock delivery agent start location (restaurant)
  const DEFAULT_RESTAURANT_LAT = 28.5355;
  const DEFAULT_RESTAURANT_LNG = 77.391;

  useEffect(() => {
    // Check if Google Maps API is loaded
    if (!window.google) {
      console.error('Google Maps API not loaded. Check your API key.');
      // Still load map without API
      initializeBasicMap();
      return;
    }

    initializeMap();
  }, []);

  /**
   * Initialize Google Map
   */
  const initializeMap = () => {
    if (!mapRef.current) return;

    const userLat = userLocation?.lat || DEFAULT_USER_LAT;
    const userLng = userLocation?.lng || DEFAULT_USER_LNG;

    const map = new window.google.maps.Map(mapRef.current, {
      zoom: 14,
      center: { lat: userLat, lng: userLng },
      mapTypeControl: true,
      fullscreenControl: true,
      zoomControl: true,
      streetViewControl: false
    });

    setMap(map);

    // Add user location marker
    const userMarker = new window.google.maps.Marker({
      position: { lat: userLat, lng: userLng },
      map: map,
      title: 'Your Location',
      icon: {
        path: window.google.maps.SymbolPath.CIRCLE,
        scale: 10,
        fillColor: '#4285F4',
        fillOpacity: 1,
        strokeColor: '#fff',
        strokeWeight: 2
      }
    });

    // Add delivery agent marker (simulated)
    const agentMarker = new window.google.maps.Marker({
      position: { lat: DEFAULT_RESTAURANT_LAT, lng: DEFAULT_RESTAURANT_LNG },
      map: map,
      title: 'Delivery Agent',
      icon: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"%3E%3Cpath fill="%23FF6B35" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/%3E%3C/svg%3E'
    });

    setMarkers([userMarker, agentMarker]);
    setAgentLocation({ lat: DEFAULT_RESTAURANT_LAT, lng: DEFAULT_RESTAURANT_LNG });

    // Draw route line between user and agent
    if (status === 'Out for Delivery') {
      drawRoute(map, userMarker.getPosition(), agentMarker.getPosition());
    }

    // Simulate agent movement
    if (status === 'Out for Delivery') {
      simulateAgentMovement(map, agentMarker, userMarker);
    }
  };

  /**
   * Basic map without Google Maps API
   */
  const initializeBasicMap = () => {
    if (!mapRef.current) return;
    mapRef.current.innerHTML = `
      <div style="
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        text-align: center;
        padding: 20px;
      ">
        <div>
          <h3 style="margin-top: 0;">📍 Location Tracking</h3>
          <p>Google Maps API key not configured.</p>
          <p style="font-size: 12px; opacity: 0.8;">
            Add your Google Maps API key to enable real-time tracking.
          </p>
          <div style="margin-top: 20px;">
            <p><strong>📍 Your Location:</strong> Simulated at home</p>
            <p><strong>🚚 Delivery Agent:</strong> On the way (simulated)</p>
            <p><strong>⏱️ ETA:</strong> ~20 minutes</p>
          </div>
        </div>
      </div>
    `;
  };

  /**
   * Draw route between two points
   */
  const drawRoute = (map, origin, destination) => {
    if (!window.google) return;

    const polyline = new window.google.maps.Polyline({
      path: [origin, destination],
      geodesic: true,
      strokeColor: '#FF6B35',
      strokeOpacity: 0.7,
      strokeWeight: 4,
      map: map,
      icons: [
        {
          icon: {
            path: window.google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
            scale: 3,
            fillColor: '#FF6B35',
            fillOpacity: 1,
            strokeColor: '#fff',
            strokeWeight: 1
          },
          offset: '100%'
        }
      ]
    });
  };

  /**
   * Simulate agent movement towards user
   */
  const simulateAgentMovement = (map, agentMarker, userMarker) => {
    let step = 0;
    const totalSteps = 100;

    const userPos = userMarker.getPosition();
    const startPos = agentMarker.getPosition();

    const interval = setInterval(() => {
      step++;

      // Calculate intermediate position
      const lat = startPos.lat() + (userPos.lat() - startPos.lat()) * (step / totalSteps);
      const lng = startPos.lng() + (userPos.lng() - startPos.lng()) * (step / totalSteps);

      agentMarker.setPosition({ lat, lng });

      // Center map on agent
      map.panTo(agentMarker.getPosition());

      if (step >= totalSteps) {
        clearInterval(interval);
      }
    }, 200);

    return () => clearInterval(interval);
  };

  const handleRefresh = () => {
    // Reload map
    if (mapRef.current) {
      setMarkers([]);
      setMap(null);
      mapRef.current.innerHTML = '';
      initializeMap();
    }
  };

  return (
    <div className="map-tracker">
      <div className="map-header">
        <h3>📍 Real-Time Delivery Tracking</h3>
        <button className="refresh-btn" onClick={handleRefresh} title="Refresh map">
          🔄
        </button>
      </div>

      {/* Map Container */}
      <div className="map-container" ref={mapRef}></div>

      {/* Status Info */}
      <div className="map-footer">
        <div className="status-info">
          <div className="info-item">
            <span className="label">📍 Status:</span>
            <span className="value">{status}</span>
          </div>
          <div className="info-item">
            <span className="label">⏱️ ETA:</span>
            <span className="value">~20 minutes away</span>
          </div>
          <div className="info-item">
            <span className="label">📞 Agent:</span>
            <span className="value">+91-9876543210</span>
          </div>
        </div>

        <div className="map-legend">
          <div className="legend-item">
            <div className="legend-color user"></div>
            <span>Your Location</span>
          </div>
          <div className="legend-item">
            <div className="legend-color agent"></div>
            <span>Delivery Agent</span>
          </div>
        </div>
      </div>

      {/* API Warning */}
      {!window.google && (
        <div className="api-warning">
          ⚠️ Google Maps API not loaded. Showing simulated tracking.
        </div>
      )}
    </div>
  );
};

export default MapTracker;
