import { useState, useEffect, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import Footer from '../components/Footer';

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const ResumePage = () => {
  const [numPages, setNumPages] = useState(null);
  const [pageWidth, setPageWidth] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    document.title = 'Resume | Barakat Titilope';
  }, []);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  // Update page width based on container size
  useEffect(() => {
    const updatePageWidth = () => {
      if (containerRef.current) {
        // Get container width minus padding
        const containerWidth = containerRef.current.offsetWidth;
        setPageWidth(containerWidth);
      }
    };

    // Initial measurement
    updatePageWidth();

    // Update on resize
    window.addEventListener('resize', updatePageWidth);
    
    // Also measure after a short delay to ensure container is fully rendered
    const timer = setTimeout(updatePageWidth, 100);

    return () => {
      window.removeEventListener('resize', updatePageWidth);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <div className="min-h-screen bg-dark-900 pt-20 xs:pt-24 sm:pt-28 pb-12 xs:pb-16">
        <div className="w-full max-w-[950px] mx-auto px-4 xs:px-6">
          {/* Download Button */}
          <div className="text-center mb-8">
            <a 
              href="/cv/Barakat_Olorunlogbon_CV_2.pdf" 
              download="Barakat_Olorunlogbon_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 xs:px-8 py-3 xs:py-4 bg-primary rounded-xl text-white text-sm xs:text-base font-medium hover:bg-primary/90 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download PDF Resume
            </a>
          </div>

          {/* PDF Viewer - No extra background, PDF pages fill the width */}
          <div ref={containerRef} className="w-full">
            <Document
              file="/cv/Barakat_Olorunlogbon_CV_2.pdf"
              onLoadSuccess={onDocumentLoadSuccess}
              loading={
                <div className="flex items-center justify-center py-20 bg-dark-800 rounded-lg">
                  <div className="text-gray-400">Loading resume...</div>
                </div>
              }
              error={
                <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-dark-800 rounded-lg">
                  <p className="text-gray-400 mb-4">Unable to display PDF preview</p>
                  <a 
                    href="/cv/Barakat_Olorunlogbon_CV_2.pdf" 
                    download
                    className="text-primary hover:underline"
                  >
                    Click here to download instead
                  </a>
                </div>
              }
              className="space-y-4"
            >
              {numPages && Array.from(new Array(numPages), (el, index) => (
                <div key={`page_${index + 1}`} className="shadow-2xl">
                  <Page
                    pageNumber={index + 1}
                    width={pageWidth || undefined}
                    renderTextLayer={true}
                    renderAnnotationLayer={true}
                  />
                </div>
              ))}
            </Document>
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
