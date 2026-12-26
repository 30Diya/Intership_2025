// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import AboutPage from './pages/AboutPage';
import Home from './pages/Home';
import Notfound from './pages/404';
import Dashboard from './pages/Dashboard';
import CountryStateManager from './pages/CountryStateManager';
import StylingFormPage from './pages/StylingFormPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/countrystatemanager" element={<CountryStateManager/>} />
        <Route path="/StylingFormPage" element={<StylingFormPage/>} />
        <Route path="*" element={<Notfound />} /> 
      </Routes>
    </Router>
  );
}
