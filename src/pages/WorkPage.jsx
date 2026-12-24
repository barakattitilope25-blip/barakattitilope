import { useEffect } from 'react';
import Hero from '../components/Hero'
import WorkGallery from '../components/WorkGallery'
import Footer from '../components/Footer'

const WorkPage = () => {
  useEffect(() => {
    document.title = 'Work | Barakat Titilope';
  }, []);

  return (
    <>
      <Hero />
      <WorkGallery />
      <Footer />
    </>
  );
};

export default WorkPage;
