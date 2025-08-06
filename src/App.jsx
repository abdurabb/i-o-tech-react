import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import ServiceDetails from './pages/ServiceDetails';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services/:id" element={<ServiceDetails />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
