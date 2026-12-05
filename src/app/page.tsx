import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import ScrapbookBento from '@/components/ScrapbookBento';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import TornPaperDivider from '@/components/TornPaperDivider';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />

        <TornPaperDivider
          topBg="#BEF264"
          bottomBg="#2563EB"
          accentColor="#FB7185"
          variant="jagged"
        />

        <Services />

        <TornPaperDivider
          topBg="#2563EB"
          bottomBg="#FAF9F6"
          accentColor="#BEF264"
          variant="wave"
        />

        <About />

        <TornPaperDivider
          topBg="#FAF9F6"
          bottomBg="#FAF9F6"
          accentColor="#2563EB"
          variant="collage"
        />

        <ScrapbookBento />

        <TornPaperDivider
          topBg="#FAF9F6"
          bottomBg="#1E1B4B"
          accentColor="#BEF264"
          variant="jagged"
        />

        <Projects />

        <TornPaperDivider
          topBg="#1E1B4B"
          bottomBg="#FAF9F6"
          accentColor="#FB7185"
          variant="collage"
          flip
        />

        <Contact />
      </main>
      <Footer />
    </>
  );
}
