import { useEffect, useRef, useState } from 'react'

const Hero = () => {
  const heroRef = useRef(null)
  const textRef = useRef(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [translateX, setTranslateX] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const heroTop = heroRef.current.offsetTop
        const heroH = heroRef.current.offsetHeight
        
        // Calculate scroll progress (0 to 1) - more sensitive for faster response
        const rawProgress = heroH > 0 
          ? Math.min(Math.max((window.scrollY - heroTop) / heroH, 0), 1)
          : 0
        // Use linear or near-linear for faster, more responsive animation
        const progress = rawProgress // Linear for immediate response
        setScrollProgress(rawProgress) // Keep raw progress for other animations
        
        // Calculate max translateX - increased multiplier for faster animation
        const maxTranslateX = window.innerWidth * 1.2 // Increased from 0.9 to 1.2 for more movement
        setTranslateX(progress * maxTranslateX)
      }
    }

    const handleResize = () => {
      handleScroll() // Recalculate on resize
    }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', handleResize)
    handleScroll() // Initial calculation

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <section 
      id="home" 
      ref={heroRef}
      className="relative h-[120vh] flex items-center justify-center overflow-hidden pt-8"
    >
      {/* Sticky container to keep content centered during scroll */}
      <div className="sticky top-8 w-full h-screen flex flex-col items-center justify-center">
        {/* Images Above Text - Different Alignments */}
        <div className="relative w-full px-6 lg:px-12 mb-2 md:mb-4 lg:mb-6">
          <div className="relative w-full max-w-[1920px] mx-auto flex items-start justify-between h-[220px] md:h-[280px] lg:h-[340px]">
            {/* Image 1 - Left (Top Aligned) */}
            <div 
              className="w-[160px] h-[160px] md:w-[220px] md:h-[220px] lg:w-[260px] lg:h-[260px] flex-shrink-0"
              style={{
                transform: `translateY(${scrollProgress * 200}px) translateX(${scrollProgress * -60}px) rotate(${scrollProgress * 10}deg)`,
                transition: 'transform 0.1s ease-out',
                willChange: 'transform'
              }}
            >
              <img 
                src="/685c378db426aeafc7287c1c_work-7.avif" 
                alt="Work"
                className="w-full h-full object-cover rounded-lg"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
            </div>

            {/* Image 2 - Center (Middle Aligned) */}
            <div 
              className="w-[150px] h-[150px] md:w-[200px] md:h-[200px] lg:w-[240px] lg:h-[240px] flex-shrink-0 self-center"
              style={{
                transform: `translateY(${scrollProgress * -150}px) translateX(${scrollProgress * 40}px) rotate(${scrollProgress * -6}deg) scale(${1 + scrollProgress * 0.2})`,
                transition: 'transform 0.1s ease-out',
                willChange: 'transform'
              }}
            >
              <img 
                src="/685c378db426aeafc7287c1b_work-10.avif" 
                alt="Work"
                className="w-full h-full object-cover rounded-lg"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
            </div>

            {/* Image 3 - Right (Bottom Aligned) */}
            <div 
              className="w-[160px] h-[160px] md:w-[220px] md:h-[220px] lg:w-[260px] lg:h-[260px] flex-shrink-0 self-end"
              style={{
                transform: `translateY(${scrollProgress * 250}px) translateX(${scrollProgress * 80}px) rotate(${scrollProgress * -10}deg)`,
                transition: 'transform 0.1s ease-out',
                willChange: 'transform'
              }}
            >
              <img 
                src="/685c378db426aeafc7287b7a_work-5.jpg" 
                alt="Work"
                className="w-full h-full object-cover rounded-lg"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
            </div>
          </div>
        </div>

        {/* Main Hero Text with Scroll Animation */}
        <div className="relative w-full px-6 lg:px-12 overflow-hidden">
          <div 
            ref={textRef}
            className="text-center whitespace-nowrap"
            style={{
              transform: `translateX(-${translateX}px)`,
              transition: 'transform 0.1s ease-out',
              willChange: 'transform'
            }}
          >
            <h1 className="text-7xl md:text-[10rem] lg:text-[14rem] xl:text-[16rem] font-bold text-white leading-[0.9] tracking-[-0.02em] uppercase inline-block whitespace-nowrap">
              SOFTWARE ENGINEER
            </h1>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div 
          className="absolute bottom-[5%] left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            transform: `translateX(-50%) translateY(${scrollProgress * 50}px)`,
            transition: 'transform 0.1s ease-out',
            opacity: 1 - scrollProgress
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
    </section>
  )
}

export default Hero
