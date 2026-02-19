import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function LiveTracking() {
  const [buses, setBuses] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState('all');

  useEffect(() => {
    // Dummy bus data - Lagos coordinates
    const dummyBuses = [
      {
        id: 1,
        route: 'CMS - Mile 12',
        position: [6.4541, 3.3947],
        speed: '45 km/h',
        passengers: 42,
        nextStop: 'Obalende'
      },
      {
        id: 2,
        route: 'Ikorodu - TBS',
        position: [6.6018, 3.5106],
        speed: '50 km/h',
        passengers: 38,
        nextStop: 'Ketu'
      },
      {
        id: 3,
        route: 'Oshodi - Abule Egba',
        position: [6.5244, 3.3086],
        speed: '40 km/h',
        passengers: 35,
        nextStop: 'Ikeja'
      },
      {
        id: 4,
        route: 'Ajah - Obalende',
        position: [6.4698, 3.5852],
        speed: '55 km/h',
        passengers: 40,
        nextStop: 'Lekki'
      }
    ];

    setBuses(dummyBuses);

    // Simulate bus movement every 5 seconds
    const interval = setInterval(() => {
      setBuses(prevBuses => 
        prevBuses.map(bus => ({
          ...bus,
          position: [
            bus.position[0] + (Math.random() - 0.5) * 0.01,
            bus.position[1] + (Math.random() - 0.5) * 0.01
          ]
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const filteredBuses = selectedRoute === 'all' 
    ? buses 
    : buses.filter(bus => bus.route === selectedRoute);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Live Bus Tracking</h1>
        <p>Track all active BRT buses in real-time</p>
      </div>

      <div style={styles.controls}>
        <label style={styles.label}>Filter by Route:</label>
        <select 
          value={selectedRoute}
          onChange={(e) => setSelectedRoute(e.target.value)}
          style={styles.select}
        >
          <option value="all">All Routes</option>
          <option value="CMS - Mile 12">CMS - Mile 12</option>
          <option value="Ikorodu - TBS">Ikorodu - TBS</option>
          <option value="Oshodi - Abule Egba">Oshodi - Abule Egba</option>
          <option value="Ajah - Obalende">Ajah - Obalende</option>
        </select>
      </div>

      <div style={styles.mapContainer}>
        <MapContainer 
          center={[6.5244, 3.3792]} 
          zoom={11} 
          style={styles.map}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; OpenStreetMap contributors'
          />
          
          {filteredBuses.map(bus => (
            <Marker key={bus.id} position={bus.position}>
              <Popup>
                <div style={styles.popup}>
                  <h3 style={styles.popupTitle}>Bus #{bus.id}</h3>
                  <p><strong>Route:</strong> {bus.route}</p>
                  <p><strong>Speed:</strong> {bus.speed}</p>
                  <p><strong>Passengers:</strong> {bus.passengers}/50</p>
                  <p><strong>Next Stop:</strong> {bus.nextStop}</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div style={styles.busList}>
        <h2>Active Buses ({filteredBuses.length})</h2>
        {filteredBuses.map(bus => (
          <div key={bus.id} style={styles.busCard}>
            <div style={styles.busHeader}>
              <span style={styles.busNumber}>Bus #{bus.id}</span>
              <span style={styles.statusBadge}>Active</span>
            </div>
            <p style={styles.busRoute}>{bus.route}</p>
            <div style={styles.busDetails}>
              <span>Speed: {bus.speed}</span>
              <span>Passengers: {bus.passengers}/50</span>
            </div>
            <p style={styles.nextStop}>Next: {bus.nextStop}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    padding: '20px',
  },
  header: {
    textAlign: 'center',
    padding: '30px 20px',
    backgroundColor: 'white',
    borderRadius: '12px',
    marginBottom: '20px',
  },
  controls: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '12px',
    marginBottom: '20px',
    display: 'flex',
    gap: '15px',
    alignItems: 'center',
  },
  label: {
    fontWeight: 'bold',
    fontSize: '16px',
  },
  select: {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    flex: '1',
    maxWidth: '300px',
  },
  mapContainer: {
    backgroundColor: 'white',
    padding: '10px',
    borderRadius: '12px',
    marginBottom: '20px',
  },
  map: {
    height: '500px',
    borderRadius: '8px',
  },
  busList: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '12px',
  },
  busCard: {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '15px',
    borderLeft: '4px solid #667eea',
  },
  busHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  },
  busNumber: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  statusBadge: {
    backgroundColor: '#27ae60',
    color: 'white',
    padding: '5px 12px',
    borderRadius: '15px',
    fontSize: '12px',
  },
  busRoute: {
    fontSize: '16px',
    color: '#667eea',
    margin: '10px 0',
  },
  busDetails: {
    display: 'flex',
    gap: '20px',
    fontSize: '14px',
    color: '#7f8c8d',
    marginBottom: '10px',
  },
  nextStop: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#2c3e50',
    margin: 0,
  },
  popup: {
    minWidth: '200px',
  },
  popupTitle: {
    margin: '0 0 10px 0',
    color: '#667eea',
  },
};

export default LiveTracking;