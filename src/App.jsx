import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Roadmap from './components/Roadmap';
import TechStack from './components/TechStack';

function App() {
  return (
    <div className="bg-gray-900 min-h-screen text-gray-100 selection:bg-cyberBlue/30 selection:text-white">
      <main>
        <Hero />
        <About />
        <Roadmap />
        <TechStack />
      </main>
      
      <footer className="py-8 text-center text-gray-500 text-sm border-t border-gray-800">
        <p>© {new Date().getFullYear()} Designed & Built by You. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
