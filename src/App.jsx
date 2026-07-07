import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import ServicesOverview from './components/ServicesOverview';
import ProjectCarousel from './components/ProjectCarousel';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <div className="min-h-screen">
          <Nav />
          <main>
            <Hero />
            <About />
            <ServicesOverview />
            <ProjectCarousel />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
