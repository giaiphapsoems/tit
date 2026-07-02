import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToyProvider } from './context/ToyContext';
import Header from './components/Header';
import Gallery from './pages/Gallery';
import ToyForm from './pages/ToyForm';

function App() {
  return (
    <ToyProvider>
      <Router>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Gallery />} />
            <Route path="/add" element={<ToyForm />} />
            <Route path="/edit/:id" element={<ToyForm />} />
          </Routes>
        </main>
      </Router>
    </ToyProvider>
  );
}

export default App;
