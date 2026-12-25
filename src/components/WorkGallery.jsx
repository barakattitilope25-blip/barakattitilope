import { useState, useEffect } from 'react';
import { projects } from '../data/projects';

const WorkGallery = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentCategory, setCurrentCategory] = useState(null);

  // Group projects by category
  const groupedProjects = projects.reduce((acc, project) => {
    if (!acc[project.category]) {
      acc[project.category] = [];
    }
    acc[project.category].push(project);
    return acc;
  }, {});

  // Get current project index within its category
  const getCurrentIndex = () => {
    if (!selectedProject || !currentCategory) return -1;
    return groupedProjects[currentCategory].findIndex(p => p.id === selectedProject.id);
  };

  // Navigate to next/previous project
  const navigateProject = (direction) => {
    if (!selectedProject || !currentCategory) return;
    
    const categoryProjects = groupedProjects[currentCategory];
    const currentIndex = getCurrentIndex();
    
    let newIndex;
    if (direction === 'next') {
      newIndex = currentIndex + 1;
      if (newIndex >= categoryProjects.length) return; // Don't loop
    } else {
      newIndex = currentIndex - 1;
      if (newIndex < 0) return; // Don't loop
    }
    
    setSelectedProject(categoryProjects[newIndex]);
  };

  // Open project and set its category
  const openProject = (project) => {
    setSelectedProject(project);
    setCurrentCategory(project.category);
  };

  // Close project
  const closeProject = () => {
    setSelectedProject(null);
    setCurrentCategory(null);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedProject) return;
      
      if (e.key === 'Escape') {
        closeProject();
      } else if (e.key === 'ArrowLeft') {
        navigateProject('prev');
      } else if (e.key === 'ArrowRight') {
        navigateProject('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, currentCategory]);

  // Touch swipe navigation for mobile
  useEffect(() => {
    if (!selectedProject) return;

    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e) => {
      touchStartX = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    };

    const handleSwipe = () => {
      const swipeThreshold = 50;
      if (touchStartX - touchEndX > swipeThreshold) {
        // Swipe left - go to next
        navigateProject('next');
      } else if (touchEndX - touchStartX > swipeThreshold) {
        // Swipe right - go to previous
        navigateProject('prev');
      }
    };

    document.addEventListener('touchstart', handleTouchStart);
    document.addEventListener('touchend', handleTouchEnd);

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [selectedProject, currentCategory]);

  const currentIndex = getCurrentIndex();
  const categoryProjects = currentCategory ? groupedProjects[currentCategory] : [];
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < categoryProjects.length - 1;

  return (
    <section id="work" className="py-6 xs:py-8 md:py-14 h-sm:py-6 px-4 xs:px-6 bg-dark-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Header - Exactly like Sam's Work page */}
        <div className="mb-5 xs:mb-6 md:mb-10">
          <h2 className="text-[3rem] xs:text-[4rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] xl:text-[11rem] font-bold leading-[0.9] tracking-tight text-white mb-3 xs:mb-4 md:mb-8">
            Work
          </h2>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 xs:gap-4 md:gap-6 mb-5 xs:mb-6 md:mb-10">
            <p className="text-xs xs:text-sm md:text-lg text-gray-400 leading-relaxed max-w-xl">
              I make motion graphics and explainer videos for brands and campaigns, from storyboard to final export. I turn ideas into clear, eye-catching visuals that connect with the right audience.
            </p>
            
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=barakattitilope25@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs xs:text-sm text-gray-400 hover:text-white transition-colors group cursor-pointer relative z-10 flex-shrink-0"
            >
              <span>Email me</span>
              <svg className="w-3 h-3 xs:w-4 xs:h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Project Categories with Collage Layout */}
        <div className="space-y-8 xs:space-y-10 md:space-y-14">
          {Object.entries(groupedProjects).map(([category, categoryProjects]) => (
            <div key={category} className="space-y-3 xs:space-y-4 md:space-y-5">
              {/* Category Title - No count */}
              <div className="flex items-center gap-2 xs:gap-3">
                <h3 className="text-lg xs:text-xl md:text-2xl font-bold text-white">{category}</h3>
              </div>

              {/* Collage Grid - Medium-sized items */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-2 xs:gap-3 md:gap-4">
                {categoryProjects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => openProject(project)}
                    className="group relative aspect-video bg-dark-800 rounded-lg overflow-hidden hover:ring-2 hover:ring-primary transition-all duration-300 border border-white/5"
                  >
                    {/* Video/Poster Thumbnail Preview */}
                    {project.poster ? (
                      <img
                        src={project.poster}
                        alt={project.title || project.category}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : project.videoType === 'local' ? (
                      <video
                        src={`${project.videoUrl}#t=1.5`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        muted
                        playsInline
                        preload="metadata"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary/20 to-dark-800 flex items-center justify-center">
                        <svg className="w-8 h-8 xs:w-10 xs:h-10 md:w-12 md:h-12 text-white/50" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    )}

                    {/* Hover Overlay - Only show if title exists */}
                    {project.title && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-2 xs:p-3">
                          <p className="text-white text-[11px] xs:text-xs font-semibold line-clamp-2">{project.title}</p>
                        </div>
                      </div>
                    )}

                    {/* Play Icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-primary rounded-full p-2 xs:p-3">
                        <svg className="w-4 h-4 xs:w-5 xs:h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-3 xs:p-4 md:p-6"
          onClick={closeProject}
        >
          {/* Previous Button */}
          {hasPrevious && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateProject('prev');
              }}
              className="absolute left-2 xs:left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 bg-dark-800/90 hover:bg-dark-700 backdrop-blur-sm text-white p-3 xs:p-4 rounded-full transition-all duration-200 hover:scale-110"
              aria-label="Previous video"
            >
              <svg className="w-5 h-5 xs:w-6 xs:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Next Button */}
          {hasNext && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateProject('next');
              }}
              className="absolute right-2 xs:right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 bg-dark-800/90 hover:bg-dark-700 backdrop-blur-sm text-white p-3 xs:p-4 rounded-full transition-all duration-200 hover:scale-110"
              aria-label="Next video"
            >
              <svg className="w-5 h-5 xs:w-6 xs:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          <div
            className="bg-dark-800 rounded-xl xs:rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto scrollbar-dark"
            onClick={(e) => e.stopPropagation()}
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: '#374151 #1f2937'
            }}
          >
            {/* Header */}
            <div className="flex justify-between items-start p-4 xs:p-6 md:p-8 border-b border-dark-700">
              <div className="flex-1 pr-3 xs:pr-4">
                {selectedProject.title ? (
                  <>
                    <h3 className="text-xl xs:text-2xl md:text-3xl font-bold text-white mb-1.5 xs:mb-2">{selectedProject.title}</h3>
                    <div className="flex flex-wrap items-center gap-2 xs:gap-3 text-xs xs:text-sm">
                      <span className="text-gray-400">{selectedProject.category}</span>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-wrap items-center gap-2 xs:gap-3 text-xs xs:text-sm">
                    <span className="text-gray-400">{selectedProject.category}</span>
                  </div>
                )}
              </div>
              <button
                onClick={closeProject}
                className="text-gray-400 hover:text-white transition-colors flex-shrink-0"
              >
                <svg className="w-6 h-6 xs:w-7 xs:h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Video */}
            <div className="aspect-video bg-black">
              {selectedProject.videoType === 'local' ? (
                <video 
                  key={selectedProject.id}
                  controls 
                  autoPlay
                  className="w-full h-full"
                  src={selectedProject.videoUrl}
                  preload="auto"
                >
                  Your browser does not support the video tag.
                </video>
              ) : (
                <iframe
                  key={selectedProject.id}
                  src={selectedProject.videoUrl}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              )}
            </div>

            {/* Tools - Only show if tools array exists and has items */}
            {selectedProject.tools && selectedProject.tools.length > 0 && (
              <div className="p-4 xs:p-6 md:p-8">
                <div className="flex flex-wrap gap-1.5 xs:gap-2">
                  {selectedProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 xs:px-4 py-1.5 xs:py-2 rounded-full bg-dark-700 text-gray-300 text-xs xs:text-sm"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default WorkGallery;
