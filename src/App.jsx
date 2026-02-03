import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Preparation from './pages/Preparation';
import Companies from './pages/Companies';
import DSA from './pages/DSA';
import Aptitude from './pages/Aptitude';
import Technical from './pages/Technical';
import HR from './pages/HR';
import Login from './pages/Login';

import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', transition: 'background-color 0.3s' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/preparation" element={<Preparation />} />
              <Route path="/dsa" element={<DSA />} />
              <Route path="/aptitude" element={<Aptitude />} />
              <Route path="/technical" element={<Technical />} />
              <Route path="/hr" element={<HR />} />
              <Route path="/companies" element={<Companies />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
