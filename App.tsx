import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy-policy" element={<div>Privacy Policy Page</div>} />
        <Route path="/terms-of-service" element={<div>Terms of Service Page</div>} />
      </Routes>
    </Router>
  );
}

export default App;
