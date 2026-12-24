import { useEffect } from 'react';
import About from '../components/About'
import Footer from '../components/Footer'

const AboutPage = () => {
  useEffect(() => {
    document.title = 'About | Barakat Titilope';
  }, []);

  return (
    <>
      <About />
      <Footer />
    </>
  );
};

export default AboutPage;
