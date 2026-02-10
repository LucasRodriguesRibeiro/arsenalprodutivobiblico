
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Reader from './pages/Reader';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen">
        <Routes>
          {/* Main Layout for library browsing */}
          <Route 
            path="/" 
            element={
              <>
                <Navbar />
                <main className="flex-1">
                  <Home />
                </main>
              </>
            } 
          />
          
          {/* Dedicated Reading View (without main navbar for immersion) */}
          <Route path="/read/:id" element={<Reader />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;
