import { useEffect, useState } from 'react';
import { defaultPortfolio } from '../../server/defaultPortfolio';
import Hero from '../components/Hero';
import Ticker from '../components/Ticker';
import Journey from '../components/Journey';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Education from '../components/Education';
import ResumeBanner from '../components/ResumeBanner';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function PortfolioPage() {
  const [portfolio, setPortfolio] = useState(defaultPortfolio);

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
        <Journey timeline={portfolio.timeline} />
        <Projects projects={portfolio.projects} />
        <Skills skills={portfolio.skills} />
        <Experience
          experience={portfolio.experience}
          educationEntries={portfolio.education?.entries}
        />
        <Education education={portfolio.education} />
        <ResumeBanner resume={portfolio.resume} />
        <Contact seo={portfolio.seo} settings={portfolio.settings} />
      </main>
      <Footer settings={portfolio.settings} />
    </div>
  );
}
