import { useState } from 'react';
import Footer from '../components/Footer'

const ResumePage = () => {
  const [pdfError, setPdfError] = useState(false);

  return (
    <>
      <div className="min-h-screen bg-dark-900 pt-20 xs:pt-24 sm:pt-28 pb-12 xs:pb-16">
        <div className="w-full max-w-4xl mx-auto px-4 xs:px-6">
          {/* Header */}
          <div className="text-center mb-8 xs:mb-12">
            <h1 className="text-3xl xs:text-4xl md:text-5xl font-bold text-white mb-3 xs:mb-4">
              Resume
            </h1>
            <p className="text-sm xs:text-base text-gray-400 mb-6 xs:mb-8">
              Motion Graphics Designer & Video Editor
            </p>
            <a 
              href="/cv/Barakat_Olorunlogbon_CV_2.pdf" 
              download
              className="inline-flex items-center gap-2 px-6 xs:px-8 py-3 xs:py-4 bg-primary rounded-xl text-white text-sm xs:text-base font-medium hover:bg-primary/90 transition-all duration-300 hover:scale-105"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download PDF Resume
            </a>
          </div>

          {/* Resume Content Card */}
          <div className="bg-dark-800 rounded-2xl p-6 xs:p-8 md:p-10 shadow-2xl border border-white/5">
            {/* Profile Section */}
            <div className="mb-8 xs:mb-10 pb-6 xs:pb-8 border-b border-white/10">
              <h2 className="text-2xl xs:text-3xl font-bold text-white mb-2">Barakat Titilope Olorunlogbon</h2>
              <p className="text-base xs:text-lg text-primary mb-4">Motion Graphics Designer & Video Editor</p>
              <div className="flex flex-wrap gap-4 text-xs xs:text-sm text-gray-400">
                <a href="mailto:barakattitilope25@gmail.com" className="hover:text-white transition-colors">
                  barakattitilope25@gmail.com
                </a>
                <a href="https://www.linkedin.com/in/barakatolorunlogbon" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  LinkedIn
                </a>
                <a href="https://www.behance.net/barakatolorunlogbon" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Behance
                </a>
              </div>
            </div>

            {/* Summary */}
            <div className="mb-8 xs:mb-10">
              <h3 className="text-lg xs:text-xl font-bold text-white mb-3 xs:mb-4 uppercase tracking-wide text-primary">Professional Summary</h3>
              <p className="text-sm xs:text-base text-gray-300 leading-relaxed">
                Creative motion graphics designer and video editor with expertise in visual storytelling. 
                Skilled in creating compelling visual content for brands, startups, and creators across multiple industries. 
                Proficient in the complete workflow from raw footage to final export, including editing, motion graphics, and color grading.
              </p>
            </div>

            {/* Experience */}
            <div className="mb-8 xs:mb-10">
              <h3 className="text-lg xs:text-xl font-bold text-white mb-4 xs:mb-6 uppercase tracking-wide text-primary">Experience</h3>
              
              <div className="space-y-6 xs:space-y-8">
                {/* Job 1 */}
                <div>
                  <div className="flex flex-col xs:flex-row xs:justify-between xs:items-start mb-2">
                    <h4 className="text-base xs:text-lg font-semibold text-white">Creative Designer</h4>
                    <span className="text-xs xs:text-sm text-gray-500 mt-1 xs:mt-0">2024 – Present</span>
                  </div>
                  <p className="text-sm xs:text-base text-primary mb-2">Xtreme Cre8tivity</p>
                  <p className="text-xs xs:text-sm text-gray-400 leading-relaxed">
                    Motion graphics, video editing, visual design and creative campaign production.
                  </p>
                </div>

                {/* Job 2 */}
                <div>
                  <div className="flex flex-col xs:flex-row xs:justify-between xs:items-start mb-2">
                    <h4 className="text-base xs:text-lg font-semibold text-white">Lead Researcher</h4>
                    <span className="text-xs xs:text-sm text-gray-500 mt-1 xs:mt-0">2019 – 2024</span>
                  </div>
                  <p className="text-sm xs:text-base text-primary mb-2">Shekinah Travel Agency</p>
                  <p className="text-xs xs:text-sm text-gray-400 leading-relaxed">
                    Research, content creation, student guidance, partnership development and business initiatives.
                  </p>
                </div>

                {/* Job 3 */}
                <div>
                  <div className="flex flex-col xs:flex-row xs:justify-between xs:items-start mb-2">
                    <h4 className="text-base xs:text-lg font-semibold text-white">Broadcasting Intern</h4>
                    <span className="text-xs xs:text-sm text-gray-500 mt-1 xs:mt-0">2018 – 2019</span>
                  </div>
                  <p className="text-sm xs:text-base text-primary mb-2">Federal Radio Corporation of Nigeria</p>
                  <p className="text-xs xs:text-sm text-gray-400 leading-relaxed">
                    Broadcasting internship, media production and content creation support.
                  </p>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-8 xs:mb-10">
              <h3 className="text-lg xs:text-xl font-bold text-white mb-4 uppercase tracking-wide text-primary">Skills & Tools</h3>
              <div className="flex flex-wrap gap-2 xs:gap-3">
                {['Adobe Premiere Pro', 'CorelDRAW', 'Adobe Photoshop', 'Motion Graphics', 'Video Editing', 'Color Grading', 'Visual Storytelling'].map((skill) => (
                  <span key={skill} className="px-3 xs:px-4 py-1.5 xs:py-2 bg-dark-700 text-gray-300 rounded-lg text-xs xs:text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Download Again */}
            <div className="text-center pt-6 xs:pt-8 border-t border-white/10">
              <p className="text-xs xs:text-sm text-gray-400 mb-4">Want the full PDF version?</p>
              <a 
                href="/cv/Barakat_Olorunlogbon_CV_2.pdf" 
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-dark-700 hover:bg-dark-600 rounded-lg text-white text-sm font-medium transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="[&_footer]:py-6 [&_footer]:xs:py-8 [&_footer]:md:py-12">
        <Footer />
      </div>
    </>
  );
};

export default ResumePage;
