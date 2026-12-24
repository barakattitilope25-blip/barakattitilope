import { useEffect } from 'react';
import Hero from '../components/Hero'
import WorkGallery from '../components/WorkGallery'
import About from '../components/About'
import Explorations from '../components/Explorations'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const HomePage = () => {
  useEffect(() => {
    document.title = 'Barakat Titilope | Creative Designer & Motion Graphics';
  }, []);

  return (
    <>
      <Hero />
      <WorkGallery />
      <About />
      <Explorations />
      <Contact />
      <Footer />
    </>
  );
};

export default HomePage;
