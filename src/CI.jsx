import React, { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { 
  TextField, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel,
  InputAdornment 
} from '@mui/material';

const CompoundInterest = () => {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [time, setTime] = useState('');
  const [frequency, setFrequency] = useState('1');
  const [result, setResult] = useState(null);

  const calculateCI = () => {
    if (principal && rate && time) {
      const p = parseFloat(principal);
      const r = parseFloat(rate) / 100;
      const t = parseFloat(time);
      const n = parseFloat(frequency);
      
      // CI = P(1 + r/n)^(nt) - P
      const totalAmount = p * Math.pow((1 + r/n), (n * t));
      const interest = totalAmount - p;
      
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
    setFrequency('1');
    setResult(null);
  };

  return (
    <div className="calculator-container">
      <div className="calculator-header">
        <TrendingUp className="header-icon" />
        <h2>Compound Interest Calculator</h2>
        <p>Calculate interest using CI = P(1 + r/n)^(nt) - P</p>
      </div>

      <div className="form-grid">
        <TextField
          label="Principal Amount"
          type="number"
          value={principal}
          onChange={(e) => setPrincipal(e.target.value)}
          variant="outlined"
          fullWidth
          inputProps={{ min:0, step: 0.01 }}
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
          inputProps={{ min:0, step: 0.01 }}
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
          sx={{ backgroundColor: 'transparent', borderRadius: 2 }}
        />

        <FormControl fullWidth sx={{ backgroundColor: 'transparent', borderRadius: 2 }}>
          <InputLabel>Compounding Frequency</InputLabel>
          <Select
            value={frequency}
            label="Compounding Frequency"
            onChange={(e) => setFrequency(e.target.value)}
          >
            <MenuItem value="1">Annually</MenuItem>
            <MenuItem value="2">Semi-annually</MenuItem>
            <MenuItem value="4">Quarterly</MenuItem>
            <MenuItem value="12">Monthly</MenuItem>
            <MenuItem value="365">Daily</MenuItem>
          </Select>
        </FormControl>
      </div>

      <div className="button-group">
        <button onClick={calculateCI} className="btn-primary">
          Calculate CI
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
              <span className="result-label">Compound Interest:</span>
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

export default CompoundInterest;