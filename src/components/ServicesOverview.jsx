import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ServicesOverview() {
  const services = [
    {
      title: "AI & Automation",
      icon: "psychiatry", // We'll just render an SVG or use material symbols class if loaded
      items: ["LLM Integration", "Workflow Automation", "Predictive Modeling"]
    },
    {
      title: "Full Stack Web",
      icon: "code_blocks",
      items: ["React/Next.js Ecosystems", "Robust API Architecture", "Database Integration"]
    },
    {
      title: "Data Analytics",
      icon: "database",
      items: ["Interactive Dashboards", "Insight Generation", "Performance Analytics"]
    },
    {
      title: "Android Development",
      icon: "smartphone",
      items: ["Native Applications", "Firebase Integration", "Performance Optimization"]
    },
    {
      title: "Computer Vision",
      icon: "visibility",
      items: ["Object Detection", "Face Recognition", "Safety Monitoring"]
    }
  ];

  return (
    <section id="services" className="bg-brand-cream py-section-padding-v px-8 border-b border-primary/10">
      <div className="max-w-container-max-width mx-auto">
        <motion.h2 
          className="font-headline-md text-headline-md text-primary mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Services
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.slice(0, 3).map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 md:max-w-3xl mx-auto">
          {services.slice(3, 5).map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index + 3} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleMouseEnter = () => {
    if (window.matchMedia('(hover: hover)').matches) {
      setIsOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (window.matchMedia('(hover: hover)').matches) {
      setIsOpen(false);
    }
  };

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <motion.div 
      className="bg-white p-8 border border-primary/10 hover:border-primary/30 transition-colors shadow-sm hover:shadow-md h-fit cursor-pointer"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <div className="w-12 h-12 rounded bg-primary/5 text-primary flex items-center justify-center mb-6">
        <span className="material-symbols-outlined text-2xl">{service.icon}</span>
      </div>
      
      <div className="flex items-center justify-between border-b border-primary/10 pb-4 mb-4">
        <h3 className="font-label-caps text-label-caps text-primary uppercase select-none">
          {service.title}
        </h3>
        <motion.span 
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.2 }}
          className="material-symbols-outlined text-primary text-xl select-none"
        >
          chevron_right
        </motion.span>
      </div>

      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant pt-2">
          {service.items.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
              {item}
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}
