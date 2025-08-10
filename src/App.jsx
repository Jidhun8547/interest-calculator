import React, { useState } from 'react';
import {  TrendingUp, IndianRupee } from 'lucide-react';
import {  createTheme } from '@mui/material';
import SimpleInterest from './SI.jsx';
import CompoundInterest from './CI.jsx';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
    },
  },
});

const App = () => {
  const [activeCalculator, setActiveCalculator] = useState('simple');

  return (
    <>
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            {/* <Calculator className="app-icon" /> */}
            <h1>INTEREST CALCULATOR</h1>
            <p>Calculate Simple & Compound Interest</p>
          </div>
        </header>

        <nav className="calculator-selector">
          <button
            className={`selector-btn ${activeCalculator === 'simple' ? 'active' : ''}`}
            onClick={() => setActiveCalculator('simple')}
          >
            <IndianRupee size={20} />
            Simple Interest
          </button>
          <button
            className={`selector-btn ${activeCalculator === 'compound' ? 'active' : ''}`}
            onClick={() => setActiveCalculator('compound')}
          >
            <TrendingUp size={20} />
            Compound Interest
          </button>
        </nav>

        <main className="main-content">
          {activeCalculator === 'simple' ? <SimpleInterest /> : <CompoundInterest />}
        </main>

        <footer className="app-footer">
          <p>Jidhun K | Built with React.js & Material-UI | Responsive Design</p>
        </footer>
      </div>
    </>
  );
};

export default App;