import { useEffect, useRef, useState } from 'react'

const Hero = () => {
  const heroRef = useRef(null)
  const textRef = useRef(null)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Calculate transform based on scroll - text moves left as we scroll down
  const translateX = Math.min(scrollY * 0.3, 300)

  return (
    <section 
      id="home" 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24"
    >
      {/* Main Hero Text with Scroll Animation */}
      <div className="relative w-full px-6 lg:px-12">
        <div 
          ref={textRef}
          className="text-center"
          style={{
            transform: `translateX(-${translateX}px)`,
            transition: 'transform 0.1s ease-out',
            willChange: 'transform'
          }}
        >
          <h1 className="text-7xl md:text-[10rem] lg:text-[14rem] xl:text-[16rem] font-bold text-white leading-[0.9] tracking-[-0.02em] uppercase">
            CONTENT MARKETING AGENCY
          </h1>
        </div>

        {/* Overlay Images - positioned absolutely */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Top Left Image - VR Headset */}
          <div 
            className="absolute top-[15%] left-[8%] w-[280px] h-[280px] md:w-[360px] md:h-[360px]"
            style={{
              transform: `translateY(${scrollY * 0.2}px)`,
              transition: 'transform 0.1s ease-out'
            }}
          >
            <img 
              src="/685c378db426aeafc7287c1c_work-7.avif" 
              alt="VR Headset"
              className="w-full h-full object-cover rounded-lg"
              onError={(e) => {
                e.target.style.display = 'none'
              }}
            />
          </div>

          {/* Bottom Left - Product Image */}
          <div 
            className="absolute bottom-[20%] left-[12%] w-[200px] h-[200px] md:w-[280px] md:h-[280px]"
            style={{
              transform: `translateY(${scrollY * 0.15}px)`,
              transition: 'transform 0.1s ease-out'
            }}
          >
            <img 
              src="/685c378db426aeafc7287c1b_work-10.avif" 
              alt="Product"
              className="w-full h-full object-cover rounded-lg"
              onError={(e) => {
                e.target.style.display = 'none'
              }}
            />
          </div>

          {/* Bottom Right - Product Image */}
          <div 
            className="absolute bottom-[20%] right-[12%] w-[200px] h-[200px] md:w-[280px] md:h-[280px]"
            style={{
              transform: `translateY(${scrollY * 0.18}px)`,
              transition: 'transform 0.1s ease-out'
            }}
          >
            <img 
              src="/685c378db426aeafc7287b7a_work-5.jpg" 
              alt="Product"
              className="w-full h-full object-cover rounded-lg"
              onError={(e) => {
                e.target.style.display = 'none'
              }}
            />
          </div>

          {/* Scroll Down Indicator */}
          <div 
            className="absolute bottom-[8%] left-1/2 -translate-x-1/2"
            style={{
              transform: `translateX(-50%) translateY(${scrollY * 0.1}px)`,
              transition: 'transform 0.1s ease-out'
            }}
          >
            <img 
              src="/685c378db426aeafc7287bf7_scroll-down.avif" 
              alt="Scroll Down"
              className="w-32 h-32 md:w-40 md:h-40 object-contain"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'block'
              }}
            />
            <div className="text-white text-sm rotate-12 hidden">SCROLL DOWN</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
