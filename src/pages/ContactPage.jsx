import { useState } from 'react'
import Footer from '../components/Footer'

const inputClass =
  'w-full px-5 py-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#00f0a0] focus:bg-white/10 transition-all text-sm font-light'

const labelClass = 'block text-white/90 text-xs font-semibold mb-2 uppercase tracking-wider'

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
    <div className="relative">
      {/* ambient */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 opacity-40"
        aria-hidden
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0, 240, 160, 0.12), transparent 55%), radial-gradient(ellipse 60% 40% at 100% 50%, rgba(0, 240, 160, 0.06), transparent 50%)'
        }}
      />

      {/* Hero */}
      <section className="relative min-h-[55vh] md:min-h-[70vh] flex items-end overflow-hidden pt-28 pb-12 md:pb-20">
        <div className="relative w-full px-6 lg:px-12 max-w-[1920px] mx-auto">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-5xl">
              <p className="text-xs uppercase tracking-[0.25em] text-[#00f0a0] mb-4 font-medium">
                Let&apos;s build something
              </p>
              <h1 className="text-5xl sm:text-7xl md:text-9xl lg:text-[12rem] xl:text-[14rem] font-bold text-white leading-[0.92] tracking-[-0.02em] uppercase">
                CONTACT
              </h1>
              <div className="mt-6 flex items-center gap-4">
                <span className="h-1 w-16 md:w-24 bg-[#00f0a0] flex-shrink-0" />
                <p className="text-white/60 text-sm md:text-base font-light max-w-md leading-relaxed">
                  Tell us about your project timeline, scope, and goals — we&apos;ll reply within a few business days.
                </p>
              </div>
            </div>
            <div className="hidden lg:flex flex-col items-end gap-4 pb-2">
              <img
                src="/685c378db426aeafc7287bf7_scroll-down.avif"
                alt=""
                className="w-24 h-24 md:w-32 md:h-32 object-contain opacity-90"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact + form */}
      <section className="py-20 md:py-28 px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-[1920px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-20">
            <div className="lg:col-span-5 space-y-14">
              <div>
                <h2 className="text-white font-bold mb-4 text-xs uppercase tracking-wider">Find us</h2>
                <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed">
                  1701 Pine Street,
                  <br />
                  San Francisco, CA 94115, US
                </p>
              </div>
              <div>
                <h2 className="text-white font-bold mb-4 text-xs uppercase tracking-wider">Inquiry</h2>
                <p className="text-lg md:text-xl text-white/80 font-light mb-3">
                  <a
                    href="mailto:contact@line.io"
                    className="hover:text-[#00f0a0] transition-colors border-b border-white/20 hover:border-[#00f0a0] pb-0.5"
                  >
                    contact@line.io
                  </a>
                </p>
                <p className="text-lg md:text-xl text-white/80 font-light">
                  <a
                    href="tel:+18001236789"
                    className="hover:text-[#00f0a0] transition-colors border-b border-white/20 hover:border-[#00f0a0] pb-0.5"
                  >
                    +1 800 - 1236 789
                  </a>
                </p>
              </div>
              <div>
                <h2 className="text-white font-bold mb-4 text-xs uppercase tracking-wider">Social</h2>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {[
                    ['Instagram', 'https://instagram.com'],
                    ['LinkedIn', 'https://linkedin.com'],
                    ['Dribbble', 'https://dribbble.com']
                  ].map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/60 hover:text-[#00f0a0] transition-colors text-sm font-light"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="fullName" className={labelClass}>
                      Full name
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Name surname"
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email address
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="timeline" className={labelClass}>
                      Timeline
                    </label>
                    <input
                      id="timeline"
                      type="text"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      placeholder="e.g. 2–4 weeks"
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="budget" className={labelClass}>
                      Budget
                    </label>
                    <input
                      id="budget"
                      type="text"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      placeholder="$5k – $10k"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div>
                  <p className={labelClass}>Select services</p>
                  <div className="flex flex-wrap gap-3">
                    {services.map((service) => {
                      const active = formData.services.includes(service)
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => handleServiceToggle(service)}
                          className={`px-4 py-2.5 rounded-lg text-xs uppercase tracking-wide border transition-all ${
                            active
                              ? 'border-[#00f0a0] bg-[#00f0a0]/10 text-[#00f0a0] shadow-[0_0_0_1px_rgba(0,240,160,0.15)]'
                              : 'border-white/15 text-white/65 hover:border-white/35 hover:text-white/90 bg-white/[0.03]'
                          }`}
                        >
                          {service}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>
                    More information
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, audience, and anything we should know…"
                    rows={6}
                    className={`${inputClass} resize-y min-h-[140px]`}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-12 py-4 bg-[#00f0a0] text-black font-semibold rounded-lg hover:bg-[#00f0a0]/90 transition-all hover:scale-[1.02] text-sm uppercase tracking-wider"
                >
                  Submit project
                </button>

                {submitted && (
                  <p className="text-[#00f0a0] text-sm font-medium">
                    Thank you! We&apos;ll get back to you soon.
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
