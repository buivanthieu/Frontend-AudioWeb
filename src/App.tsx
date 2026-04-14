import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import PlayerPage from './pages/PlayerPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0f0f0f] text-white font-sans">
        <Header />
        <main className="container mx-auto pt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/watch/:trackId" element={<PlayerPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;