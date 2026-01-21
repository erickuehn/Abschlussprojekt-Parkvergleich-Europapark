import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ParkCheck from './pages/ParkCheck';
import ParkDetailPage from './pages/ParkDetailPage';
import ChildAttractions from './pages/ChildAttractions';
import FoodDrink from './pages/FoodDrink';
import Navbar from './components/Navbar';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="min-h-screen bg-slate-100 text-slate-800">
        <Routes>
          <Route path="/" element={<ParkCheck />} />
          <Route path="/parks" element={<ParkCheck />} />
          <Route path="/park/:id" element={<ParkDetailPage />} />
          <Route path="/kinder" element={<ChildAttractions />} />
          <Route path="/essen" element={<FoodDrink />} />
          <Route path="*" element={<ParkCheck />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
