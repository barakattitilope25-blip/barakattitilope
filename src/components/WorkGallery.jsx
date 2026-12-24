import { useState } from 'react';
import { projects } from '../data/projects';

const WorkGallery = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  // Group projects by category
  const groupedProjects = projects.reduce((acc, project) => {
    if (!acc[project.category]) {
      acc[project.category] = [];
    }
    acc[project.category].push(project);
    return acc;
  }, {});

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
              {/* Category Title */}
              <div className="flex items-center gap-2 xs:gap-3">
                <h3 className="text-lg xs:text-xl md:text-2xl font-bold text-white">{category}</h3>
                <span className="text-gray-500 text-[10px] xs:text-xs md:text-sm">({categoryProjects.length})</span>
              </div>

              {/* Collage Grid - Medium-sized items */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-2 xs:gap-3 md:gap-4">
                {categoryProjects.map((project, index) => (
                  <button
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="group relative aspect-video bg-dark-800 rounded-lg overflow-hidden hover:ring-2 hover:ring-primary transition-all duration-300 border border-white/5"
                  >
                    {/* Video/Poster Thumbnail Preview */}
                    {project.poster ? (
                      <img
                        src={project.poster}
                        alt={project.title}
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

                    {/* Hover Overlay with Project Info */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-0 left-0 right-0 p-2 xs:p-3">
                        <p className="text-white text-[11px] xs:text-xs font-semibold line-clamp-1 mb-0.5">{project.title}</p>
                        <p className="text-gray-300 text-[9px] xs:text-[10px] line-clamp-1 mb-0.5">{project.client}</p>
                        <p className="text-gray-400 text-[9px] xs:text-[10px] line-clamp-1">{project.role}</p>
                      </div>
                    </div>

                    {/* Play Icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-primary rounded-full p-2 xs:p-3">
                        <svg className="w-4 h-4 xs:w-5 xs:h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>

                    {/* Project Number Badge */}
                    <div className="absolute top-1.5 left-1.5 xs:top-2 xs:left-2 bg-dark-900/90 backdrop-blur-sm text-white text-[9px] xs:text-[10px] font-mono px-1.5 py-0.5 xs:px-2 rounded-full">
                      {String(index + 1).padStart(2, '0')}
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
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-dark-800 rounded-xl xs:rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-start p-4 xs:p-6 md:p-8 border-b border-dark-700">
              <div className="flex-1 pr-3 xs:pr-4">
                <h3 className="text-xl xs:text-2xl md:text-3xl font-bold text-white mb-1.5 xs:mb-2">{selectedProject.title}</h3>
                <div className="flex flex-wrap items-center gap-2 xs:gap-3 text-xs xs:text-sm mb-1">
                  <span className="text-gray-400">{selectedProject.category}</span>
                  <span className="text-gray-600">·</span>
                  <span className="text-gray-400">{selectedProject.year}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 xs:gap-3 text-xs xs:text-sm">
                  <span className="text-primary">{selectedProject.client}</span>
                  <span className="text-gray-600">·</span>
                  <span className="text-gray-400">{selectedProject.role}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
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
                  src={selectedProject.videoUrl}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              )}
            </div>

            {/* Details */}
            <div className="p-4 xs:p-6 md:p-8">
              <p className="text-gray-300 text-sm xs:text-base md:text-lg mb-4 xs:mb-6 leading-relaxed">{selectedProject.description}</p>
              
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
          </div>
        </div>
      )}
    </section>
  );
};

export default WorkGallery;
