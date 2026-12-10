import { useEffect } from 'react';
import { Header, Rail, SaleBar, Snow } from './components/Chrome.jsx';
import { Bands, Hero, Talk } from './components/Hero.jsx';
import { Services } from './components/Services.jsx';
import { Rock, Work } from './components/Work.jsx';
import { Faq, Pricing, Process } from './components/Pricing.jsx';
import { Footer, XmasPopup } from './components/Footer.jsx';

export default function App() {
  // fade headings in as they scroll into view
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.2 });
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <>
      <SaleBar />
      <Snow />
      <Header />
      <Rail />
      <main id="main">
        <Hero />
        <Talk />
        <Bands />
        <Services />
        <Work />
        <Rock />
        <Pricing />
        <Process />
        <Faq />
      </main>
      <Footer />
      <XmasPopup />
    </>
  );
}
