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

const Works = () => {
  return (
    <section id="works" className="py-0">
      <div className="w-full max-w-[1920px] mx-auto px-6 lg:px-12">
        {works.map((work) => (
          <div 
            key={work.id}
            className="relative group cursor-pointer overflow-hidden rounded-lg mb-4"
          >
            <div className="relative h-screen min-h-[90vh] flex items-center justify-center">
              <img 
                src={`/${work.image}`}
                alt={work.title}
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.parentElement.style.background = '#1a1a1a'
                }}
              />
              <div className="absolute inset-0 bg-black/30" />
              
              {/* Top Tags */}
              <div className="absolute top-8 left-8 text-white text-sm font-medium">
                {work.tags.left}
              </div>
              <div className="absolute top-8 right-8 text-white text-sm font-medium">
                {work.tags.right}
              </div>

              {/* Centered Content */}
              <div className="relative z-10 text-center">
                <h2 className="text-7xl md:text-9xl lg:text-[12rem] xl:text-[14rem] font-bold text-white mb-8 leading-[0.9] tracking-tight uppercase">
                  {work.title}
                </h2>
                <a 
                  href={`#work-${work.id}`}
                  className="inline-block px-12 py-5 bg-[#00f0a0] text-black font-semibold rounded-md hover:bg-[#00f0a0]/90 transition-all hover:scale-105 text-sm uppercase tracking-wide"
                >
                  VIEW MORE
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Works
