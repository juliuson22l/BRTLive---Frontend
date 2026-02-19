import React, { useState, useEffect } from 'react';

function BusRoutes() {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating API call with dummy data
    // Later you'll replace this with actual API call
    setTimeout(() => {
      const dummyRoutes = [
        {
          id: 1,
          name: 'CMS - Mile 12',
          from: 'CMS',
          to: 'Mile 12',
          distance: '18 km',
          fare: '₦500',
          buses: 8,
          status: 'Active'
        },
        {
          id: 2,
          name: 'Ikorodu - TBS',
          from: 'Ikorodu',
          to: 'TBS',
          distance: '25 km',
          fare: '₦600',
          buses: 12,
          status: 'Active'
        },
        {
          id: 3,
          name: 'Oshodi - Abule Egba',
          from: 'Oshodi',
          to: 'Abule Egba',
          distance: '15 km',
          fare: '₦400',
          buses: 6,
          status: 'Active'
        },
        {
          id: 4,
          name: 'Ajah - Obalende',
          from: 'Ajah',
          to: 'Obalende',
          distance: '22 km',
          fare: '₦550',
          buses: 10,
          status: 'Active'
        }
      ];
      setRoutes(dummyRoutes);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div style={styles.loading}>
        <h2>Loading routes...</h2>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Available BRT Routes</h1>
        <p>Choose your route and track buses in real-time</p>
      </div>

      <div style={styles.routesGrid}>
        {routes.map(route => (
          <div key={route.id} style={styles.routeCard}>
            <div style={styles.routeHeader}>
              <h3 style={styles.routeName}>{route.name}</h3>
              <span style={styles.statusBadge}>{route.status}</span>
            </div>
            
            <div style={styles.routeDetails}>
              <div style={styles.detailRow}>
                <span style={styles.label}>From:</span>
                <span style={styles.value}>{route.from}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.label}>To:</span>
                <span style={styles.value}>{route.to}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.label}>Distance:</span>
                <span style={styles.value}>{route.distance}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.label}>Fare:</span>
                <span style={styles.value}>{route.fare}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.label}>Active Buses:</span>
                <span style={styles.value}>{route.buses}</span>
              </div>
            </div>

            <button style={styles.trackButton}>
              Track Buses on This Route
            </button>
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
    padding: '40px 20px',
    backgroundColor: 'white',
    borderRadius: '12px',
    marginBottom: '30px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
  },
  routesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '25px',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  routeCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  routeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    paddingBottom: '15px',
    borderBottom: '2px solid #f0f0f0',
  },
  routeName: {
    margin: 0,
    color: '#2c3e50',
    fontSize: '20px',
  },
  statusBadge: {
    backgroundColor: '#27ae60',
    color: 'white',
    padding: '5px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  routeDetails: {
    marginBottom: '20px',
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid #f0f0f0',
  },
  label: {
    color: '#7f8c8d',
    fontWeight: '500',
  },
  value: {
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  trackButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
};

export default BusRoutes;