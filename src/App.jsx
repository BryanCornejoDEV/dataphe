// src/App.jsx
import React, { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Products from './components/Products';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';
import IntroLoader from './components/IntroLoader';

// Importamos los estilos globales y componentes
import './styles/App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoaderFinish = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <div className="App">
      {/* Luces de fondo ambientales */}
      <div className="orange-glow" style={{ top: '-100px', left: '-100px' }}></div>

      {isLoading && <IntroLoader onFinish={handleLoaderFinish} />}
      
      <Navbar />
      
      <main>
        <Hero />
        <Partners />
        <Services />
        <Products />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;