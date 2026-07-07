import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personal } from '../data/personal';
import { projects } from '../data/projects';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const imagesToLoad = [
      personal.images.heroHeadshot,
      personal.images.heroSecondary,
      ...projects.filter(p => p.image).map(p => p.image)
    ];
    const totalItems = imagesToLoad.length + 1; // +1 for audio
    let loadedItems = 0;

    const handleLoad = () => {
      loadedItems++;
      setProgress((loadedItems / totalItems) * 100);
      if (loadedItems >= totalItems) {
        setTimeout(onComplete, 500); // Small delay for visual completion
      }
    };

    // Load images
    imagesToLoad.forEach(src => {
      const img = new Image();
      img.src = src;
      img.onload = handleLoad;
      img.onerror = handleLoad; // Count as loaded even if error, to unblock
    });

    // Load audio
    const audio = new Audio();
    audio.src = personal.audio;
    audio.oncanplaythrough = handleLoad;
    audio.onerror = handleLoad;
    audio.load();

    // Fallback timeout just in case something hangs
    const timeout = setTimeout(() => {
      setProgress(100);
      onComplete();
    }, 5000);

    return () => clearTimeout(timeout);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="w-64">
        <div className="font-headline-md text-primary text-center mb-4 uppercase tracking-widest text-sm">
          {personal.name}
        </div>
        <div className="w-full h-[2px] bg-primary/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear", duration: 0.2 }}
          />
        </div>
        <div className="text-center mt-2 font-label-caps text-xs text-secondary">
          {Math.round(progress)}%
        </div>
      </div>
    </motion.div>
  );
}
