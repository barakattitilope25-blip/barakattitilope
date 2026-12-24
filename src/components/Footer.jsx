import { useEffect, useRef } from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const nameRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!nameRef.current) return;
      
      const footer = nameRef.current.closest('footer');
      const rect = footer.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate visibility percentage (0 to 1)
      const visibility = Math.max(0, Math.min(1, (windowHeight - rect.top) / windowHeight));
      
      // Update CSS variable for animation
      nameRef.current.style.setProperty('--scroll-progress', visibility);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <footer className="relative bg-dark-900 py-12 xs:py-16 md:py-20 h-sm:py-10 px-4 xs:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Large Dotted Name - Inline with Particle Effect */}
        <div className="mb-12 xs:mb-16 md:mb-14">
          <h2 
            ref={nameRef}
            className="font-black leading-none tracking-tighter whitespace-nowrap"
            style={{
              fontSize: 'clamp(2rem, 12vw, 6rem)', // Mobile: fluid sizing from 2rem to 6rem based on viewport
              background: `
                radial-gradient(circle, currentColor 1.5px, transparent 1.5px),
                radial-gradient(circle, currentColor 1.5px, transparent 1.5px)
              `,
              backgroundSize: '6px 6px, 6px 6px',
              backgroundPosition: '0 0, 3px 3px',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: '#3b82f6',
              opacity: 'calc(0.35 + var(--scroll-progress, 0) * 0.65)',
              transform: 'translateY(calc((1 - var(--scroll-progress, 0)) * 80px)) scale(calc(0.9 + var(--scroll-progress, 0) * 0.1))',
              transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <span className="hidden md:inline md:text-[7.5rem] lg:text-[7.5rem] xl:text-[7.5rem]">Barakat Titilope</span>
            <span className="md:hidden">Barakat Titilope</span>
          </h2>
        </div>

        {/* Footer Info */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-3 xs:gap-4 md:gap-6 pt-4 xs:pt-5 md:pt-6 border-t border-white/5">
          {/* Social Links - First on mobile, centered */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 xs:gap-4 md:gap-6 text-[10px] xs:text-xs md:text-sm text-gray-400 order-1 md:order-2">
            <a
              href="https://www.linkedin.com/in/barakatolorunlogbon"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://www.behance.net/barakatolorunlogbon"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Behance
            </a>
            <a
              href="https://www.instagram.com/pixelchic001"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
          </div>
          
          {/* Copyright - Second on mobile, centered */}
          <div className="text-[10px] xs:text-xs md:text-sm text-gray-500 order-2 md:order-1 text-center md:text-left">
            <p>© {currentYear} Barakat Titilope. Creative Designer • Motion Graphics.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
