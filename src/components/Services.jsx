import { useEffect, useRef, useState } from 'react'

const services = [
  {
    id: 1,
    title: 'strategy',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    tags: ['Media Strategy', 'Video', 'Engaging', 'Storytelling'],
    image: '685c378db426aeafc7287bcb_service-2-big.avif',
    reverse: false
  },
  {
    id: 2,
    title: 'ui/ux design',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    tags: ['Media Strategy', 'Video', 'Engaging', 'Storytelling'],
    image: '685c378db426aeafc7287bcc_service-3-big.avif',
    reverse: true
  },
  {
    id: 3,
    title: 'web design',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    tags: ['Wire framing', 'Figma', 'Engaging', 'Storytelling'],
    image: '685c378db426aeafc7287bc8_service-1-big.avif',
    reverse: false
  }
]

const Services = () => {
  const [scrollY, setScrollY] = useState(0)
  const servicesRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (servicesRef.current) {
        const rect = servicesRef.current.getBoundingClientRect()
        setScrollY(window.scrollY - rect.top)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="services" className="py-0" ref={servicesRef}>
      <div className="w-full">
        {services.map((service, index) => (
          <div
            key={service.id}
            className={`flex flex-col ${service.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} min-h-screen`}
          >
            {/* Content Side - Dark Background */}
            <div className="w-full md:w-1/2 bg-black flex items-center justify-center p-12 md:p-20">
              <div className="max-w-2xl">
                <h3 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-8 uppercase leading-[0.9] tracking-tight">
                  {service.title}
                </h3>
                <p className="text-xl md:text-2xl text-white/80 mb-10 font-light leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-3 mb-10">
                  {service.tags.map((tag, i) => (
                    <span key={i} className="text-white text-sm font-medium bg-white/10 px-5 py-2.5 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <a 
                  href="#plans"
                  className="inline-block px-12 py-5 bg-[#00f0a0] text-black font-semibold rounded-md hover:bg-[#00f0a0]/90 transition-all hover:scale-105 text-sm uppercase tracking-wide"
                >
                  EXPLORE PLANS
                </a>
              </div>
            </div>

            {/* Image Side */}
            <div className="w-full md:w-1/2 relative h-[60vh] md:h-screen">
              <div 
                className="absolute inset-0"
                style={{
                  transform: `translateY(${scrollY * 0.08}px)`,
                  transition: 'transform 0.1s ease-out'
                }}
              >
                <img 
                  src={`/${service.image}`}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.parentElement.style.background = '#1a1a1a'
                  }}
                />
                <div className="absolute inset-0 bg-black/10" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services
