import { motion } from 'framer-motion';
import { personal } from '../data/personal';

export default function About() {
  return (
    <section id="about" className="bg-primary-container text-on-primary-container py-section-padding-v px-8">
      <div className="max-w-container-max-width mx-auto grid grid-cols-1 md:grid-cols-12 gap-grid-gutter">
        <motion.div 
          className="md:col-span-6 pr-0 md:pr-12 border-b md:border-b-0 md:border-r border-on-primary-container/20 pb-12 md:pb-0"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-headline-md text-headline-md text-on-primary mb-6">Engineered for Excellence</h2>
          <p className="font-body-md text-body-md opacity-90 leading-relaxed">
            {personal.bio}
          </p>
        </motion.div>
        
        <motion.div 
          className="md:col-span-6 pl-0 md:pl-12 pt-12 md:pt-0"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="font-label-caps text-label-caps text-tertiary-fixed-dim uppercase mb-4 tracking-widest">The Approach</div>
          <p className="font-body-md text-body-md italic opacity-80 leading-relaxed">
            "It began with a frustration regarding how software was traditionally built—bloated, fragile, and disconnected from the end-user's tactile experience. The archive model forces a return to craftsmanship in code."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
