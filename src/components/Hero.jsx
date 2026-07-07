import { motion } from 'framer-motion';
import { personal } from '../data/personal';
import AudioPlayer from './AudioPlayer';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="work" className="py-section-padding-v-mobile md:py-section-padding-v px-8 max-w-container-max-width mx-auto grid grid-cols-1 md:grid-cols-12 gap-grid-gutter relative min-h-[90vh] items-center">
      <motion.div 
        className="md:col-span-7 flex flex-col justify-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 
          className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary mb-6"
          variants={itemVariants}
        >
          Building Intelligent Systems That Ship
        </motion.h1>
        
        <motion.p 
          className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-8"
          variants={itemVariants}
        >
          I'm {personal.name}, a {personal.role}. A boutique approach to engineering, AI automation, and high-performance web products.
        </motion.p>
        
        <motion.div variants={itemVariants}>
          <AudioPlayer />
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 mt-12 border-t border-primary/15 bg-background/50 backdrop-blur-sm sm:bg-transparent sm:backdrop-blur-none p-4 -ml-4 sm:p-0 sm:ml-0 rounded-lg sm:rounded-none"
          variants={itemVariants}
        >
          <div>
            <div className="font-stat-number text-stat-number text-primary mb-2">{personal.projectsShipped}+</div>
            <div className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Projects Shipped</div>
          </div>
          <div>
            <div className="font-stat-number text-stat-number text-primary mb-2">{personal.yearsExperience}</div>
            <div className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Years Experience</div>
          </div>
          <div>
            <div className="font-stat-number text-stat-number text-primary mb-2">{personal.techCategories}</div>
            <div className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Tech Categories</div>
          </div>
        </motion.div>
      </motion.div>

      <div className="md:col-span-5 relative mt-16 md:mt-0 h-[500px] hidden md:block">
        <motion.div 
          className="absolute top-10 right-0 w-72 transform rotate-3 z-20 tactile-shadow tape-effect-tr polaroid-img-wrapper bg-white"
          initial={{ opacity: 0, x: 50, rotate: 10 }}
          animate={{ opacity: 1, x: 0, rotate: 3 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          whileHover={{ scale: 1.05, rotate: 0, zIndex: 30 }}
        >
          <img 
            src={personal.images.heroHeadshot} 
            alt={personal.name} 
            className="w-full h-96 object-cover grayscale-duotone hover:grayscale-0 transition-all duration-500" 
          />
        </motion.div>
        
        <motion.div 
          className="absolute bottom-10 left-0 w-64 transform -rotate-3 z-10 tactile-shadow tape-effect-tl polaroid-img-wrapper bg-white"
          initial={{ opacity: 0, x: -50, rotate: -10 }}
          animate={{ opacity: 1, x: 0, rotate: -3 }}
          transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
          whileHover={{ scale: 1.05, rotate: 0, zIndex: 30 }}
        >
          <img 
            src={personal.images.heroSecondary} 
            alt="Workspace" 
            className="w-full h-64 object-cover grayscale-duotone hover:grayscale-0 transition-all duration-500" 
          />
        </motion.div>
      </div>
    </section>
  );
}
