import { useEffect, useRef, useState } from 'react'
import Footer from '../components/Footer'

const AboutPage = () => {
  const [scrollY, setScrollY] = useState(0)
  const aboutRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const translateX = Math.min(scrollY * 0.3, 300)

  return (
    <div ref={aboutRef}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        <div className="relative w-full px-6 lg:px-12">
          <div 
            className="text-center"
            style={{
              transform: `translateX(-${translateX}px)`,
              transition: 'transform 0.1s ease-out',
              willChange: 'transform'
            }}
          >
            <h1 className="text-7xl md:text-[10rem] lg:text-[14rem] xl:text-[16rem] font-bold text-white leading-[0.9] tracking-[-0.02em] uppercase">
              ABOUT
            </h1>
          </div>

          {/* Scroll Down Indicator */}
          <div 
            className="absolute bottom-[8%] right-[8%]"
            style={{
              transform: `translateY(${scrollY * 0.1}px)`,
              transition: 'transform 0.1s ease-out'
            }}
          >
            <img 
              src="/685c378db426aeafc7287bf7_scroll-down.avif" 
              alt="Scroll Down"
              className="w-32 h-32 md:w-40 md:h-40 object-contain"
              onError={(e) => {
                e.target.style.display = 'none'
              }}
            />
          </div>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1920px] mx-auto">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-white mb-8">Mission and Vision</h2>
            </div>
            <div className="space-y-6">
              <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-light">
                Talha Nasir is a software engineer specializing in Building Web Applications, Backend Development, and Cloud Computing. 
                We empower clients to elevate their brands, expand their reach, and distinguish themselves in their 
                industry through impactful solutions and innovative design.
              </p>
              <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-light">
                Our mission is to create meaningful connections between brands and their audiences through 
                thoughtful design and strategic thinking. We believe in the power of design to transform 
                businesses and inspire change.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Numbers Section */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1920px] mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            {/* Image */}
            <div className="w-full h-[600px] md:h-[800px] rounded-lg overflow-hidden">
              <img 
                src="/685c378db426aeafc7287c1c_work-7.avif"
                alt="Team"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.parentElement.style.background = '#1a1a1a'
                }}
              />
            </div>

            {/* Stats */}
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-white mb-12">Numbers</h2>
              <div className="space-y-12">
                <div>
                  <h3 className="text-7xl md:text-9xl font-bold text-white mb-4">1.450+</h3>
                  <p className="text-xl md:text-2xl text-white/80">Clients Worldwide</p>
                </div>
                <div>
                  <h3 className="text-7xl md:text-9xl font-bold text-white mb-4">17+</h3>
                  <p className="text-xl md:text-2xl text-white/80">Years of Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Clients Section */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1920px] mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-16">Our clients</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8">
            {[
              '685c378db426aeafc7287b98_logo-1.avif',
              '685c378db426aeafc7287b95_logo-2.avif',
              '685c378db426aeafc7287be9_logo-3.avif',
              '685c378db426aeafc7287b96_logo-4.avif',
              '685c378db426aeafc7287be7_logo-5.avif',
              '685c378db426aeafc7287b9e_logo-11.avif',
              '685c378db426aeafc7287b9f_logo-9.avif',
              '685c378db426aeafc7287ba2_logo-10.avif',
            ].map((logo, i) => (
              <div key={i} className="flex items-center justify-center transition-all opacity-80 hover:opacity-100 group">
                <img 
                  src={`/${logo}`}
                  alt={`Client ${i + 1}`}
                  className="w-full h-auto object-contain filter brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all duration-300"
                  onError={(e) => {
                    e.target.style.display = 'none'
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1920px] mx-auto">
          <div className="text-center mb-16">
            <a 
              href="#join"
              className="inline-block px-12 py-5 bg-[#00f0a0] text-black font-semibold rounded-md hover:bg-[#00f0a0]/90 transition-all hover:scale-105 text-sm uppercase tracking-wide"
            >
              JOIN US
            </a>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { name: 'Noah Bennett', role: 'Founder' },
              { name: 'Emma Lawson', role: 'Creative Director' },
              { name: 'Ethan Reyes', role: 'Developer' },
              { name: 'Olivia Turner', role: 'Brand Strategist' },
            ].map((member, i) => (
              <div key={i} className="text-center">
                <div className="w-full h-[400px] rounded-lg overflow-hidden mb-6 bg-white/10">
                  <img 
                    src="/685c378db426aeafc7287c19_team-5.avif"
                    alt={member.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                <p className="text-white/70 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default AboutPage
