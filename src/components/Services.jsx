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
  const servicesRef = useRef(null)
  const [visibleItems, setVisibleItems] = useState({})

  useEffect(() => {
    const handleScroll = () => {
      if (servicesRef.current) {
        const items = servicesRef.current.querySelectorAll('[data-service-item]')
        const windowH = window.innerHeight

        items.forEach((item) => {
          const rect = item.getBoundingClientRect()
          const itemTop = rect.top
          const itemH = rect.height
          const itemId = item.getAttribute('data-service-id')

          // Calculate visibility: fade in when entering viewport, fade out when leaving
          let opacity = 1
          
          // Fade in from bottom
          if (itemTop > windowH * 0.2 && itemTop < windowH * 0.8) {
            // Fully visible in middle of viewport
            opacity = 1
          } else if (itemTop < windowH * 0.2) {
            // Fading in from bottom
            opacity = Math.max(0, (itemTop + itemH * 0.5) / (windowH * 0.7))
          } else if (itemTop > windowH * 0.8) {
            // Fading out at top
            opacity = Math.max(0, 1 - (itemTop - windowH * 0.8) / (windowH * 0.2))
          }

          setVisibleItems(prev => ({
            ...prev,
            [itemId]: opacity
          }))
        })
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Initial calculation

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <section id="services" className="py-0" ref={servicesRef}>
      <div className="w-full">
        {services.map((service) => (
          <div
            key={service.id}
            data-service-item
            data-service-id={service.id}
            className={`flex flex-col ${service.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} min-h-screen`}
            style={{
              opacity: visibleItems[service.id] !== undefined ? visibleItems[service.id] : 0,
              transition: 'opacity 0.3s ease-out',
              willChange: 'opacity'
            }}
          >
            {/* Content Side - Dark Background */}
            <div className="w-full md:w-1/2 bg-black flex items-center justify-center p-8 md:p-12 lg:p-16">
              <div className="w-full max-w-[500px]">
                <h3 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4 md:mb-6 uppercase leading-[0.9] tracking-tight">
                  {service.title}
                </h3>
                <p className="text-base md:text-lg lg:text-xl text-white/80 mb-6 md:mb-8 font-light leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2 md:gap-3 mb-6 md:mb-8">
                  {service.tags.map((tag, i) => (
                    <span key={i} className="text-white text-xs md:text-sm font-medium border border-white/30 bg-transparent px-3 md:px-4 py-1.5 md:py-2 rounded-md hover:border-white/50 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
                <a 
                  href="#plans"
                  className="inline-block px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-md hover:opacity-90 transition-all hover:scale-105 text-xs md:text-sm uppercase tracking-wide"
                >
                  EXPLORE PLANS
                </a>
              </div>
            </div>

            {/* Image Side */}
            <div className="w-full md:w-1/2 relative h-[50vh] md:h-screen">
              <img 
                src={`/${service.image}`}
                alt={service.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.parentElement.style.background = '#f5f5dc'
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services
