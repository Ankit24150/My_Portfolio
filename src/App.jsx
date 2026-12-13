import { useEffect, useState } from 'react'
import './App.css'
import Hero from './Hero.jsx'
import AboutPage from './about/About.jsx'
import BlogPage from './blog/Blog.jsx'
import Navbar from './hero/Navbar.jsx'
import WorkPage from './work/Work.jsx'

function App() {
  const [location, setLocation] = useState(
    () => `${window.location.pathname}${window.location.search}${window.location.hash}`,
  )
  const pathname = window.location.pathname

  useEffect(() => {
    const handleNavigation = () => {
      setLocation(`${window.location.pathname}${window.location.search}${window.location.hash}`)
    }
    window.addEventListener('popstate', handleNavigation)

    return () => window.removeEventListener('popstate', handleNavigation)
  }, [])

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return

    requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
  }, [location])

  return (
    <>
      <Navbar />
      {pathname === '/about' ? (
        <AboutPage />
      ) : pathname === '/work' ? (
        <WorkPage />
      ) : pathname === '/blog' ? (
        <BlogPage />
      ) : (
        <Hero />
      )}
    </>
  )
}

export default App
