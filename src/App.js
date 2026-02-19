import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Home from './pages/Home';
import BusRoutes from './pages/BusRoutes';
import LiveTracking from './pages/LiveTracking';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/routes" element={<BusRoutes />} />
        <Route path="/track" element={<LiveTracking />} />
        <Route path="/login" element={
          <div style={{padding: '40px', textAlign: 'center'}}>
            <h2>Login - Coming Soon</h2>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;