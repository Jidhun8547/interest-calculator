import React, { useState } from 'react';
import { IndianRupee } from 'lucide-react';
import { TextField, InputAdornment } from '@mui/material';

const SimpleInterest = () => {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [time, setTime] = useState('');
  const [result, setResult] = useState(null);

  const calculateSI = () => {
    if (principal && rate && time) {
      const p = parseFloat(principal);
      const r = parseFloat(rate);
      const t = parseFloat(time);
      
      const interest = (p * r * t) / 100;
      const totalAmount = p + interest;
      
      setResult({
        interest: interest.toFixed(2),
        totalAmount: totalAmount.toFixed(2),
        principal: p.toFixed(2)
      });
    }
  };

  const clearForm = () => {
    setPrincipal('');
    setRate('');
    setTime('');
    setResult(null);
  };

  return (
    <div className="calculator-container">
      <div className="calculator-header">
        <IndianRupee className="header-icon" />

        <h2>Simple Interest Calculator</h2>
        <p>Calculate interest using SI = (P × R × T) / 100</p>
      </div>

      <div className="form-grid">
        
        <TextField
          label="Principal Amount"
          type="number"
          value={principal}
          onChange={(e) => setPrincipal(e.target.value)}
          variant="outlined"
          fullWidth
          inputProps={{ min:0, step:0.01}}
          InputProps={{
            startAdornment: <InputAdornment position="start">₹</InputAdornment>,
          }}
          sx={{ backgroundColor: 'transparent', borderRadius: 2 }}
        />

        <TextField
          label="Rate of Interest"
          type="number"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          variant="outlined"
          fullWidth
          inputProps={{ min:0, step:0.01}}
          
          InputProps={{
            endAdornment: <InputAdornment position="end">%</InputAdornment>,
          }}
          sx={{ backgroundColor: 'transparent', borderRadius: 2 }}
        />

        <TextField
          label="Time Period"
          type="number"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          variant="outlined"
          fullWidth
          inputProps={{ min:0, step:0.01}}
          InputProps={{
            endAdornment: <InputAdornment position="end">Years</InputAdornment>,
          }}
          sx={{ backgroundColor: 'transparent', borderRadius: 2}}
        />
      </div>

      <div className="button-group">
        <button onClick={calculateSI} className="btn-primary">
          Calculate SI
        </button>
        <button onClick={clearForm} className="btn-secondary">
          Clear
        </button>
      </div>

      {result && (
        <div className="result-card">
          <h3>Calculation Results</h3>
          <div className="result-grid">
            <div className="result-item">
              <span className="result-label">Principal Amount:</span>
              <span className="result-value">₹{result.principal}</span>
            </div>
            <div className="result-item">
              <span className="result-label">Simple Interest:</span>
              <span className="result-value">₹{result.interest}</span>
            </div>
            <div className="result-item total">
              <span className="result-label">Total Amount:</span>
              <span className="result-value">₹{result.totalAmount}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SimpleInterest;