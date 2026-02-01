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
        <div className="grid md:grid-cols-4 gap-16 mb-16">
          {/* Newsletter */}
          <div className="md:col-span-1">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-mail"
                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-md text-white placeholder-white/40 focus:outline-none focus:border-[#00f0a0] transition-colors text-sm"
                required
              />
              <button
                type="submit"
                className="w-full px-6 py-4 bg-[#00f0a0] text-black font-semibold rounded-md hover:bg-[#00f0a0]/90 transition-all hover:scale-105 text-sm uppercase tracking-wide"
              >
                Get Notified
              </button>
              {submitted && (
                <p className="text-[#00f0a0] text-sm font-medium">Thank you for subscribing!</p>
              )}
              <label className="flex items-start gap-3 text-white/60 text-xs leading-relaxed">
                <input type="checkbox" required className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>I agree to the <a href="#terms" className="text-white underline hover:text-[#00f0a0] transition-colors">Terms & Conditions</a></span>
              </label>
            </form>
          </div>

          {/* Sitemap */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wide">Sitemap</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="text-white/60 hover:text-white transition-colors text-sm">Home</Link>
              <Link to="/works" className="text-white/60 hover:text-white transition-colors text-sm">work</Link>
              <Link to="/about" className="text-white/60 hover:text-white transition-colors text-sm">About</Link>
              <a href="#blog" className="text-white/60 hover:text-white transition-colors text-sm">Blog</a>
              <a href="#plans" className="text-white/60 hover:text-white transition-colors text-sm">plans</a>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wide">Legal</h4>
            <nav className="flex flex-col gap-3">
              <a href="#style-guide" className="text-white/60 hover:text-white transition-colors text-sm">Style Guide</a>
              <a href="#licensing" className="text-white/60 hover:text-white transition-colors text-sm">Licensing</a>
              <a href="#changelog" className="text-white/60 hover:text-white transition-colors text-sm">Changelog</a>
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wide">Social</h4>
            <nav className="flex flex-col gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors text-sm">Instagram</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors text-sm">Linkedin</a>
              <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors text-sm">Dribbble</a>
              <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors text-sm">Behance</a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors text-sm">Facebook</a>
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/5">
          <p className="text-white/60 text-xs">
            Copyright © Line Studio — powered by Webflow
          </p>
          <a 
            href="#top"
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-xs group"
          >
            Back to Top
            <svg className="w-4 h-4 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19V5M12 5L5 12M12 5l7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
