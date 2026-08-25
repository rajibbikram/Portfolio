import About from '@/components/About';
import Hero from '@/components/Hero';
import Header from '@/components/Header';
import Project from '@/components/Project';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Gallery from '@/components/Gallery';

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Services />
      <Project />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}
