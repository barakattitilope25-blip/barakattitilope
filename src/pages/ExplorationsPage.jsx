import { useEffect } from 'react';
import Explorations from '../components/Explorations'
import Footer from '../components/Footer'

const ExplorationsPage = () => {
  useEffect(() => {
    document.title = 'Explorations | Barakat Titilope';
  }, []);

  return (
    <>
      <Explorations />
      <Footer />
    </>
  );
};

export default ExplorationsPage;
