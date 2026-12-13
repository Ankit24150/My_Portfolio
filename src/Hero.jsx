import Home from './hero/Home.jsx'
import Certificate from './hero/certificate.jsx'
import Project from './hero/project.jsx'
import ContactSection from './hero/ContactSecition.jsx'
import Footer from './footer.jsx'

function Hero() {
  return (
    <div className="app-shell">
      <Home />
      <Project />
      <Certificate />
      <ContactSection />
      <Footer />
    </div>
  )
}

export default Hero;
