import { useState, useRef, useEffect } from 'react';
import { personal } from '../data/personal';
import { motion } from 'framer-motion';

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const containerRef = useRef(null);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry.isIntersecting && isPlaying) {
          audioRef.current.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [isPlaying]);

  return (
    <div ref={containerRef} className="flex items-center gap-4 mt-8 bg-white/50 backdrop-blur-sm p-2 pr-6 rounded-full inline-flex border border-primary/10 w-fit">
      <audio ref={audioRef} src={personal.audio} onEnded={() => setIsPlaying(false)} />
      
      <button 
        onClick={togglePlay}
        className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-on-primary hover:scale-105 transition-transform relative"
      >
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0.5, scale: 1 }}
            animate={{ opacity: 0, scale: 1.5 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 bg-primary rounded-full z-0"
          />
        )}
        <div className="z-10 flex items-center justify-center">
          {isPlaying ? (
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          ) : (
            <svg className="w-5 h-5 fill-current ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          )}
        </div>
      </button>
      
      <div className="flex flex-col">
        <span className="font-label-caps text-label-caps uppercase text-primary font-bold">Hear from me</span>
        <span className="text-xs text-secondary">Audio intro</span>
      </div>
      
      {isPlaying && (
        <div className="flex items-center gap-1 ml-2 h-6">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="w-1 bg-primary rounded-full"
              animate={{ height: ["20%", "100%", "20%"] }}
              transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
