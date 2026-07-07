import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personal } from '../data/personal';
import { useActiveSection } from '../hooks/useActiveSection';

export default function Nav() {
  const activeSection = useActiveSection(['work', 'services', 'about', 'contact']);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { id: 'work', label: 'Work' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="bg-background/80 backdrop-blur-md w-full top-0 sticky border-b border-primary/15 z-50">
      <div className="flex justify-between items-center w-full px-8 py-6 max-w-container-max-width mx-auto">
        <div className="font-headline-md text-headline-md tracking-normal text-primary uppercase font-bold">
          {personal.name}
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`font-label-caps text-label-caps uppercase transition-colors ${
                activeSection === link.id
                  ? 'text-primary font-bold border-b-2 border-primary pb-1'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
        
        <a href="#contact" className="hidden md:block bg-primary text-on-primary px-6 py-3 font-label-caps text-label-caps uppercase hover:opacity-80 transition-all duration-300 hover:-translate-y-0.5 shadow-sm">
          Get In Touch
        </a>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden text-primary p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-primary/15 overflow-hidden"
          >
            <div className="flex flex-col px-8 py-4 gap-4">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-label-caps text-label-caps uppercase py-2 ${
                    activeSection === link.id ? 'text-primary font-bold' : 'text-secondary'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
