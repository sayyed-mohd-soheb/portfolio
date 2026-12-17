import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { defaultPortfolio } from '../../server/defaultPortfolio';
import Hero from '../components/Hero';
import Ticker from '../components/Ticker';
import Journey from '../components/Journey';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function PortfolioPage() {
  const [portfolio, setPortfolio] = useState(defaultPortfolio);
  const location = useLocation();

  useEffect(() => {
    fetch('/api/portfolio')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          setPortfolio(data);
          if (data.seo?.siteTitle) {
            document.title = data.seo.siteTitle;
          }
        }
      })
      .catch(() => {
        // Fallback to defaultPortfolio when backend is not running
      });
  }, []);

  useEffect(() => {
    const targetId =
      location.state?.scrollTo ||
      (location.hash ? location.hash.replace('#', '') : '');
    if (!targetId) return undefined;

    const timer = setTimeout(() => {
      document
        .getElementById(targetId)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);

    return () => clearTimeout(timer);
  }, [location.state, location.hash, portfolio]);

  return (
    <div className="r">
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <Hero
        settings={portfolio.settings}
        seo={portfolio.seo}
        education={portfolio.education}
        resume={portfolio.resume}
      />
      <main id="main">
        <Ticker items={portfolio.ticker} />
        <Experience
          experience={portfolio.experience}
          educationEntries={portfolio.education?.entries}
        />
        <Certifications certifications={portfolio.certifications} />
        <Skills skills={portfolio.skills} />
        <Projects projects={portfolio.projects} />
        <Journey timeline={portfolio.timeline} />
        <Contact seo={portfolio.seo} settings={portfolio.settings} />
      </main>
      <Footer settings={portfolio.settings} />
    </div>
  );
}
