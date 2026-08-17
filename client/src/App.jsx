import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Directory from './pages/Directory';
import Report from './pages/Report';

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative w-full min-h-screen overflow-x-hidden bg-background text-primary">
        <div className="noise-overlay"></div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/directory" element={<Directory />} />
          <Route path="/report" element={<Report />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
