import Navbar from './hero/Navbar.jsx'
import Home from './hero/Home.jsx'
import Certificate from './hero/certificate.jsx'
import Project from './hero/project.jsx'
import AboutMe from './hero/knowaboutme.jsx'
import ContactSection from './hero/ContactSecition.jsx'

function Hero() {
  return (
    <div className="app-shell">
      <Navbar />
      <Home />
      <Certificate />
      <Project />
      <AboutMe />
      <ContactSection />
      <footer className="hero-footer">
        Designed for clarity, performance, and a memorable brand presence.
      </footer>
    </div>
  )
}

export default Hero;
