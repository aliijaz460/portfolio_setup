import Navbar from './components/Navbar.jsx';
import SocialDock from './components/SocialDock.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WhyMe from './components/WhyMe.jsx';
import CtaBanner from './components/CtaBanner.jsx';
import MouseGlow from './components/MouseGlow.jsx';

// If you reorder sections, update navLinks in data/portfolio.js too
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="backdrop" aria-hidden="true" />
      <MouseGlow />
      <Navbar />
      <SocialDock />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Experience />
        <Skills />
        <WhyMe />
        <Projects />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
