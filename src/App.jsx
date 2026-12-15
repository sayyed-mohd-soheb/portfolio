import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Journey from './components/Journey';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import ResumeBanner from './components/ResumeBanner';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="r">
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <Hero />
      <main id="main">
        <Ticker />
        <Journey />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <ResumeBanner />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
