import { useEffect, useState } from 'react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`navbar-v2 ${isScrolled ? 'navbar-v2--scrolled' : ''}`}>
      <div className="navbar-v2__left">
        <a href="#" className="navbar-v2__logo" aria-label="Portfolio home">
          <span className="logo-brand">My Project</span>
        </a>
      </div>
    </header>
  )
}


