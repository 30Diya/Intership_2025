import React, { useState, useEffect } from 'react';
import './CountryStateManager.css';

const CountryStateManager = () => {
  const [countries, setCountries] = useState({});
  const [newCountry, setNewCountry] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [newState, setNewState] = useState('');

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('countryStateData');
    if (stored) {
      setCountries(JSON.parse(stored));
    }
  }, []);

  // Save to localStorage on countries change
  useEffect(() => {
    localStorage.setItem('countryStateData', JSON.stringify(countries));
  }, [countries]);

  // Auto-select newly added country
  useEffect(() => {
    const trimmedCountry = newCountry.trim();
    if (trimmedCountry && countries.hasOwnProperty(trimmedCountry) && countries[trimmedCountry].length === 0) {
      setSelectedCountry(trimmedCountry);
    }
  }, [countries, newCountry]);

  const handleAddCountry = () => {
    const trimmedCountry = newCountry.trim();
    if (!trimmedCountry) return alert('Please enter a country name');
    if (countries.hasOwnProperty(trimmedCountry)) return alert('Country already exists');

    setCountries(prev => ({
      ...prev,
      [trimmedCountry]: []
    }));
    setNewCountry('');
    alert(`Country "${trimmedCountry}" added`);
  };

  const handleAddState = () => {
    const trimmedState = newState.trim();
    if (!selectedCountry) return alert('Please select a country first');
    if (!trimmedState) return alert('Please enter a state name');

    setCountries(prev => ({
      ...prev,
      [selectedCountry]: [...prev[selectedCountry], trimmedState]
    }));
    setNewState('');
    alert(`State "${trimmedState}" added to ${selectedCountry}`);
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all countries and states?')) {
      setCountries({});
      setSelectedCountry('');
      localStorage.removeItem('countryStateData');
    }
  };

  return (
    <div className="container">
      <h2>Add Country</h2>
      <input
        type="text"
        placeholder="Enter country name"
        value={newCountry}
        onChange={(e) => setNewCountry(e.target.value)}
      />
      <button onClick={handleAddCountry}>Add Country</button>

      <h2>Add State</h2>
      <select
        value={selectedCountry}
        onChange={(e) => setSelectedCountry(e.target.value)}
      >
        <option value="">Select Country</option>
        {Object.keys(countries).map((country) => (
          <option key={country} value={country}>{country}</option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Enter state name"
        value={newState}
        onChange={(e) => setNewState(e.target.value)}
      />
      <button onClick={handleAddState}>Add State</button>

      <button className="clear-btn" onClick={handleClearAll}>Clear All</button>

      <div className="list">
        {Object.entries(countries).map(([country, states]) => (
          <div className="country-block" key={country}>
            <div className="country-name">{country}</div>
            <ul className="state-list">
              {states.map((state, index) => (
                <li key={index}>{state}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountryStateManager;
