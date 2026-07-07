import { personal } from '../data/personal';

export default function Footer() {
  return (
    <footer className="bg-primary dark:bg-primary-container full-width border-t border-on-primary/10">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center w-full px-8 py-20 max-w-container-max-width mx-auto">
        <div className="font-headline-md text-headline-md text-on-primary mb-12 md:mb-0 uppercase font-bold tracking-widest">
          {personal.name}
        </div>
        <div className="flex flex-col md:items-end gap-12">
          <div className="flex gap-8">
            <a href={`https://${personal.linkedin}`} target="_blank" rel="noopener noreferrer" className="font-label-caps text-label-caps text-on-primary/70 hover:text-on-primary hover:translate-x-1 transition-transform uppercase">
              LinkedIn
            </a>
            <a href={`https://${personal.github}`} target="_blank" rel="noopener noreferrer" className="font-label-caps text-label-caps text-on-primary/70 hover:text-on-primary hover:translate-x-1 transition-transform uppercase">
              GitHub
            </a>
            <a href={`mailto:${personal.email}`} className="font-label-caps text-label-caps text-on-primary/70 hover:text-on-primary hover:translate-x-1 transition-transform uppercase">
              Email
            </a>
          </div>
          <div className="font-body-md text-body-md text-on-primary/50 text-sm">
            © {new Date().getFullYear()} {personal.name}. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
}
