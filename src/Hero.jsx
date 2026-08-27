import Navbar from './hero/Navbar.jsx'
import Home from './hero/Home.jsx'
import Certificate from './hero/certificate.jsx'
import Project from './hero/project.jsx'
import AboutMe from './hero/knowaboutme.jsx'
import ContactSection from './hero/ContactSecition.jsx'
import Footer from './footer.jsx'

function Hero() {
  return (
    <div className="app-shell">
      <Navbar />
      <Home />
      <AboutMe />
      <Project />
      <Certificate />
      <ContactSection />
      <Footer />
    </div>
  )
}

export default Hero;
