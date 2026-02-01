import { useState } from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setEmail('')
    }, 3000)
  }

  return (
    <footer id="contact" className="py-20 px-6 lg:px-12 bg-black border-t border-white/5">
      <div className="max-w-[1920px] mx-auto">
        <div className="grid md:grid-cols-4 gap-12 lg:gap-16 mb-16">
          {/* Newsletter */}
          <div className="md:col-span-1">
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-mail"
                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#00f0a0] focus:bg-white/10 transition-all text-sm font-light"
                required
              />
              <button
                type="submit"
                className="w-full px-6 py-4 bg-[#00f0a0] text-black font-semibold rounded-lg hover:bg-[#00f0a0]/90 transition-all hover:scale-[1.02] text-sm uppercase tracking-wider"
              >
                GET NOTIFIED
              </button>
              {submitted && (
                <p className="text-[#00f0a0] text-sm font-medium animate-fade-in">Thank you for subscribing!</p>
              )}
              <label className="flex items-start gap-3 text-white/60 text-xs leading-relaxed cursor-pointer group">
                <input 
                  type="checkbox" 
                  required 
                  className="w-4 h-4 mt-0.5 flex-shrink-0 accent-[#00f0a0] cursor-pointer" 
                />
                <span className="group-hover:text-white/80 transition-colors">
                  I agree to the <a href="#terms" className="text-white underline hover:text-[#00f0a0] transition-colors">Terms & Conditions</a>
                </span>
              </label>
            </form>
          </div>

          {/* Sitemap */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">SITEMAP</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="text-white/60 hover:text-white transition-colors text-sm font-light">Home</Link>
              <Link to="/works" className="text-white/60 hover:text-white transition-colors text-sm font-light">work</Link>
              <Link to="/about" className="text-white/60 hover:text-white transition-colors text-sm font-light">About</Link>
              <a href="#blog" className="text-white/60 hover:text-white transition-colors text-sm font-light">Blog</a>
              <a href="#plans" className="text-white/60 hover:text-white transition-colors text-sm font-light">plans</a>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">LEGAL</h4>
            <nav className="flex flex-col gap-3">
              <a href="#style-guide" className="text-white/60 hover:text-white transition-colors text-sm font-light">Style Guide</a>
              <a href="#licensing" className="text-white/60 hover:text-white transition-colors text-sm font-light">Licensing</a>
              <a href="#changelog" className="text-white/60 hover:text-white transition-colors text-sm font-light">Changelog</a>
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">SOCIAL</h4>
            <nav className="flex flex-col gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors text-sm font-light">Instagram</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors text-sm font-light">Linkedin</a>
              <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors text-sm font-light">Dribbble</a>
              <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors text-sm font-light">Behance</a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors text-sm font-light">Facebook</a>
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/5">
          <p className="text-white/60 text-xs font-light">
            Copyright © Line Studio — powered by Webflow
          </p>
          <a 
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-xs font-light group"
          >
            Back to Top
            <svg className="w-4 h-4 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
