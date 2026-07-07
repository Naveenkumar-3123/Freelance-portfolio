import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { projects, categories } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function ProjectCarousel() {
  const [activeCategory, setActiveCategory] = useState("All");
  const targetRef = useRef(null);
  
  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  // We map vertical scroll to horizontal scroll
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start -20%", "end 150%"]
  });

  // Apply a spring to smooth out the scroll value (great for physical mouse wheels)
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Calculate the horizontal translation.
  // We translate by -100% of the flex container's width, but offset by 100vw
  // so the last item correctly aligns with the right side of the screen.
  const x = useTransform(smoothProgress, [0, 1], ["calc(0% + 0vw)", "calc(-100% + 100vw)"]);

  // Setup intersection observer for the ovule scroll effect in the viewport
  useEffect(() => {
    if (!targetRef.current) return;
    
    const cards = targetRef.current.querySelectorAll('.ovule-card');
    
    const observerOptions = {
      root: null, // Viewport
      rootMargin: "0px -44% 0px -44%", // Narrower margin to ensure only one card is active at a time
      threshold: 0.1
    };

    const handleIntersect = (entries) => {
      entries.forEach(entry => {
        const card = entry.target;
        if (entry.isIntersecting) {
          card.classList.add('active');
          card.style.setProperty('--ovule-rotate', '0deg');
        } else {
          card.classList.remove('active');
          // Angle logic based on where card is
          const rect = card.getBoundingClientRect();
          const centerPoint = window.innerWidth / 2;
          const cardCenter = rect.left + rect.width / 2;
          const angle = (cardCenter < centerPoint) ? 10 : -10;
          card.style.setProperty('--ovule-rotate', `${angle}deg`);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    cards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, [filteredProjects]);

  return (
    <section className="bg-brand-cream relative">
      <div className="max-w-container-max-width mx-auto px-8 py-16">
        <div className="flex flex-col md:flex-row justify-between items-end border-b border-primary/15 pb-8">
          <h2 className="font-headline-md text-headline-md text-primary">Featured Projects</h2>
          
          <div className="flex gap-6 mt-6 md:mt-0 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar z-50">
            {categories.map((category) => (
              <button 
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`font-label-caps text-label-caps uppercase whitespace-nowrap transition-colors ${
                  activeCategory === category 
                    ? 'text-primary border-b-2 border-primary pb-1 font-bold' 
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Scroll Section - Height scaled by project count to control scroll speed */}
      <div ref={targetRef} style={{ height: `${filteredProjects.length * 70}vh` }} className="relative">
        <div className="sticky top-20 h-[calc(100vh-80px)] flex items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-12 md:gap-24 pl-[calc(50vw-150px)] pr-[calc(50vw-150px)] md:pl-[calc(50vw-225px)] md:pr-[calc(50vw-225px)]">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5 }}
                  className="shrink-0 w-[300px] md:w-[450px] group cursor-pointer"
                >
                  <div className="ovule-card w-full h-full">
                    <ProjectCard project={project} index={idx} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <div className="shrink-0 w-[10vw]"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
