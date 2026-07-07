import { Tilt } from 'react-tilt';

export default function ProjectCard({ project, index }) {
  const tiltOptions = {
    reverse: false,
    max: 10,
    perspective: 1000,
    scale: 1,
    speed: 1000,
    transition: true,
    axis: null,
    reset: true,
    easing: "cubic-bezier(.03,.98,.52,.99)",
  };

  const isEven = index % 2 === 0;
  const tapeClass = isEven ? "tape-effect-tl" : "tape-effect-tr";

  return (
    <div className="ovule-shape tactile-shadow overflow-hidden bg-white relative w-full h-full">
      <div className="p-4 md:p-8 h-full flex flex-col">
        <Tilt options={tiltOptions} className="mb-6 relative">
          <div className={`${tapeClass} polaroid-img-wrapper`}>
            <div className="aspect-[4/3] bg-surface-variant overflow-hidden relative">
              {project.image ? (
                <img 
                  src={project.image} 
                  alt={project.title} 
                  loading="lazy"
                  className="w-full h-full object-cover grayscale-duotone group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/30 flex items-center justify-center p-6 text-center group-hover:scale-105 transition-transform duration-700">
                  <span className="font-headline-md text-primary opacity-50">Case study coming soon</span>
                </div>
              )}
            </div>
          </div>
        </Tilt>
        
        <div className="flex items-start justify-between flex-1 mt-2">
          <div className="flex flex-col h-full">
            <span className="inline-block bg-primary/10 text-primary px-3 py-1 font-label-caps text-[10px] uppercase mb-4 tracking-wider w-fit">
              {project.category}
            </span>
            <h3 className="font-headline-md text-2xl text-primary mb-2 line-clamp-1">{project.title}</h3>
            <p className="font-body-md text-on-surface-variant mb-4 line-clamp-3 text-sm md:text-base">
              {project.hook}
            </p>
            {project.playStoreLink && (
              <a 
                href={project.playStoreLink} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 text-xs font-label-caps uppercase tracking-wider w-fit hover:opacity-80 transition-opacity mt-auto"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.921V2.735a1 1 0 01.609-.921zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 010 1.732l-2.807 1.627L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.991l-2.302 2.302-8.634-8.635z"/></svg>
                Google Play
              </a>
            )}
          </div>
          <div className="mt-8 shrink-0">
            <span className="material-symbols-outlined text-primary p-2 border border-primary/20 rounded-full group-hover:bg-primary group-hover:text-on-primary transition-all duration-300">
              arrow_forward
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
