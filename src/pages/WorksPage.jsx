import { useEffect, useRef, useState } from 'react'
import Footer from '../components/Footer'

const works = [
  {
    id: 1,
    title: 'Creative Pulse',
    tags: { left: 'UI, UX, Development', right: 'CSS Award' },
    image: '685c378db426aeafc7287aac_work-1-big.avif'
  },
  {
    id: 2,
    title: 'Design Surge',
    tags: { left: 'Logo, User Interface', right: 'Awwwards' },
    image: '685c378db426aeafc7287b77_work-3-big.avif'
  },
  {
    id: 3,
    title: 'Vision Craft',
    tags: { left: 'Logo, User Interface', right: 'Awwwards' },
    image: '685c378db426aeafc7287adc_work-5-big.avif'
  },
  {
    id: 4,
    title: 'Brand Bloom',
    tags: { left: 'UI, UX, Development', right: 'CSS Award' },
    image: '685c378db426aeafc7287b78_work-2-big.avif'
  },
  {
    id: 5,
    title: 'Impact Edge',
    tags: { left: 'Font, User Interface', right: 'CSS Award' },
    image: '685c378db426aeafc7287b31_work-4-big.avif'
  }
]

const WorksPage = () => {
  const [scrollY, setScrollY] = useState(0)
  const worksRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const translateX = Math.min(scrollY * 0.3, 300)

  return (
    <div ref={worksRef}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        <div className="relative w-full px-6 lg:px-12">
          <div className="flex items-center justify-between mb-20">
            <div 
              className="flex items-baseline gap-6"
              style={{
                transform: `translateX(-${translateX}px)`,
                transition: 'transform 0.1s ease-out',
                willChange: 'transform'
              }}
            >
              <h1 className="text-7xl md:text-[10rem] lg:text-[14rem] xl:text-[16rem] font-bold text-white leading-[0.9] tracking-[-0.02em] uppercase">
                WORKS
              </h1>
              <span className="text-3xl md:text-5xl text-white/60">'19-24</span>
            </div>
            <div className="hidden lg:block">
              <img 
                src="/685c378db426aeafc7287bf7_scroll-down.avif" 
                alt="Scroll"
                className="w-32 h-32 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Works Grid */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1920px] mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {works.map((work) => (
              <div 
                key={work.id}
                className="relative group cursor-pointer overflow-hidden rounded-lg"
              >
                <div className="relative h-[500px] md:h-[600px]">
                  <img 
                    src={`/${work.image}`}
                    alt={work.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.parentElement.style.background = '#1a1a1a'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  
                  {/* Top Tags */}
                  <div className="absolute top-6 left-6 text-white text-sm font-medium">
                    {work.tags.left}
                  </div>
                  <div className="absolute top-6 right-6 text-white text-sm font-medium">
                    {work.tags.right}
                  </div>

                  {/* Bottom Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-[0.9] tracking-tight uppercase">
                      {work.title}
                    </h2>
                    <a 
                      href={`#work-${work.id}`}
                      className="inline-block px-8 py-4 bg-[#00f0a0] text-black font-semibold rounded-md hover:bg-[#00f0a0]/90 transition-all hover:scale-105 text-sm uppercase tracking-wide"
                    >
                      VIEW MORE
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default WorksPage
