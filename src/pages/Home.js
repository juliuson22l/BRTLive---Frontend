import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (from && to) {
      navigate('/routes');
    }
  };

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.title}>Welcome to BRTLive</h1>
          <p style={styles.subtitle}>
            Your Smart Companion for Bus Rapid Transit Travel in Lagos
          </p>
          <p style={styles.description}>
            Track buses in real-time, book tickets online, and plan your journey with ease.
            Say goodbye to long queues and uncertainty.
          </p>

          <form onSubmit={handleSearch} style={styles.searchForm}>
            <div style={styles.inputGroup}>
              <input
                type="text"
                placeholder="From (e.g., CMS, Ikorodu, Oshodi)"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                style={styles.input}
                required
              />
              <input
                type="text"
                placeholder="To (e.g., Mile 12, TBS, Obalende)"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                style={styles.input}
                required
              />
            </div>
            <button type="submit" style={styles.searchButton}>
              Find Routes
            </button>
          </form>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.featuresSection}>
        <h2 style={styles.sectionTitle}>Why Choose BRTLive?</h2>
        <div style={styles.featuresGrid}>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🚍</div>
            <h3 style={styles.featureTitle}>Real-Time Tracking</h3>
            <p style={styles.featureText}>
              Know exactly where your bus is and when it will arrive. No more guessing or waiting in uncertainty.
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🎫</div>
            <h3 style={styles.featureTitle}>Online Booking</h3>
            <p style={styles.featureText}>
              Book your tickets in advance from anywhere. Skip the queue and board your bus hassle-free.
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>📍</div>
            <h3 style={styles.featureTitle}>Route Planning</h3>
            <p style={styles.featureText}>
              Discover all available routes, view schedules, and plan your journey with accurate fare information.
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>💳</div>
            <h3 style={styles.featureTitle}>Secure Payments</h3>
            <p style={styles.featureText}>
              Pay safely with multiple payment options. Your transactions are encrypted and protected.
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>📱</div>
            <h3 style={styles.featureTitle}>Mobile Friendly</h3>
            <p style={styles.featureText}>
              Access BRTLive on any device - desktop, tablet, or mobile. Track your bus on the go.
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>⏱️</div>
            <h3 style={styles.featureTitle}>Save Time</h3>
            <p style={styles.featureText}>
              Reduce waiting time and plan your schedule better. Know arrival times and make informed decisions.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section style={styles.howItWorksSection}>
        <h2 style={styles.sectionTitle}>How It Works</h2>
        <div style={styles.stepsContainer}>
          <div style={styles.step}>
            <div style={styles.stepNumber}>1</div>
            <h3 style={styles.stepTitle}>Search Routes</h3>
            <p style={styles.stepText}>
              Enter your starting point and destination to find available BRT routes.
            </p>
          </div>

          <div style={styles.step}>
            <div style={styles.stepNumber}>2</div>
            <h3 style={styles.stepTitle}>Track Your Bus</h3>
            <p style={styles.stepText}>
              View real-time bus locations on an interactive map and see estimated arrival times.
            </p>
          </div>

          <div style={styles.step}>
            <div style={styles.stepNumber}>3</div>
            <h3 style={styles.stepTitle}>Book & Pay</h3>
            <p style={styles.stepText}>
              Select your preferred bus, choose your seat, and complete secure payment online.
            </p>
          </div>

          <div style={styles.step}>
            <div style={styles.stepNumber}>4</div>
            <h3 style={styles.stepTitle}>Board & Travel</h3>
            <p style={styles.stepText}>
              Show your digital ticket, board the bus, and enjoy a comfortable journey.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={styles.statsSection}>
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>50+</div>
            <div style={styles.statLabel}>Active Routes</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>200+</div>
            <div style={styles.statLabel}>Buses Tracked</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>10k+</div>
            <div style={styles.statLabel}>Daily Commuters</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>24/7</div>
            <div style={styles.statLabel}>Service Available</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Ready to Start Your Journey?</h2>
        <p style={styles.ctaText}>
          Join thousands of commuters who trust BRTLive for their daily travel
        </p>
        <button 
          style={styles.ctaButton}
          onClick={() => navigate('/routes')}
        >
          Explore Routes Now
        </button>
      </section>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
  },
  hero: {
    backgroundImage: 'linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url("/brt-bus.jpg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    color: 'white',
    padding: '80px 20px',
    textAlign: 'center',
  },
  heroContent: {
    maxWidth: '900px',
    margin: '0 auto',
  },
  title: {
    fontSize: '48px',
    fontWeight: 'bold',
    margin: '0 0 20px 0',
  },
  subtitle: {
    fontSize: '24px',
    margin: '0 0 15px 0',
    fontWeight: '300',
  },
  description: {
    fontSize: '18px',
    margin: '0 0 40px 0',
    lineHeight: '1.6',
    opacity: '0.9',
  },
  searchForm: {
    maxWidth: '700px',
    margin: '0 auto',
  },
  inputGroup: {
    display: 'flex',
    gap: '15px',
    marginBottom: '15px',
    flexWrap: 'wrap',
  },
  input: {
    flex: '1',
    minWidth: '250px',
    padding: '18px',
    fontSize: '16px',
    border: 'none',
    borderRadius: '10px',
    outline: 'none',
  },
  searchButton: {
    width: '100%',
    padding: '18px',
    fontSize: '20px',
    fontWeight: 'bold',
    backgroundColor: '#c83d3d',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  featuresSection: {
    padding: '80px 20px',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  sectionTitle: {
    fontSize: '36px',
    textAlign: 'center',
    marginBottom: '50px',
    color: '#2c3e50',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
  },
  featureCard: {
    backgroundColor: 'white',
    padding: '40px 30px',
    borderRadius: '15px',
    textAlign: 'center',
    boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
    transition: 'transform 0.3s, box-shadow 0.3s',
  },
  featureIcon: {
    fontSize: '48px',
    marginBottom: '20px',
  },
  featureTitle: {
    fontSize: '22px',
    margin: '0 0 15px 0',
    color: '#2c3e50',
  },
  featureText: {
    fontSize: '16px',
    lineHeight: '1.6',
    color: '#7f8c8d',
    margin: 0,
  },
  howItWorksSection: {
    backgroundColor: '#fff',
    padding: '80px 20px',
  },
  stepsContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '40px',
  },
  step: {
    textAlign: 'center',
  },
  stepNumber: {
    width: '60px',
    height: '60px',
    backgroundColor: '#667eea',
    color: 'white',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
    fontWeight: 'bold',
    margin: '0 auto 20px',
  },
  stepTitle: {
    fontSize: '20px',
    margin: '0 0 12px 0',
    color: '#2c3e50',
  },
  stepText: {
    fontSize: '16px',
    lineHeight: '1.6',
    color: '#7f8c8d',
    margin: 0,
  },
  statsSection: {
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '60px 20px',
  },
  statsGrid: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '30px',
  },
  statCard: {
    textAlign: 'center',
  },
  statNumber: {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#667eea',
  },
  statLabel: {
    fontSize: '18px',
    opacity: '0.9',
  },
  ctaSection: {
    backgroundColor: '#ecf0f1',
    padding: '80px 20px',
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: '36px',
    margin: '0 0 15px 0',
    color: '#2c3e50',
  },
  ctaText: {
    fontSize: '18px',
    margin: '0 0 30px 0',
    color: '#7f8c8d',
  },
  ctaButton: {
    padding: '18px 50px',
    fontSize: '20px',
    fontWeight: 'bold',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
};

export default Home;
