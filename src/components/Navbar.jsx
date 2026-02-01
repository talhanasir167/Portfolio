import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/5">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src="/685c60f1e025330743562575_BUZZ BLDRZ V3 T101.png" 
              alt="BUZZ BLDRZ" 
              className="h-12 w-auto"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'block'
              }}
            />
            <div className="text-yellow-400 text-2xl font-bold hidden">BUZZ BLDRZ</div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <Link 
              to="/" 
              className={`px-4 py-2 transition-colors text-sm font-medium ${
                isActive('/') ? 'text-yellow-400' : 'text-white hover:text-yellow-400'
              }`}
            >
              Home
            </Link>
            <span className="text-white/30">,</span>
            <Link 
              to="/about" 
              className={`px-4 py-2 transition-colors text-sm font-medium ${
                isActive('/about') ? 'text-yellow-400' : 'text-white hover:text-yellow-400'
              }`}
            >
              About
            </Link>
            <span className="text-white/30">,</span>
            <Link 
              to="/works" 
              className={`px-4 py-2 transition-colors text-sm font-medium ${
                isActive('/works') ? 'text-yellow-400' : 'text-white hover:text-yellow-400'
              }`}
            >
              Works
            </Link>
            <span className="text-white/30">,</span>
            <Link 
              to="/contact" 
              className={`px-4 py-2 transition-colors text-sm font-medium ${
                isActive('/contact') ? 'text-yellow-400' : 'text-white hover:text-yellow-400'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-white/10">
            <Link to="/" className="block px-4 py-2 text-white hover:text-yellow-400">Home</Link>
            <Link to="/about" className="block px-4 py-2 text-white hover:text-yellow-400">About</Link>
            <Link to="/works" className="block px-4 py-2 text-white hover:text-yellow-400">Works</Link>
            <Link to="/contact" className="block px-4 py-2 text-white hover:text-yellow-400">Contact</Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
