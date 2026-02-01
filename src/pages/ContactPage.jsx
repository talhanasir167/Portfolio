import { useState } from 'react'
import Footer from '../components/Footer'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    timeline: '',
    budget: '',
    services: [],
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const services = [
    'BRAND STRATEGY',
    'WEB DESIGN',
    'CONTENT CREATION',
    'DIGITAL MARKETING',
    'CREATIVE DIRECTION'
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleServiceToggle = (service) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        fullName: '',
        email: '',
        timeline: '',
        budget: '',
        services: [],
        message: ''
      })
    }, 3000)
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        <div className="relative w-full px-6 lg:px-12">
          <div className="flex items-center justify-between">
            <h1 className="text-7xl md:text-[10rem] lg:text-[14rem] xl:text-[16rem] font-bold text-white leading-[0.9] tracking-[-0.02em] uppercase">
              CONTACT
            </h1>
            <div className="hidden lg:block">
              <img 
                src="/685c378db426aeafc7287bf7_scroll-down.avif" 
                alt="Scroll Down"
                className="w-32 h-32 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1920px] mx-auto">
          <div className="grid md:grid-cols-2 gap-20">
            {/* Left Column - Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">Find us</h2>
                <p className="text-xl md:text-2xl text-white/80 font-light">
                  1701 Pine Street,<br />
                  San Francisco, CA 94115, US
                </p>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">Inquiry</h2>
                <p className="text-xl md:text-2xl text-white/80 font-light mb-4">
                  <a href="mailto:contact@line.io" className="hover:text-[#00f0a0] transition-colors">
                    contact@line.io
                  </a>
                </p>
                <p className="text-xl md:text-2xl text-white/80 font-light">
                  <a href="tel:+18001236789" className="hover:text-[#00f0a0] transition-colors">
                    +1 800 - 1236 789
                  </a>
                </p>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Full Name */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2 uppercase tracking-wide">
                    FULL NAME
                  </label>
                  <div className="h-px bg-white/20 mb-2"></div>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="NAME SURNAME"
                    className="w-full bg-transparent text-white placeholder-white/40 focus:outline-none text-lg"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2 uppercase tracking-wide">
                    EMAIL ADDRESS
                  </label>
                  <div className="h-px bg-white/20 mb-2"></div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="MAIL@COMPANY.COM"
                    className="w-full bg-transparent text-white placeholder-white/40 focus:outline-none text-lg"
                    required
                  />
                </div>

                {/* Timeline */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2 uppercase tracking-wide">
                    TIMELINE
                  </label>
                  <div className="h-px bg-white/20 mb-2"></div>
                  <input
                    type="text"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    placeholder="2 WEEKS"
                    className="w-full bg-transparent text-white placeholder-white/40 focus:outline-none text-lg"
                    required
                  />
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2 uppercase tracking-wide">
                    BUDGET
                  </label>
                  <div className="h-px bg-white/20 mb-2"></div>
                  <input
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    placeholder="$5.000, $10.000"
                    className="w-full bg-transparent text-white placeholder-white/40 focus:outline-none text-lg"
                    required
                  />
                </div>

                {/* Services */}
                <div>
                  <label className="block text-white text-sm font-medium mb-4 uppercase tracking-wide">
                    SELECT SERVICES
                  </label>
                  <div className="space-y-3">
                    {services.map((service) => (
                      <label key={service} className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={formData.services.includes(service)}
                          onChange={() => handleServiceToggle(service)}
                          className="w-5 h-5 bg-transparent border-2 border-white/30 rounded focus:ring-2 focus:ring-[#00f0a0] text-[#00f0a0]"
                        />
                        <span className="text-white/80 group-hover:text-white transition-colors">
                          {service}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2 uppercase tracking-wide">
                    MORE INFORMATION
                  </label>
                  <div className="h-px bg-white/20 mb-2"></div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="HELLO, I'M LOOKING FOR A AGENCY TO HELP ME OUT WITH..."
                    rows="6"
                    className="w-full bg-transparent text-white placeholder-white/40 focus:outline-none text-lg resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-12 py-5 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-md hover:opacity-90 transition-all hover:scale-105 text-sm uppercase tracking-wide"
                >
                  SUBMIT PROJECT
                </button>

                {submitted && (
                  <p className="text-[#00f0a0] text-sm font-medium">
                    Thank you! We'll get back to you soon.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default ContactPage
